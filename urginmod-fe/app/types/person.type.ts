export type Gender = "male" | "female" | "other";

export interface Person {
  _id: string;
  treeId: string;
  fullName: string;
  gender?: Gender;
  birthYear?: number;
  parents: string[];
  children: string[];
  spouses?: string[];
  siblings?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AddRelativesPayload {
  treeId: string;
  targetPersonId?: string;
  self: {
    fullName: string;
    gender?: Gender;
    birthYear?: number;
  };
  father?: { fullName: string; birthYear?: number };
  mother?: { fullName: string; birthYear?: number };
  paternalGrandfather?: { fullName: string; birthYear?: number };
  paternalGrandmother?: { fullName: string; birthYear?: number };
  maternalGrandfather?: { fullName: string; birthYear?: number };
  maternalGrandmother?: { fullName: string; birthYear?: number };
  siblings?: Array<{
    fullName: string;
    gender?: Gender;
    birthYear?: number;
  }>;
}