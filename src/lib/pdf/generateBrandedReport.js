import { contact, siteUrl } from '@/data/agency'

/**
 * generateBrandedPdfReport
 * Exports a transparent PDF estimate with Frame Cipher's logo,
 * explicit user inputs, planning assumptions, FX rate, date, and honest disclaimer footer.
 */
export async function generateBrandedPdfReport({
  reportTitle = 'Advertising Media Plan & Performance Estimate',
  platformName = 'Paid Advertising',
  clientName = 'Confidential Client',
  preparedBy = 'Frame Cipher Media Team',
  currency = 'USD',
  country = 'Global',
  industry = 'General Commerce',
  fxRateNote = '',
  disclosureNote = '',
  inputsRows = [],
  assumptionsList = [],
  summaryRows = [],
  funnelRows = [],
  scenarios = [],
  recommendations = [],
  summaryParagraph = '',
}) {
  const { default: jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()

  const marginX = 40
  const marginTop = 60
  const marginBottom = 72
  const contentWidth = pageWidth - marginX * 2
  let y = marginTop
  let pageNumber = 1

  const toDataUrl = async (url) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      return await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.onerror = reject
        reader.readAsDataURL(blob)
      })
    } catch {
      return null
    }
  }

  const logoData = await toDataUrl('/logo.png')
  const generatedDate = new Date().toISOString().slice(0, 10)

  const drawPageFooter = (pageNum) => {
    pdf.setDrawColor('#262626')
    pdf.setLineWidth(1)
    pdf.line(marginX, pageHeight - 54, pageWidth - marginX, pageHeight - 54)

    pdf.setFont('helvetica', 'italic')
    pdf.setFontSize(7.5)
    pdf.setTextColor('#52525B')
    pdf.text(
      'Estimate based on the assumptions above — not a guarantee.',
      marginX,
      pageHeight - 40
    )

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor('#71717A')
    const footerCompany = `FRAME CIPHER | ${contact.email} | ${contact.phone} | ${contact.location}`
    pdf.text(footerCompany, marginX, pageHeight - 24)
    pdf.text(`${siteUrl}  |  Page ${pageNum}`, pageWidth - marginX - 130, pageHeight - 24)
  }

  const drawPageHeader = () => {
    pdf.setFillColor('#0A0A0A')
    pdf.rect(0, 0, pageWidth, 48, 'F')

    if (logoData) {
      try {
        pdf.addImage(logoData, 'PNG', marginX, 10, 28, 28)
      } catch {
        pdf.setFillColor('#9333EA')
        pdf.circle(marginX + 14, 24, 12, 'F')
      }
    } else {
      pdf.setFillColor('#9333EA')
      pdf.circle(marginX + 14, 24, 12, 'F')
    }

    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(11)
    pdf.setTextColor('#A855F7')
    pdf.text('FRAME CIPHER — MEDIA PLANNING ESTIMATE', marginX + 38, 22)

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor('#A1A1AA')
    pdf.text(`Platform: ${platformName}  |  Date: ${generatedDate}`, marginX + 38, 34)

    y = marginTop + 10
  }

  const ensureSpace = (neededHeight = 24) => {
    if (y + neededHeight > pageHeight - marginBottom) {
      drawPageFooter(pageNumber)
      pdf.addPage()
      pageNumber += 1
      drawPageHeader()
    }
  }

  drawPageHeader()

  // Report Header
  ensureSpace(50)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(15)
  pdf.setTextColor('#18181B')
  pdf.text(reportTitle, marginX, y)
  y += 18

  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(9)
  pdf.setTextColor('#52525B')
  pdf.text(`Prepared for: ${clientName}   |   Prepared by: ${preparedBy}`, marginX, y)
  y += 14
  pdf.text(`Market: ${country} (${currency})   |   Vertical: ${industry}`, marginX, y)
  y += 14
  if (fxRateNote) {
    pdf.text(fxRateNote, marginX, y)
    y += 14
  }
  y += 6

  if (disclosureNote) {
    const splitDisc = pdf.splitTextToSize(`Disclosure: ${disclosureNote}`, contentWidth - 16)
    const boxH = splitDisc.length * 11 + 12
    ensureSpace(boxH + 8)
    pdf.setFillColor('#FEF3C7')
    pdf.rect(marginX, y - 8, contentWidth, boxH, 'F')
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8.5)
    pdf.setTextColor('#92400E')
    pdf.text(splitDisc, marginX + 8, y + 4)
    y += boxH + 10
  }

  pdf.setDrawColor('#E4E4E7')
  pdf.setLineWidth(1)
  pdf.line(marginX, y, pageWidth - marginX, y)
  y += 18

  const drawSectionHeading = (title) => {
    ensureSpace(28)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(11)
    pdf.setTextColor('#9333EA')
    pdf.text(title, marginX, y)
    y += 8
    pdf.setDrawColor('#E4E4E7')
    pdf.line(marginX, y, pageWidth - marginX, y)
    y += 16
  }

  const drawTableRow = (label, value) => {
    ensureSpace(22)
    pdf.setFillColor('#F4F4F5')
    pdf.rect(marginX, y - 10, contentWidth, 18, 'F')
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8.5)
    pdf.setTextColor('#3F3F46')
    pdf.text(String(label), marginX + 8, y + 2)
    pdf.setFont('helvetica', 'bold')
    pdf.setTextColor('#18181B')
    pdf.text(String(value), marginX + 250, y + 2)
    y += 22
  }

  if (inputsRows.length > 0) {
    drawSectionHeading('Inputs Used')
    inputsRows.forEach(([k, v]) => drawTableRow(k, v))
    y += 10
  }

  if (summaryRows.length > 0) {
    drawSectionHeading('Projected Results & Unit Economics')
    summaryRows.forEach(([k, v]) => drawTableRow(k, v))
    y += 10
  }

  if (funnelRows.length > 0) {
    drawSectionHeading('Funnel Volume Projections')
    funnelRows.forEach(([k, v]) => drawTableRow(k, v))
    y += 10
  }

  if (scenarios.length > 0) {
    drawSectionHeading('Spend Levels (Constant Efficiency Illustration)')
    scenarios.forEach((sc) => {
      ensureSpace(46)
      pdf.setDrawColor('#9333EA')
      pdf.setFillColor('#FAFAFA')
      pdf.roundedRect(marginX, y - 8, contentWidth, 38, 4, 4, 'FD')

      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(9.5)
      pdf.setTextColor('#18181B')
      pdf.text(`${sc.label}: ${sc.budgetFormatted}`, marginX + 12, y + 6)

      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(8)
      pdf.setTextColor('#52525B')
      const details = sc.revenueFormatted
        ? `Results: ${sc.conversions}  |  Revenue: ${sc.revenueFormatted}  |  ROAS: ${sc.roas}x  |  Contribution: ${sc.profitFormatted}`
        : `Results: ${sc.conversions}  |  Cost/Result: ${sc.cpaFormatted || '—'}`
      pdf.text(details, marginX + 12, y + 20)
      y += 46
    })
    y += 8
  }

  if (assumptionsList.length > 0) {
    drawSectionHeading('Planning Assumptions')
    assumptionsList.forEach((item, i) => {
      const splitText = pdf.splitTextToSize(`${i + 1}. ${item}`, contentWidth - 16)
      const boxHeight = splitText.length * 11 + 8
      ensureSpace(boxHeight + 4)
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(8.5)
      pdf.setTextColor('#3F3F46')
      pdf.text(splitText, marginX + 6, y + 2)
      y += boxHeight + 2
    })
    y += 10
  }

  if (recommendations.length > 0) {
    drawSectionHeading('Diagnostic Notes')
    recommendations.forEach((rec, i) => {
      const splitText = pdf.splitTextToSize(`[${i + 1}] ${rec}`, contentWidth - 16)
      const boxHeight = splitText.length * 12 + 10
      ensureSpace(boxHeight + 6)
      pdf.setFillColor('#F9FAFB')
      pdf.rect(marginX, y - 8, contentWidth, boxHeight, 'F')
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(8.5)
      pdf.setTextColor('#374151')
      pdf.text(splitText, marginX + 8, y + 4)
      y += boxHeight + 4
    })
    y += 10
  }

  if (summaryParagraph) {
    drawSectionHeading('Summary')
    const splitSummary = pdf.splitTextToSize(summaryParagraph, contentWidth - 16)
    const summaryHeight = splitSummary.length * 13 + 14
    ensureSpace(summaryHeight)
    pdf.setFillColor('#F3E8FF')
    pdf.rect(marginX, y - 8, contentWidth, summaryHeight, 'F')
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)
    pdf.setTextColor('#581C87')
    pdf.text(splitSummary, marginX + 8, y + 6)
    y += summaryHeight + 10
  }

  drawPageFooter(pageNumber)

  const safeFilename = `frame-cipher-${platformName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-estimate-${generatedDate}.pdf`
  pdf.save(safeFilename)
}
