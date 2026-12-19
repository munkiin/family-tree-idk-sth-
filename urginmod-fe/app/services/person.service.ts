import { AddRelativesPayload, Person } from "../types/person.type";
import { MatchSuggestion } from "../types/suggestion.type";
import { apiRequest } from "./api";

export const personService = {
  getPeople(treeId?: string): Promise<Person[] | { people?: Person[] }> {
    const query = treeId ? `?treeId=${encodeURIComponent(treeId)}` : "";
    return apiRequest(`/person/all${query}`);
  },

  createSelf(payload: unknown): Promise<unknown> {
    return apiRequest("/person/self", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  addRelative(payload: unknown): Promise<unknown> {
    return apiRequest("/person/relative", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  addRelatives(payload: AddRelativesPayload): Promise<unknown> {
    return apiRequest("/person/relative", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  getMatchSuggestions(
    treeId?: string
  ): Promise<MatchSuggestion[] | { suggestions?: MatchSuggestion[] }> {
    const query = treeId ? `?treeId=${encodeURIComponent(treeId)}` : "";
    return apiRequest(`/person/matches${query}`);
  },
};