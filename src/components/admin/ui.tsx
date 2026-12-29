/**
 * Frame Cipher Admin UI Kit
 * Shared, dashboard-grade primitives. Every admin screen should compose these
 * instead of hand-rolling hex colors, so typography/buttons stay consistent.
 *
 * Palette (light workspace):
 *   text      #09090B / secondary #3F3F46 / muted #71717A / subtle #A1A1AA
 *   surface   #FFFFFF / muted #FAFAFA / hover #F4F4F5 / page bg #F6F6F7
 *   border    #E4E4E7 / strong #D4D4D8
 *   accent    #7C3AED (hover #6D28D9, soft #F5F3FF, border #DDD6FE)
 */
import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Loader2 } from "lucide-react";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "subtle";
type ButtonSize = "sm" | "md" | "lg";

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 select-none";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-[#7C3AED] text-white shadow-[0_1px_2px_rgba(124,58,237,0.25)] hover:bg-[#6D28D9] active:bg-[#5B21B6]",
  secondary:
    "bg-white text-[#18181B] border border-[#E4E4E7] shadow-[0_1px_2px_rgba(9,9,11,0.04)] hover:bg-[#FAFAFA] hover:border-[#D4D4D8]",
  ghost: "text-[#3F3F46] hover:bg-[#F4F4F5] hover:text-[#09090B]",
  subtle: "bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE] hover:bg-[#EDE9FE]",
  danger: "bg-white text-[#DC2626] border border-[#FECACA] hover:bg-[#FEF2F2] hover:border-[#FCA5A5]",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-9 px-3.5 text-[13px]",
  lg: "h-11 px-5 text-sm",
};

export function buttonClass(variant: ButtonVariant = "secondary", size: ButtonSize = "md", className?: string) {
  return cx(buttonBase, buttonVariants[variant], buttonSizes[size], className);
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  loading?: boolean;
}

export function Button({
  variant = "secondary",
  size = "md",
  icon: Icon,
  iconRight: IconRight,
  loading,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4 shrink-0" /> : null}
      {children}
      {IconRight && <IconRight className="h-4 w-4 shrink-0" />}
    </button>
  );
}

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
}

export function LinkButton({
  href,
  variant = "secondary",
  size = "md",
  icon: Icon,
  iconRight: IconRight,
  className,
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      {children}
      {IconRight && <IconRight className="h-4 w-4 shrink-0" />}
    </Link>
  );
}

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  size?: "sm" | "md";
}

export function IconButton({ icon: Icon, label, active, size = "md", className, type = "button", ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(
        "inline-flex items-center justify-center rounded-lg transition-colors duration-150 disabled:opacity-40 disabled:pointer-events-none",
        size === "sm" ? "h-8 w-8" : "h-9 w-9",
        active
          ? "bg-[#F5F3FF] text-[#6D28D9]"
          : "text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#09090B]",
        className
      )}
      {...rest}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function PageContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-6", className)}>{children}</div>;
}

export function PageHeading({
  title,
  description,
  actions,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-[22px] sm:text-2xl font-semibold tracking-tight text-[#09090B]">{title}</h1>
        {description && <p className="mt-1 text-sm text-[#71717A]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ children, className, padded = true }: { children: React.ReactNode; className?: string; padded?: boolean }) {
  return (
    <div
      className={cx(
        "rounded-xl border border-[#E4E4E7] bg-white shadow-[0_1px_2px_rgba(9,9,11,0.04)] min-w-0",
        padded && "p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description,
  actions,
  icon: Icon,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-col gap-3 border-b border-[#F4F4F5] px-5 py-4 sm:flex-row sm:items-center sm:justify-between", className)}>
      <div className="flex min-w-0 items-start gap-3">
        {Icon && (
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED]">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold tracking-tight text-[#09090B]">{title}</h3>
          {description && <p className="mt-0.5 text-[13px] text-[#71717A]">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Forms                                                               */
/* ------------------------------------------------------------------ */

export const inputClass =
  "w-full h-9 rounded-lg border border-[#E4E4E7] bg-white px-3 text-sm text-[#09090B] placeholder:text-[#A1A1AA] shadow-[0_1px_2px_rgba(9,9,11,0.03)] transition-colors focus:border-[#7C3AED] focus:outline-none focus:ring-3 focus:ring-[#7C3AED]/15 disabled:bg-[#FAFAFA] disabled:text-[#A1A1AA]";

export const textareaClass =
  "w-full rounded-lg border border-[#E4E4E7] bg-white px-3 py-2.5 text-sm leading-relaxed text-[#09090B] placeholder:text-[#A1A1AA] shadow-[0_1px_2px_rgba(9,9,11,0.03)] transition-colors focus:border-[#7C3AED] focus:outline-none focus:ring-3 focus:ring-[#7C3AED]/15";

export const selectClass = cx(inputClass, "pr-8 appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2371717a' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")] bg-[length:12px] bg-[right_10px_center] bg-no-repeat");

export const labelClass = "block text-[13px] font-medium text-[#3F3F46] mb-1.5";
export const hintClass = "mt-1.5 text-xs text-[#71717A]";

export function Field({
  label,
  hint,
  htmlFor,
  children,
  className,
}: {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={htmlFor} className={labelClass}>
          {label}
        </label>
      )}
      {children}
      {hint && <p className={hintClass}>{hint}</p>}
    </div>
  );
}

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className, ...rest },
  ref
) {
  return <input ref={ref} className={cx(inputClass, className)} {...rest} />;
});

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...rest }, ref) {
    return <textarea ref={ref} className={cx(textareaClass, className)} {...rest} />;
  }
);

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(function Select(
  { className, children, ...rest },
  ref
) {
  return (
    <select ref={ref} className={cx(selectClass, className)} {...rest}>
      {children}
    </select>
  );
});

export function SearchInput({
  className,
  icon: Icon,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { icon: LucideIcon }) {
  return (
    <div className={cx("relative", className)}>
      <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
      <input className={cx(inputClass, "pl-9")} {...rest} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Status & data display                                               */
/* ------------------------------------------------------------------ */

type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "info";

const badgeTones: Record<BadgeTone, string> = {
  neutral: "bg-[#F4F4F5] text-[#3F3F46] border-[#E4E4E7]",
  accent: "bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]",
  success: "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]",
  warning: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]",
  danger: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
  info: "bg-[#F0F9FF] text-[#0369A1] border-[#BAE6FD]",
};

export function badgeClass(tone: BadgeTone = "neutral", className?: string) {
  return cx(
    "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
    badgeTones[tone],
    className
  );
}

export function Badge({
  tone = "neutral",
  dot,
  children,
  className,
}: {
  tone?: BadgeTone;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={badgeClass(tone, className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  trend,
  trendPositive = true,
}: {
  label: string;
  value: React.ReactNode;
  icon?: LucideIcon;
  hint?: React.ReactNode;
  trend?: string;
  trendPositive?: boolean;
}) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span className="truncate text-[13px] font-medium text-[#71717A]" title={label}>
          {label}
        </span>
        {Icon && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED]">
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <div className="adm-num truncate text-[28px] font-semibold leading-none tracking-tight text-[#09090B]">{value}</div>
      {(trend || hint) && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {trend && (
            <span className={cx("font-semibold adm-num", trendPositive ? "text-[#16A34A]" : "text-[#DC2626]")}>{trend}</span>
          )}
          {hint && <span className="text-[#71717A]">{hint}</span>}
        </div>
      )}
    </Card>
  );
}

export const tableClass = "w-full text-left text-sm";
export const theadClass = "bg-[#FAFAFA] border-b border-[#E4E4E7] text-xs font-medium text-[#71717A]";
export const thClass = "px-4 py-2.5 font-medium whitespace-nowrap";
export const tdClass = "px-4 py-3 text-[#3F3F46] align-middle";
export const trClass = "border-b border-[#F4F4F5] last:border-0 transition-colors hover:bg-[#FAFAFA]";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      {Icon && (
        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A]">
          <Icon className="h-5 w-5" />
        </span>
      )}
      <p className="text-[15px] font-semibold text-[#09090B]">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-[#71717A]">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: Array<{ id: T; label: React.ReactNode; count?: number }>;
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div className={cx("inline-flex items-center gap-1 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-1", className)} role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cx(
              "inline-flex h-7 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors",
              active ? "bg-white text-[#09090B] shadow-[0_1px_2px_rgba(9,9,11,0.08)]" : "text-[#71717A] hover:text-[#09090B]"
            )}
          >
            {tab.label}
            {typeof tab.count === "number" && (
              <span className={cx("adm-num rounded px-1.5 text-[11px]", active ? "bg-[#F5F3FF] text-[#6D28D9]" : "bg-[#F4F4F5] text-[#71717A]")}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
