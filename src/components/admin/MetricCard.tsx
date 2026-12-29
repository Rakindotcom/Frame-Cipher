import React from "react";
import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, cx } from "@/components/admin/ui";

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: string;
  changePositive?: boolean;
  period?: string;
  icon: LucideIcon;
  color?: "blue" | "emerald" | "amber" | "purple";
}

const colorMap = {
  blue: "bg-[#F5F3FF] text-[#7C3AED]",
  emerald: "bg-[#F0FDF4] text-[#16A34A]",
  amber: "bg-[#FFFBEB] text-[#D97706]",
  purple: "bg-[#F5F3FF] text-[#7C3AED]",
};

export function MetricCard({
  label,
  value,
  change,
  changePositive = true,
  period = "vs last week",
  icon: Icon,
  color = "purple",
}: MetricCardProps) {
  return (
    <Card className="flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-3">
        <span
          title={label}
          className="truncate text-[13px] font-medium text-[#71717A]"
        >
          {label}
        </span>
        <span className={cx("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", colorMap[color])}>
          <Icon className="h-4 w-4" />
        </span>
      </div>

      <div className="min-w-0">
        <div className="adm-num truncate text-[28px] font-semibold leading-none tracking-tight text-[#09090B]">
          {value}
        </div>

        {change && (
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <span
              className={cx(
                "adm-num inline-flex shrink-0 items-center font-semibold",
                changePositive ? "text-[#16A34A]" : "text-[#DC2626]"
              )}
            >
              {changePositive ? (
                <ArrowUpRight className="mr-0.5 h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="mr-0.5 h-3.5 w-3.5" />
              )}
              <span>{change}</span>
            </span>
            <span className="truncate text-[#71717A]">{period}</span>
          </div>
        )}
      </div>
    </Card>
  );
}
