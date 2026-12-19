import { apiRequest } from "./api";
import { FamilyRole, Tree } from "../types/tree.type";
export interface VerifyCodeResponse {
  tree: Tree;
  role: FamilyRole;
}

export const treeService = {
  createTree(name: string): Promise<Tree | { tree: Tree }> {
    return apiRequest("/tree/create", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
  },

  verifyCode(code: string): Promise<VerifyCodeResponse> {
    return apiRequest("/tree/join", {
      method: "POST",
      body: JSON.stringify({ code }),
      headers: {
        "x-family-code": code,
      },
    });
  },

  getMyTree(): Promise<Tree | { tree: Tree }> {
    return apiRequest("/tree/my", {
      method: "GET",
    });
  },
};