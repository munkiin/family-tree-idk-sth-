"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFamilyCode } from "./context/FamilyCodeContext";
import { treeService } from "./services/tree.service";
import { Tree } from "./types/tree.type";

export default function HomePage() {
  const router = useRouter();
  const { setSession } = useFamilyCode();

  const [joinCode, setJoinCode] = useState("");
  const [newTreeName, setNewTreeName] = useState("");
  const [loadingAction, setLoadingAction] = useState<"join" | "create" | null>(
    null
  );
  const [error, setError] = useState("");

  const handleJoinByCode = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = joinCode.trim();
    if (!trimmed) {
      setError("Гэр бүлийн кодоо оруулна уу.");
      return;
    }

    setError("");
    setLoadingAction("join");
    try {
      const result = await treeService.verifyCode(trimmed);
      setSession(trimmed, result.role, result.tree);
      router.push("/tree");
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Код шалгахад алдаа гарлаа."
      );
    } finally {
      setLoadingAction(null);
    }
  };

  const handleCreateNewTree = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = newTreeName.trim();
    if (!trimmedName) {
      setError("Шинэ ургийн модны нэрийг оруулна уу.");
      return;
    }

    setError("");
    setLoadingAction("create");
    try {
      const res = await treeService.createTree(trimmedName);
      const createdTree: Tree =
        "tree" in res && res.tree ? res.tree : (res as Tree);
      const initialCode = createdTree.adminCode || createdTree.memberCode || "";
      setSession(initialCode, "admin", createdTree);
      router.push("/tree");
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Мод үүсгэхэд алдаа гарлаа."
      );
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-4xl space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-bold text-slate-900">Ургийн Мод</h1>
          <p className="text-sm text-slate-500">
            Гэр бүлийн кодоор нэвтрэх эсвэл шинэ ургийн мод үүсгэнэ үү
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form
            onSubmit={handleJoinByCode}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm"
          >
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                Кодоор орох
              </h2>
              <p className="text-xs text-slate-500">
                Admin эсвэл Member кодоо хийж модонд орно
              </p>
            </div>

            <Input
              placeholder="Жишээ нь: ADM-1234 эсвэл MEM-5678"
              value={joinCode}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setJoinCode(e.target.value)
              }
            />

            <Button
              type="submit"
              disabled={loadingAction !== null}
              className="w-full"
            >
              {loadingAction === "join" ? "Шалгаж байна..." : "Мод руу орох"}
            </Button>
          </form>

          <form
            onSubmit={handleCreateNewTree}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm"
          >
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                Шинэ мод үүсгэх
              </h2>
              <p className="text-xs text-slate-500">
                Шинэ ургийн мод үүсгэж Admin эрхээр эхэлнэ
              </p>
            </div>

            <Input
              placeholder="Ургийн модны нэр"
              value={newTreeName}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setNewTreeName(e.target.value)
              }
            />

            <Button
              type="submit"
              variant="secondary"
              disabled={loadingAction !== null}
              className="w-full"
            >
              {loadingAction === "create" ? "Үүсгэж байна..." : "Шинэ мод үүсгэх"}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}