export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center bg-[#09090B] px-4 py-24 text-white"
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="h-10 w-10 animate-spin rounded-full border-2 border-white/[0.12] border-t-purple-600 motion-reduce:animate-none"
          aria-hidden="true"
        />
        <span className="font-sans text-xs font-medium tracking-wide text-zinc-400">
          Loading Frame Cipher…
        </span>
      </div>
    </div>
  )
}
