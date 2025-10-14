"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

type Props = {
  reportPdfUrl?: string
  revisedContract?: string
  reportFilename?: string
  contractFilename?: string
}

function tryDecode(value?: string): string | undefined {
  if (!value) return undefined
  try {
    // Attempt URI decode first
    const uriDecoded = decodeURIComponent(value)
    return uriDecoded
  } catch {
    // If not URI encoded, try base64
    try {
      // Handle potential "base64:" prefix
      const base = value.startsWith("base64:") ? value.slice("base64:".length) : value
      // atob can fail for unicode; keep as fallback for simple ascii
      const decoded = typeof atob === "function" ? atob(base) : base
      return decoded
    } catch {
      return value
    }
  }
}

async function downloadFromUrl(url: string, filename: string) {
  const res = await fetch(url)
  const blob = await res.blob()
  const objectUrl = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = objectUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(objectUrl)
}

function downloadBlob(blob: Blob, filename: string) {
  const objectUrl = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = objectUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(objectUrl)
}

export default function HistoryViewer({
  reportPdfUrl,
  revisedContract,
  reportFilename = "audit-report.pdf",
  contractFilename = "audited-contract.move",
}: Props) {
  const decodedContract = React.useMemo(() => tryDecode(revisedContract), [revisedContract])

  const handleDownloadReport = React.useCallback(async () => {
    try {
      if (reportPdfUrl) {
        await downloadFromUrl(reportPdfUrl, reportFilename)
        return
      }
      // Fallback: if there’s no URL, provide a minimal placeholder PDF-like blob from text
      const placeholder = new Blob(["Audit report is not available as a PDF URL. This is a placeholder export."], {
        type: "application/pdf",
      })
      downloadBlob(placeholder, reportFilename)
    } catch (e) {
      console.log("[v0] Report download failed:", (e as Error)?.message)
    }
  }, [reportPdfUrl, reportFilename])

  const handleDownloadContract = React.useCallback(() => {
    try {
      const content = decodedContract ?? "// No audited Move contract provided."
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
      downloadBlob(blob, contractFilename)
    } catch (e) {
      console.log("[v0] Contract download failed:", (e as Error)?.message)
    }
  }, [decodedContract, contractFilename])

  return (
    <div className="h-screen w-full flex flex-col md:flex-row gap-4 p-4 bg-background text-foreground">
      {/* Left: Audit Report PDF */}
      <section className="flex-1 flex flex-col border border-border rounded-lg">
        <header className="flex items-center justify-between p-3 border-b border-border">
          <h2 className="text-pretty font-semibold">Audit Report (PDF)</h2>
          <Button size="sm" onClick={handleDownloadReport}>
            Download PDF
          </Button>
        </header>
        <div className="flex-1 overflow-hidden">
          {reportPdfUrl ? (
            // Prefer <object> for better native PDF rendering
            <object
              data={reportPdfUrl}
              type="application/pdf"
              className="w-full h-full"
              aria-label="Audit report PDF viewer"
            >
              <iframe src={reportPdfUrl} title="Audit report PDF" className="w-full h-full" />
            </object>
          ) : (
            <div className="h-full w-full flex items-center justify-center text-muted-foreground p-6">
              No PDF provided. Pass ?reportUrl=https%3A%2F%2Fexample.com%2Faudit.pdf
            </div>
          )}
        </div>
      </section>

      {/* Right: Audited Move Contract */}
      <section className="flex-1 flex flex-col border border-border rounded-lg">
        <header className="flex items-center justify-between p-3 border-b border-border">
          <h2 className="text-pretty font-semibold">Audited Move Contract</h2>
          <Button size="sm" onClick={handleDownloadContract}>
            Download .move
          </Button>
        </header>
        <div className="flex-1 overflow-auto p-4">
          {decodedContract ? (
            <pre className="whitespace-pre-wrap break-words font-mono text-sm leading-6">{decodedContract}</pre>
          ) : (
            <div className="h-full w-full flex items-center justify-center text-muted-foreground">
              No contract provided. Pass ?contract={"{URI-encoded Move source}"}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
