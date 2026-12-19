"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFamilyCode } from "../context/FamilyCodeContext";
import { personService } from "../services/person.service";
import { matchService } from "../services/match.service";
import { Person } from "../types/person.type";
import { MatchSuggestion } from "../types/suggestion.type";
import { AuditLog } from "../types/audit-log.type";
import { CodeBadgeHeader } from "../components/common/CodeBadgeHeader";
import { TreeView } from "../components/tree/TreeView";
import { AddRelativesForm } from "../components/tree/AddRelativesForm";
import { MatchSuggestionList } from "../components/match/MatchSuggestionList";
import { AuditLogHistory } from "../components/match/AuditLogHistory";

function unwrapList<T>(res: T[] | Record<string, unknown>, key: string): T[] {
  if (Array.isArray(res)) return res;
  const candidate = res?.[key];
  return Array.isArray(candidate) ? (candidate as T[]) : [];
}

export default function TreePage() {
  const router = useRouter();
  const { code, isAdmin, activeTree } = useFamilyCode();

  const [people, setPeople] = useState<Person[]>([]);
  const [suggestions, setSuggestions] = useState<MatchSuggestion[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const treeId = activeTree?._id;

  const refreshAll = useCallback(async () => {
    setError("");
    setLoading(true);
    try {
      const [peopleRes, suggestionsRes, logsRes] = await Promise.allSettled([
        personService.getPeople(treeId),
        personService.getMatchSuggestions(treeId),
        matchService.getAuditLogs(treeId),
      ]);

      if (peopleRes.status === "fulfilled") {
        setPeople(unwrapList<Person>(peopleRes.value, "people"));
      } else {
        setPeople([]);
        setError(
          peopleRes.reason instanceof Error
            ? peopleRes.reason.message
            : "Хүмүүсийн мэдээлэл татахад алдаа гарлаа."
        );
      }

      if (suggestionsRes.status === "fulfilled") {
        setSuggestions(
          unwrapList<MatchSuggestion>(suggestionsRes.value, "suggestions")
        );
      } else {
        setSuggestions([]);
      }

      if (logsRes.status === "fulfilled") {
        setLogs(unwrapList<AuditLog>(logsRes.value, "logs"));
      } else {
        setLogs([]);
      }
    } finally {
      setLoading(false);
    }
  }, [treeId]);  
  
  useEffect(() => {
    if (!code && !activeTree) {
      router.replace("/");
      return;
    }
    refreshAll();
  }, [code, activeTree, router, refreshAll]);
  

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CodeBadgeHeader />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3.5 rounded-2xl">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Зүүн/Төв хэсэг: Ургийн мод */}
          <section className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Ургийн мод ({people.length} хүн)
              </h2>
              {selectedPersonId && (
                <button
                  type="button"
                  onClick={() => setSelectedPersonId(null)}
                  className="text-xs text-slate-500 hover:text-slate-800 underline"
                >
                  Сонголт арилгах
                </button>
              )}
            </div>

            {loading ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-400">
                Ургийн модыг ачааллаж байна...
              </div>
            ) : (
              <TreeView
                people={people}
                selectedPersonId={selectedPersonId}
                onSelectPerson={(person) => setSelectedPersonId(person._id)}
              />
            )}
          </section>

          {/* Баруун хэсэг: Хамаатан нэмэх, Санал, Түүх */}
          <aside className="lg:col-span-5 space-y-6">
            <AddRelativesForm
              treeId={treeId || ""}
              targetPersonId={selectedPersonId || undefined}
              onSuccess={refreshAll}
            />

            <MatchSuggestionList
              suggestions={suggestions}
              isAdmin={isAdmin}
              onUpdated={refreshAll}
            />

            <AuditLogHistory
              logs={logs}
              isAdmin={isAdmin}
              onReverted={refreshAll}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}