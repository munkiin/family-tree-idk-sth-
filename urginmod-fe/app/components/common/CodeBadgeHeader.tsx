"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useFamilyCode } from "../../context/FamilyCodeContext";

interface CodeBadgeHeaderProps {
  treeName?: string;
  adminCode?: string;
  memberCode?: string;
}

export function CodeBadgeHeader({
  treeName,
  adminCode,
  memberCode,
}: CodeBadgeHeaderProps) {
  const router = useRouter();
  const { code, role, isAdmin, activeTree, clearSession } = useFamilyCode();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const displayTreeName = treeName || activeTree?.name || "Ургийн мод";
  const displayAdminCode = adminCode || activeTree?.adminCode;
  const displayMemberCode = memberCode || activeTree?.memberCode;

  const handleCopy = async (label: string, value?: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
    }
  };

  const handleLeave = () => {
    clearSession();
    router.push("/");
  };

  return (
    <header className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-bold text-slate-900">{displayTreeName}</h1>
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              isAdmin
                ? "bg-emerald-100 text-emerald-700"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {(role || "member").toUpperCase()}
          </span>
        </div>
        <p className="text-xs text-slate-500">
          {code ? `Идэвхтэй код: ${code}` : "Код бүртгэгдээгүй"}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        {displayAdminCode && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => handleCopy("admin", displayAdminCode)}
          >
            {copiedKey === "admin"
              ? "Хуулагдлаа!"
              : `Admin: ${displayAdminCode}`}
          </Button>
        )}

        {displayMemberCode && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => handleCopy("member", displayMemberCode)}
          >
            {copiedKey === "member"
              ? "Хуулагдлаа!"
              : `Member: ${displayMemberCode}`}
          </Button>
        )}

        <Button type="button" size="sm" variant="ghost" onClick={handleLeave}>
          Код солих
        </Button>
      </div>
    </header>
  );
} 