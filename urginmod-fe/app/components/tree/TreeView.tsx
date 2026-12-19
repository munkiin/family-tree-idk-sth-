"use client";

import { useMemo } from "react";
import { Person } from "../../types/person.type";
import { PersonCard } from "./PersonCard";

interface TreeViewProps {
  people: Person[];
  selectedPersonId?: string | null;
  onSelectPerson?: (person: Person) => void;
}

export function TreeView({
  people,
  selectedPersonId,
  onSelectPerson,
}: TreeViewProps) {
  const personMap = useMemo(() => {
    const map = new Map<string, Person>();
    for (const p of people) {
      map.set(p._id, p);
    }
    return map;
  }, [people]);

  const getNameById = (id: string) => {
    return personMap.get(id)?.fullName || `#${id.slice(-4)}`;
  };

  const generations = useMemo(() => {
    if (people.length === 0) return [];

    const levelMap = new Map<string, number>();

    const getLevel = (person: Person, visited = new Set<string>()): number => {
      if (levelMap.has(person._id)) {
        return levelMap.get(person._id)!;
      }
      if (visited.has(person._id)) {
        return 0;
      }
      visited.add(person._id);

      const validParents = (person.parents ?? [])
        .map((pid) => personMap.get(pid))
        .filter((p): p is Person => Boolean(p));

      if (validParents.length === 0) {
        levelMap.set(person._id, 0);
        return 0;
      }

      const maxParentLevel = Math.max(
        ...validParents.map((parent) => getLevel(parent, new Set(visited)))
      );
      const currentLevel = maxParentLevel + 1;
      levelMap.set(person._id, currentLevel);
      return currentLevel;
    };

    const grouped = new Map<number, Person[]>();
    for (const person of people) {
      const lvl = getLevel(person);
      const list = grouped.get(lvl) ?? [];
      list.push(person);
      grouped.set(lvl, list);
    }

    return Array.from(grouped.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([level, members]) => ({
        level,
        members,
      }));
  }, [people, personMap]);

  if (people.length === 0) {
    return (
      <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center text-sm text-slate-400">
        Энэ ургийн модонд хараахан хүн бүртгэгдээгүй байна.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {generations.map((gen, idx) => (
        <div key={gen.level} className="relative">
          {idx > 0 && (
            <div className="flex justify-center -mt-3 mb-3">
              <div className="h-6 w-px bg-emerald-300" />
            </div>
          )}

          <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                {gen.level + 1}-р үе
              </span>
              <span className="text-xs text-slate-400">
                {gen.members.length} хүн
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {gen.members.map((person) => (
                <PersonCard
                  key={person._id}
                  person={person}
                  isSelected={selectedPersonId === person._id}
                  onSelect={onSelectPerson}
                  getNameById={getNameById}
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}