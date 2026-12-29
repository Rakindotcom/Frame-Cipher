import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin/requireAdmin";
import { publicFirestore } from "@/lib/server/publicFirestore";
import { collection, addDoc } from "firebase/firestore/lite";

export const dynamic = "force-dynamic";

const MAX_INQUIRY_BODY_BYTES = 16 * 1024;
const ALLOWED_INQUIRY_COLLECTIONS = new Set([
  "studio_bookings",
  "contact_leads",
  "contacts",
  "contact_messages",
]);
const ALLOWED_STATUSES = new Set([
  "new",
  "contacted",
  "qualified",
  "in_progress",
  "converted",
  "closed",
  "archived",
]);

function clampField(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isValidDocId(id: unknown): id is string {
  return (
    typeof id === "string" &&
    id.trim().length > 0 &&
    id.trim().length <= 128 &&
    !id.includes("/") &&
    !id.includes("..")
  );
}

function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    if (host === "framecipher.info" || host === "www.framecipher.info") return true;
    if (host.endsWith(".netlify.app") || host === "localhost" || host === "127.0.0.1") return true;
    return false;
  } catch {
    return false;
  }
}

async function getOptionalAdminFirestore() {
  const { getAdminFirestore } = await import("@/lib/server/firebaseAdmin");
  return getAdminFirestore();
}

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Forbidden origin." },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_INQUIRY_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "Inquiry payload is too large." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }

    const rawBody = await req.text().catch(() => "");
    if (Buffer.byteLength(rawBody, "utf8") > MAX_INQUIRY_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "Inquiry payload is too large." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }

    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Invalid body");
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // Silent honeypot spam trap: bots filling hidden honeypot fields get a 202 without writing DB
    if (typeof body._hp === "string" && body._hp.trim().length > 0) {
      return NextResponse.json(
        { success: true, id: `inq_accepted_${Date.now()}` },
        { status: 202, headers: { "Cache-Control": "no-store" } }
      );
    }

    const cleanName = clampField(body.name, 120);
    if (!cleanName) {
      return NextResponse.json(
        { success: false, error: "Name is required." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const isStudio = body.type === "studio_booking";
    const rawEmail = clampField(body.email, 254);
    if (rawEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const cleanEmail = rawEmail || (isStudio ? "studio-booking@framecipher.com" : "contact-lead@framecipher.com");
    const cleanPhone = clampField(body.phone, 40);
    const cleanCompany = clampField(body.company, 160);
    const cleanService = clampField(body.service, 200) || (isStudio ? "Studio Session" : "360 Marketing");
    const cleanBudget = clampField(body.budget, 120);
    const cleanTimeline = clampField(body.timeline, 120);
    const cleanDate = clampField(body.date, 64);
    const cleanDuration = clampField(body.duration, 80);
    const cleanDetails = clampField(body.details, 5000);
    const cleanBrief = clampField(body.brief, 5000);

    const now = new Date();
    const formattedMessage = isStudio
      ? [
          "[STUDIO BOOKING]",
          `Service: ${cleanService}`,
          `Phone: ${cleanPhone || "Not provided"}`,
          `Target Date: ${cleanDate || "Flexible"}`,
          `Duration: ${cleanDuration || "Half-Day (4 Hours)"}`,
          `Brief: ${cleanBrief || cleanDetails || "No written brief"}`,
        ].join("\n").slice(0, 9500)
      : [
          "[CONTACT BRIEF]",
          `Company: ${cleanCompany || "N/A"}`,
          `Phone: ${cleanPhone || "Not provided"}`,
          `Service: ${cleanService}`,
          `Budget: ${cleanBudget || "Not sure yet"}`,
          `Timeline: ${cleanTimeline || "Not sure yet"}`,
          `Details: ${cleanDetails || cleanBrief || "No written details"}`,
        ].join("\n").slice(0, 9500);

    let savedId: string | null = null;

    // 1. Primary write: Admin Firestore (structured collection: studio_bookings or contact_leads)
    const adminFs = await getOptionalAdminFirestore();
    if (adminFs) {
      try {
        const collectionName = isStudio ? "studio_bookings" : "contact_leads";
        const adminDoc = await adminFs.collection(collectionName).add({
          type: isStudio ? "studio_booking" : "contact",
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          company: cleanCompany,
          service: cleanService,
          budget: cleanBudget,
          timeline: cleanTimeline,
          date: cleanDate,
          duration: cleanDuration,
          brief: cleanBrief || cleanDetails,
          status: "new",
          createdAt: now.toISOString(),
          timestamp: now.getTime(),
        });
        savedId = adminDoc.id;
      } catch (adminErr) {
        console.warn("Admin Firestore write error:", adminErr);
      }
    }

    // 2. Fallback write: Only if Admin Firestore was unavailable or failed
    if (!savedId) {
      try {
        const docRef = await addDoc(collection(publicFirestore, "contact_messages"), {
          name: cleanName,
          email: cleanEmail,
          message: formattedMessage,
          createdAt: now.toISOString(),
          status: "new",
          read: false,
        });
        savedId = docRef.id;
      } catch (fsErr) {
        console.error("Firestore public inquiry write error:", fsErr);
      }
    }

    // Never return a false 201 success when database persistence failed
    if (!savedId) {
      return NextResponse.json(
        {
          success: false,
          error: "Could not record your inquiry right now. Please try again or reach out via WhatsApp.",
        },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      {
        success: true,
        id: savedId,
        database: "firebase_firestore",
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error: any) {
    console.error("API POST /api/inquiries error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process inquiry." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function GET(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response;

  try {
    const firestore = await getOptionalAdminFirestore();
    if (!firestore) {
      return NextResponse.json(
        { leads: [], note: "Client SDK reads Firestore directly" },
        { status: 200, headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const MAX_LEADS_PER_COLLECTION = 100;
    const [bookingsSnap, contactLeadsSnap, contactsSnap, messagesSnap] = await Promise.all([
      firestore.collection("studio_bookings").limit(MAX_LEADS_PER_COLLECTION).get().catch(() => ({ docs: [] })),
      firestore.collection("contact_leads").limit(MAX_LEADS_PER_COLLECTION).get().catch(() => ({ docs: [] })),
      firestore.collection("contacts").limit(MAX_LEADS_PER_COLLECTION).get().catch(() => ({ docs: [] })),
      firestore.collection("contact_messages").limit(MAX_LEADS_PER_COLLECTION).get().catch(() => ({ docs: [] })),
    ]);

    const leadsMap = new Map<string, any>();

    bookingsSnap.docs.forEach((doc: any) => {
      leadsMap.set(doc.id, { id: doc.id, collection: "studio_bookings", ...doc.data() });
    });

    contactLeadsSnap.docs.forEach((doc: any) => {
      leadsMap.set(doc.id, { id: doc.id, collection: "contact_leads", ...doc.data() });
    });

    contactsSnap.docs.forEach((doc: any) => {
      const d = doc.data();
      leadsMap.set(doc.id, {
        id: doc.id,
        collection: "contacts",
        type: "contact",
        name: d.name || "Client",
        email: d.email || "",
        phone: d.phone || "",
        company: d.company || "",
        service: d.serviceNeeded || d.service || "360 Marketing",
        budget: d.budgetRange || d.budget || "",
        timeline: d.timeline || "",
        details: d.details || "",
        status: d.status || "new",
        createdAt: d.timestamp
          ? new Date(d.timestamp.toMillis ? d.timestamp.toMillis() : d.timestamp).toISOString()
          : new Date().toISOString(),
      });
    });

    messagesSnap.docs.forEach((doc: any) => {
      const d = doc.data();
      const msg = d.message || "";
      const isStudio = msg.includes("[STUDIO BOOKING]");

      let service = isStudio ? "Studio Production" : "Agency Contact";
      let phone = "";
      let date = "";
      let duration = "";
      let brief = msg;
      let company = "";
      let budget = "";
      let timeline = "";

      msg.split("\n").forEach((line: string) => {
        if (line.startsWith("Service:")) service = line.replace("Service:", "").trim();
        if (line.startsWith("Phone:")) phone = line.replace("Phone:", "").trim();
        if (line.startsWith("Target Date:")) date = line.replace("Target Date:", "").trim();
        if (line.startsWith("Date:")) date = line.replace("Date:", "").trim();
        if (line.startsWith("Duration:")) duration = line.replace("Duration:", "").trim();
        if (line.startsWith("Brief:")) brief = line.replace("Brief:", "").trim();
        if (line.startsWith("Details:")) brief = line.replace("Details:", "").trim();
        if (line.startsWith("Company:")) company = line.replace("Company:", "").trim();
        if (line.startsWith("Budget:")) budget = line.replace("Budget:", "").trim();
        if (line.startsWith("Timeline:")) timeline = line.replace("Timeline:", "").trim();
      });

      leadsMap.set(doc.id, {
        id: doc.id,
        collection: "contact_messages",
        type: isStudio ? "studio_booking" : "contact",
        name: d.name || "Client",
        email: d.email || "",
        phone,
        company,
        service,
        date,
        duration,
        budget,
        timeline,
        brief,
        status: d.status || "new",
        createdAt: d.createdAt || new Date().toISOString(),
        adminNotes: d.adminNotes || "",
      });
    });

    const collectionPriority: Record<string, number> = {
      studio_bookings: 1,
      contact_leads: 2,
      contacts: 3,
      contact_messages: 4,
    };

    const sortedRaw = Array.from(leadsMap.values()).sort((a, b) => {
      const timeA = new Date(a.createdAt || 0).getTime();
      const timeB = new Date(b.createdAt || 0).getTime();
      const timeDiff = timeB - timeA;
      if (Math.abs(timeDiff) > 5 * 60 * 1000) return timeDiff;
      return (collectionPriority[a.collection] || 99) - (collectionPriority[b.collection] || 99);
    });

    const leads: any[] = [];
    const seenSignatures = new Set<string>();

    for (const item of sortedRaw) {
      const cleanName = (item.name || "").trim().toLowerCase();
      const cleanEmail = (item.email || "").trim().toLowerCase();
      const cleanPhone = (item.phone || "").replace(/\D/g, "");
      const timeBucket = Math.floor(new Date(item.createdAt || 0).getTime() / (5 * 60 * 1000));

      const contactIdentifier =
        cleanEmail && !cleanEmail.includes("framecipher.com")
          ? cleanEmail
          : cleanPhone || cleanName;

      const signature = `${cleanName}|${contactIdentifier}|${timeBucket}`;
      if (contactIdentifier && seenSignatures.has(signature)) continue;
      if (contactIdentifier) seenSignatures.add(signature);
      leads.push(item);
    }

    return NextResponse.json({ leads }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error: any) {
    console.error("API GET /api/inquiries error:", error);
    return NextResponse.json(
      { leads: [], error: "Failed to load inquiries." },
      { status: 503, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}

export async function PATCH(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response;

  try {
    const body = await req.json();
    const { id, collection: colName, status, notes } = body || {};

    if (!isValidDocId(id) || typeof colName !== "string" || !ALLOWED_INQUIRY_COLLECTIONS.has(colName)) {
      return NextResponse.json(
        { success: false, error: "Valid inquiry ID and collection are required." },
        { status: 400, headers: { "Cache-Control": "private, no-store" } }
      );
    }
    if (status !== undefined && (typeof status !== "string" || !ALLOWED_STATUSES.has(status))) {
      return NextResponse.json(
        { success: false, error: "Invalid inquiry status." },
        { status: 400, headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const firestore = await getOptionalAdminFirestore();
    if (firestore) {
      const updateData: Record<string, any> = { updatedAt: new Date().toISOString() };
      if (status) updateData.status = status;
      if (notes !== undefined) updateData.adminNotes = clampField(notes, 4000);
      await firestore.collection(colName).doc(id.trim()).update(updateData);
    }

    return NextResponse.json(
      { success: true, id: id.trim() },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error: any) {
    console.error("API PATCH /api/inquiries error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to update inquiry." },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}

export async function DELETE(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const colName = searchParams.get("collection");

    if (!isValidDocId(id) || typeof colName !== "string" || !ALLOWED_INQUIRY_COLLECTIONS.has(colName)) {
      return NextResponse.json(
        { success: false, error: "Valid inquiry ID and collection are required." },
        { status: 400, headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const firestore = await getOptionalAdminFirestore();
    if (firestore) {
      await firestore.collection(colName).doc(id.trim()).delete();
    }

    return NextResponse.json(
      { success: true, deletedId: id.trim() },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error: any) {
    console.error("API DELETE /api/inquiries error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to delete inquiry." },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}
