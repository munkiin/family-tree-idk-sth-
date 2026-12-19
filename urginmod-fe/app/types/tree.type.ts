export type FamilyRole = "admin" | "member";

export interface Tree {
  _id: string;
  name: string;
  adminCode?: string;
  memberCode?: string;
  createdAt?: string;
  updatedAt?: string;
}