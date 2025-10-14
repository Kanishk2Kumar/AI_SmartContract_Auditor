import { AuditHistoryItem } from '../types';

const HISTORY_KEY = 'gemini-auditor-history';

export const getHistory = (): AuditHistoryItem[] => {
  try {
    const item = window.localStorage.getItem(HISTORY_KEY);
    return item ? JSON.parse(item) : [];
  } catch (error) {
    console.error('Error reading history from localStorage', error);
    return [];
  }
};

export const saveHistory = (history: AuditHistoryItem[]) => {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Error saving history to localStorage', error);
  }
};
