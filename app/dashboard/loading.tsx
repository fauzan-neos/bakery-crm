import {
  CardSkeleton,
  ChartSkeleton,
  TableSkeleton,
} from '@/app/ui/shared/skeletons';

export default function DashboardLoading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="animate-pulse space-y-2">
        <div className="h-7 w-64 rounded bg-[#E7DFD5]" />
        <div className="h-4 w-80 rounded bg-[#F3EDE4]" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ChartSkeleton />
        </div>
        <div className="lg:col-span-3">
          <CardSkeleton />
        </div>
        <div className="lg:col-span-3">
          <CardSkeleton />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ChartSkeleton />
        </div>
        <div className="lg:col-span-7">
          <TableSkeleton rows={5} />
        </div>
      </div>
    </div>
  );
}
