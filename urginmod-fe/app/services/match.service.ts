import { AuditLog } from "../types/audit-log.type";
import { apiRequest } from "./api";

async function safeGet<T>(url: string, fallback: T): Promise<T> {
  try {
    return await apiRequest<T>(url);
  } catch {
    return fallback;
  }
}

export const matchService = {
  approveMatch(suggestionId: string): Promise<unknown> {
    return apiRequest(`/match/${suggestionId}/approve`, {
      method: "POST",
    });
  },

  rejectMatch(suggestionId: string): Promise<unknown> {
    return apiRequest(`/match/${suggestionId}/reject`, {
      method: "POST",
    });
  },

  getAuditLogs(treeId?: string): Promise<AuditLog[] | { logs?: AuditLog[] }> {
    const query = treeId ? `?treeId=${encodeURIComponent(treeId)}` : "";
    return safeGet<AuditLog[] | { logs?: AuditLog[] }>(
      `/match/logs${query}`,
      []
    );
  },

  revertLog(logId: string): Promise<unknown> {
    return apiRequest(`/match/revert/${logId}`, {
      method: "POST",
    });
  },
};