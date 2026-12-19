import { Person } from "./person.type";

export type MatchStatus = "pending" | "approved" | "rejected" | "reverted";

export interface MatchSuggestion {
  _id: string;
  treeId: string;
  sourcePersonId: string | Person;
  targetPersonId: string | Person;
  score?: number;
  reason?: string;
  status: MatchStatus;
  createdAt?: string;
}