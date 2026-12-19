"use client";

import { Person } from "../../types/person.type";

interface PersonCardProps {
  person: Person;
  isSelected?: boolean;
  onSelect?: (person: Person) => void;
  getNameById: (id: string) => string;
}

export function PersonCard({
  person,
  isSelected = false,
  onSelect,
  getNameById,
}: PersonCardProps) {
  const parents = person.parents ?? [];
  const children = person.children ?? [];

  return (
    <div
      onClick={() => onSelect?.(person)}
      className={`p-4 rounded-2xl border bg-white transition ${
        onSelect ? "cursor-pointer" : ""
      } ${
        isSelected
          ? "border-emerald-600 ring-2 ring-emerald-100"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold text-slate-900 text-sm">{person.fullName}</h3>
          {person.gender && (
            <p className="text-[11px] text-slate-400 capitalize">
              {person.gender}
            </p>
          )}
        </div>
        <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
          {person.birthYear ?? "Он тодорхойгүй"}
        </span>
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-100 text-xs text-slate-600 space-y-1">
        <p>
          <span className="font-semibold text-slate-700">Эцэг/Эх:</span>{" "}
          {parents.length > 0
            ? parents.map(getNameById).join(", ")
            : "Бүртгэлгүй"}
        </p>
        <p>
          <span className="font-semibold text-slate-700">Хүүхдүүд:</span>{" "}
          {children.length > 0
            ? children.map(getNameById).join(", ")
            : "Бүртгэлгүй"}
        </p>
      </div>
    </div>
  );
}