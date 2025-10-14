export interface AuditResult {
  report: string;
  auditedCode: string;
}

// FIX: Define and export the AuditHistoryItem interface.
export interface AuditHistoryItem {
  id: string;
  fileName: string;
  timestamp: number;
  intent: string;
  originalCode: string;
  result: AuditResult;
}
