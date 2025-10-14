"use client"

import { useState } from "react"
import Auditor from "@/components/auditor"
import { useAuditHistory, type AuditItem } from "@/hooks/use-audit-history"

export default function Page() {
  const { items } = useAuditHistory()
  const [selected, setSelected] = useState<AuditItem | null>(null)

  return (
    <div>
      <p className="text-muted-foreground mb-3">
        Upload or paste a contract, run tests, then download the audit report and a revised contract.
      </p>
      <Auditor
        initialContract={selected?.contract}
        initialFilename={selected?.filename}
        initialResult={
          selected
            ? {
                auditReport: selected.auditReport,
                revisedContract: selected.revisedContract,
              }
            : null
        }
      />
    </div>
  )
}
