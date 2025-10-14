import HistoryViewer from "@/components/history-viewer"

export default function Page({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}) {
  // Pass through possible query params:
  // - reportUrl: URL to a PDF (can be cross-origin)
  // - contract: URI-encoded string of the revised Move contract or base64 variant
  const reportPdfUrl = typeof searchParams?.reportUrl === "string" ? searchParams?.reportUrl : undefined
  const revisedContract = typeof searchParams?.contract === "string" ? searchParams?.contract : undefined

  return (
    <main className="h-screen bg-background text-foreground">
      <HistoryViewer
        reportPdfUrl={reportPdfUrl}
        revisedContract={revisedContract}
        reportFilename={`audit-report-${params.id}.pdf`}
        contractFilename={`audited-contract-${params.id}.move`}
      />
    </main>
  )
}
