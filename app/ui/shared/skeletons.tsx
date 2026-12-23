export function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#E7DFD5] bg-white p-5">
      <div className="h-3 w-24 rounded bg-[#E7DFD5]" />
      <div className="mt-4 h-7 w-32 rounded bg-[#F3EDE4]" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#E7DFD5] bg-white p-6">
      <div className="h-5 w-40 rounded bg-[#E7DFD5]" />
      <div className="mt-6 h-56 w-full rounded-xl bg-[#F3EDE4]" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-[#E7DFD5] bg-white">
      <div className="border-b border-[#E7DFD5] bg-[#FAF6F0] px-4 py-3">
        <div className="h-4 w-48 rounded bg-[#E7DFD5]" />
      </div>
      <div className="divide-y divide-[#E7DFD5]">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3.5">
            <div className="h-8 w-8 rounded-full bg-[#F3EDE4]" />
            <div className="h-4 flex-1 rounded bg-[#F3EDE4]" />
            <div className="h-4 w-24 rounded bg-[#E7DFD5]" />
          </div>
        ))}
      </div>
    </div>
  );
}
