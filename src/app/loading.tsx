export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F8]">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 h-12 w-12 animate-spin rounded-full border-4 border-[#E9E2F2] border-t-[#8875B2]" />
        </div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8875B2]">
          LOADING...
        </p>
      </div>
    </div>
  )
}
