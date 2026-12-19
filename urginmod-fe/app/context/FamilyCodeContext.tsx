"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { FamilyRole, Tree } from "../types/tree.type";
import { getStoredFamilyCode, setStoredFamilyCode } from "../services/api";

const ROLE_STORAGE_KEY = "familyRole";
const TREE_STORAGE_KEY = "activeTree";

interface FamilyCodeContextValue {
  code: string | null;
  role: FamilyRole | null;
  isAdmin: boolean;
  activeTree: Tree | null;
  setSession: (code: string, role: FamilyRole, tree?: Tree | null) => void;
  setActiveTree: (tree: Tree | null) => void;
  clearSession: () => void;
}

const FamilyCodeContext = createContext<FamilyCodeContextValue | undefined>(
  undefined
);

export function FamilyCodeProvider({ children }: { children: React.ReactNode }) {
  const [code, setCode] = useState<string | null>(null);
  const [role, setRole] = useState<FamilyRole | null>(null);
  const [activeTree, setActiveTreeState] = useState<Tree | null>(null);

  useEffect(() => {
    const savedCode = getStoredFamilyCode();
    const savedRole = window.localStorage.getItem(
      ROLE_STORAGE_KEY
    ) as FamilyRole | null;
    const savedTreeRaw = window.localStorage.getItem(TREE_STORAGE_KEY);

    if (savedCode) setCode(savedCode);
    if (savedRole === "admin" || savedRole === "member") {
      setRole(savedRole);
    }
    if (savedTreeRaw) {
      try {
        setActiveTreeState(JSON.parse(savedTreeRaw) as Tree);
      } catch {
        window.localStorage.removeItem(TREE_STORAGE_KEY);
      }
    }
  }, []);

  const setSession = useCallback(
    (nextCode: string, nextRole: FamilyRole, tree?: Tree | null) => {
      const trimmed = nextCode.trim();
      setStoredFamilyCode(trimmed);
      window.localStorage.setItem(ROLE_STORAGE_KEY, nextRole);
      setCode(trimmed);
      setRole(nextRole);

      if (tree !== undefined) {
        setActiveTreeState(tree);
        if (tree) {
          window.localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(tree));
        } else {
          window.localStorage.removeItem(TREE_STORAGE_KEY);
        }
      }
    },
    []
  );

  const setActiveTree = useCallback((tree: Tree | null) => {
    setActiveTreeState(tree);
    if (typeof window !== "undefined") {
      if (tree) {
        window.localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(tree));
      } else {
        window.localStorage.removeItem(TREE_STORAGE_KEY);
      }
    }
  }, []);

  const clearSession = useCallback(() => {
    setStoredFamilyCode(null);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(ROLE_STORAGE_KEY);
      window.localStorage.removeItem(TREE_STORAGE_KEY);
    }
    setCode(null);
    setRole(null);
    setActiveTreeState(null);
  }, []);

  return (
    <FamilyCodeContext.Provider
      value={{
        code,
        role,
        isAdmin: role === "admin",
        activeTree,
        setSession,
        setActiveTree,
        clearSession,
      }}
    >
      {children}
    </FamilyCodeContext.Provider>
  );
}

export function useFamilyCode(): FamilyCodeContextValue {
  const ctx = useContext(FamilyCodeContext);
  if (!ctx) {
    throw new Error("useFamilyCode must be used within a FamilyCodeProvider");
  }
  return ctx;
}