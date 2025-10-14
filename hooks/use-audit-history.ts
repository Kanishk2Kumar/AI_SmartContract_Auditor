"use client"

import { useEffect, useState, useCallback } from "react"

export type AuditItem = {
  id: string
  title: string
  filename: string
  contract: string
  auditReport: string
  revisedContract: string
  createdAt: number
}

const KEY = "audit_history_v1"

function load(): AuditItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as AuditItem[]) : []
  } catch {
    return []
  }
}

function save(items: AuditItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {}
}

export function useAuditHistory() {
  const [items, setItems] = useState<AuditItem[]>([])

  useEffect(() => {
    setItems(load())
  }, [])

  const addItem = useCallback((partial: Omit<AuditItem, "id" | "createdAt">) => {
    setItems((prev) => {
      const next: AuditItem[] = [{ id: crypto.randomUUID(), createdAt: Date.now(), ...partial }, ...prev].slice(0, 100)
      save(next)
      return next
    })
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== id)
      save(next)
      return next
    })
  }, [])

  const clearAll = useCallback(() => {
    setItems(() => {
      save([])
      return []
    })
  }, [])

  return { items, addItem, removeItem, clearAll }
}
