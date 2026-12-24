import {
  CardSkeleton,
  ChartSkeleton,
  TableSkeleton,
} from '@/app/ui/shared/skeletons';

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="animate-pulse space-y-2">
        <div className="h-7 w-52 rounded bg-[#E7DFD5]" />
        <div className="h-4 w-80 rounded bg-[#F3EDE4]" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-8">
        <div className="lg:col-span-4">
          <ChartSkeleton />
        </div>
        <div className="lg:col-span-4">
          <TableSkeleton rows={5} />
        </div>
      </div>
    </div>
  );
}
