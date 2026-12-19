"use client";

import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AddRelativesPayload, Gender } from "../../types/person.type";
import { personService } from "../../services/person.service";

interface AddRelativesFormProps {
  treeId: string;
  targetPersonId?: string;
  onSuccess?: () => void;
}

interface SiblingDraft {
  fullName: string;
  gender: Gender;
  birthYear: string;
}

export function AddRelativesForm({
  treeId,
  targetPersonId,
  onSuccess,
}: AddRelativesFormProps) {
  const [selfName, setSelfName] = useState("");
  const [selfGender, setSelfGender] = useState<Gender>("male");
  const [selfBirthYear, setSelfBirthYear] = useState("");

  const [fatherName, setFatherName] = useState("");
  const [fatherBirthYear, setFatherBirthYear] = useState("");
  const [motherName, setMotherName] = useState("");
  const [motherBirthYear, setMotherBirthYear] = useState("");

  const [paternalGfName, setPaternalGfName] = useState("");
  const [paternalGmName, setPaternalGmName] = useState("");
  const [maternalGfName, setMaternalGfName] = useState("");
  const [maternalGmName, setMaternalGmName] = useState("");

  const [siblings, setSiblings] = useState<SiblingDraft[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const addSiblingRow = () => {
    setSiblings((prev) => [
      ...prev,
      { fullName: "", gender: "male", birthYear: "" },
    ]);
  };

  const updateSibling = (
    index: number,
    patch: Partial<SiblingDraft>
  ) => {
    setSiblings((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const removeSibling = (index: number) => {
    setSiblings((prev) => prev.filter((_, idx) => idx !== index));
  };

  const parseYear = (raw: string): number | undefined => {
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    const num = Number(trimmed);
    return Number.isFinite(num) ? num : undefined;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selfName.trim()) {
      setError("Өөрийн нэрийг оруулна уу.");
      return;
    }

    setError("");
    setSuccessMsg("");
    setSubmitting(true);

    const payload: AddRelativesPayload = {
      treeId,
      targetPersonId,
      self: {
        fullName: selfName.trim(),
        gender: selfGender,
        birthYear: parseYear(selfBirthYear),
      },
      ...(fatherName.trim()
        ? {
            father: {
              fullName: fatherName.trim(),
              birthYear: parseYear(fatherBirthYear),
            },
          }
        : {}),
      ...(motherName.trim()
        ? {
            mother: {
              fullName: motherName.trim(),
              birthYear: parseYear(motherBirthYear),
            },
          }
        : {}),
      ...(paternalGfName.trim()
        ? { paternalGrandfather: { fullName: paternalGfName.trim() } }
        : {}),
      ...(paternalGmName.trim()
        ? { paternalGrandmother: { fullName: paternalGmName.trim() } }
        : {}),
      ...(maternalGfName.trim()
        ? { maternalGrandfather: { fullName: maternalGfName.trim() } }
        : {}),
      ...(maternalGmName.trim()
        ? { maternalGrandmother: { fullName: maternalGmName.trim() } }
        : {}),
      ...(siblings.some((s) => s.fullName.trim())
        ? {
            siblings: siblings
              .filter((s) => s.fullName.trim())
              .map((s) => ({
                fullName: s.fullName.trim(),
                gender: s.gender,
                birthYear: parseYear(s.birthYear),
              })),
          }
        : {}),
    };

    try {
      await personService.addRelatives(payload);
      setSuccessMsg("Мэдээлэл амжилттай нэмэгдлээ.");
      setSelfName("");
      setSelfBirthYear("");
      setFatherName("");
      setFatherBirthYear("");
      setMotherName("");
      setMotherBirthYear("");
      setPaternalGfName("");
      setPaternalGmName("");
      setMaternalGfName("");
      setMaternalGmName("");
      setSiblings([]);
      onSuccess?.();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Хамаатан нэмэхэд алдаа гарлаа."
      );
    } finally {
      setSubmitting(false);
    }
  };
  

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5"
    >
      <div>
        <h2 className="text-base font-bold text-slate-900">
          Удам угсаа нэмэх форм
        </h2>
        <p className="text-xs text-slate-500">
          Өөрийн мэдээлэл, эцэг/эх, дээд үеийн өвөг/эмэг болон ах эгч дүүс
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-xl">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3 rounded-xl">
          {successMsg}
        </div>
      )}

      {/* Өөрөө */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          1. Өөрийн мэдээлэл (*)
        </h3>
        <Input
          placeholder="Овог нэр *"
          value={selfName}
          onChange={(e) => setSelfName(e.target.value)}
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={selfGender}
            onChange={(e) => setSelfGender(e.target.value as Gender)}
            className="h-9 rounded-md border border-slate-200 bg-white px-3 text-xs text-slate-800"
          >
            <option value="male">Эрэгтэй</option>
            <option value="female">Эмэгтэй</option>
            <option value="other">Бусад</option>
          </select>
          <Input
            type="number"
            placeholder="Төрсөн он"
            value={selfBirthYear}
            onChange={(e) => setSelfBirthYear(e.target.value)}
          />
        </div>
      </div>

      {/* Эцэг / Эх */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          2. Эцэг, эх (Дээш 1-р үе)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input
            placeholder="Аавын нэр"
            value={fatherName}
            onChange={(e) => setFatherName(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Аавын төрсөн он"
            value={fatherBirthYear}
            onChange={(e) => setFatherBirthYear(e.target.value)}
          />
          <Input
            placeholder="Ээжийн нэр"
            value={motherName}
            onChange={(e) => setMotherName(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Ээжийн төрсөн он"
            value={motherBirthYear}
            onChange={(e) => setMotherBirthYear(e.target.value)}
          />
        </div>
      </div>

      {/* Дээш 2-р үе (Өвөг / Эмэг) */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          3. Өвөг, эмэг эх (Дээш 2-р үе)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input
            placeholder="Эцгийн талын өвөө"
            value={paternalGfName}
            onChange={(e) => setPaternalGfName(e.target.value)}
          />
          <Input
            placeholder="Эцгийн талын эмээ"
            value={paternalGmName}
            onChange={(e) => setPaternalGmName(e.target.value)}
          />
          <Input
            placeholder="Эхийн талын өвөө"
            value={maternalGfName}
            onChange={(e) => setMaternalGfName(e.target.value)}
          />
          <Input
            placeholder="Эхийн талын эмээ"
            value={maternalGmName}
            onChange={(e) => setMaternalGmName(e.target.value)}
          />
        </div>
      </div>

      {/* Ах эгч дүүс */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            4. Ах, эгч, дүүс
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addSiblingRow}
          >
            + Нэмэх
          </Button>
        </div>

        {siblings.map((sib, idx) => (
          <div key={idx} className="grid grid-cols-12 gap-2 items-center">
            <Input
              className="col-span-5"
              placeholder="Нэр"
              value={sib.fullName}
              onChange={(e) => updateSibling(idx, { fullName: e.target.value })}
            />
            <select
              value={sib.gender}
              onChange={(e) =>
                updateSibling(idx, { gender: e.target.value as Gender })
              }
              className="col-span-3 h-9 rounded-md border border-slate-200 bg-white px-2 text-xs"
            >
              <option value="male">Эр</option>
              <option value="female">Эм</option>
              <option value="other">Бусад</option>
            </select>
            <Input
              type="number"
              className="col-span-2"
              placeholder="Он"
              value={sib.birthYear}
              onChange={(e) =>
                updateSibling(idx, { birthYear: e.target.value })
              }
            />
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="col-span-2 text-red-600"
              onClick={() => removeSibling(idx)}
            >
              Хасах
            </Button>
          </div>
        ))}
      </div>

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Хадгалж байна..." : "Ургийн модонд нэмэх"}
      </Button>
    </form>
  );
}