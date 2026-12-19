"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AuditLog } from "../../types/audit-log.type";
import { matchService } from "../../services/match.service";

interface AuditLogHistoryProps {
  logs: AuditLog[];
  isAdmin: boolean;
  onReverted?: () => void;
}

export function AuditLogHistory({
  logs,
  isAdmin,
  onReverted,
}: AuditLogHistoryProps) {
  const [revertingId, setRevertingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleRevert = async (logId: string) => {
    setError("");
    setRevertingId(logId);
    try {
      await matchService.revertLog(logId);
      onReverted?.();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Буцаахад алдаа гарлаа."
      );
    } finally {
      setRevertingId(null);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
      <h2 className="text-base font-bold text-slate-900">
        Өөрчлөлтийн түүх ({logs.length})
      </h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-2.5 rounded-xl">
          {error}
        </div>
      )}

      {logs.length === 0 ? (
        <p className="text-xs text-slate-400 py-4 text-center">
          Түүх одоогоор хоосон байна.
        </p>
      ) : (
        <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
          {logs.map((log) => {
            const canRevert = isAdmin && !log.isReverted;

            return (
              <div
                key={log._id}
                className="border border-slate-100 bg-slate-50/70 rounded-xl p-3 flex items-start justify-between gap-3"
              >
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-slate-800">
                    {log.description || log.action}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {new Date(log.createdAt).toLocaleString("mn-MN")}
                    {log.isReverted ? " • Буцаагдсан" : ""}
                  </p>
                </div>

                {canRevert && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={revertingId === log._id}
                    onClick={() => handleRevert(log._id)}
                  >
                    {revertingId === log._id ? "..." : "Буцаах"}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}