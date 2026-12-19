import { FamilyRole } from "./tree.type";

export interface AuditLog {
  _id: string;
  treeId: string;
  action: string;
  description?: string;
  suggestionId?: string;
  performedByRole?: FamilyRole;
  isReverted?: boolean;
  createdAt: string;
}