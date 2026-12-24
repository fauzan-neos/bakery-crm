import { fetchOrdersBySegment } from '@/app/lib/data/dashboard';
import type { CustomerSegment } from '@/app/lib/definitions';

interface RevenueChartProps {
  labels: {
    title: string;
    subtitle: string;
    ordersUnit: string;
    retail: string;
    b2b: string;
    reseller: string;
  };
}

const SEGMENT_COLORS: Record<CustomerSegment, { stroke: string; dot: string }> =
  {
    retail: { stroke: '#C25E28', dot: 'bg-[#C25E28]' },
    b2b: { stroke: '#1C1410', dot: 'bg-[#1C1410]' },
    reseller: { stroke: '#2F6F4E', dot: 'bg-[#2F6F4E]' },
  };

export default async function RevenueChart({ labels }: RevenueChartProps) {
  const segments = await fetchOrdersBySegment();
  const totalOrders = segments.reduce((sum, item) => sum + item.count, 0);

  const radius = 46;
  const circumference = 2 * Math.PI * radius;

  const labelMap: Record<CustomerSegment, string> = {
    retail: labels.retail,
    b2b: labels.b2b,
    reseller: labels.reseller,
  };

  let cumulativeOffset = 0;
  const slices = segments.map((item) => {
    const ratio = totalOrders > 0 ? item.count / totalOrders : 0;
    const dashLength = ratio * circumference;
    const slice = {
      ...item,
      label: labelMap[item.segment],
      percent: Math.round(ratio * 100),
      dashLength,
      dashOffset: -cumulativeOffset,
      color: SEGMENT_COLORS[item.segment],
    };
    cumulativeOffset += dashLength;
    return slice;
  });

  return (
    <article className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-5">
      <header className="flex flex-col gap-1">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#1C1410]">
          {labels.title}
        </h2>
        <p className="text-xs text-[#6B5B50]">
          {totalOrders} {labels.subtitle}
        </p>
      </header>

      <div className="flex flex-col items-center justify-center gap-8 py-2 sm:flex-row">
        {/* SVG Donut Ring */}
        <div className="relative h-40 w-40 shrink-0">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label={labels.title}
          >
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#F3EDE4"
              strokeWidth="16"
            />
            {totalOrders > 0 &&
              slices.map((slice) => (
                <circle
                  key={slice.segment}
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke={slice.color.stroke}
                  strokeWidth="16"
                  strokeDasharray={`${slice.dashLength.toFixed(2)} ${circumference.toFixed(2)}`}
                  strokeDashoffset={slice.dashOffset.toFixed(2)}
                />
              ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#1C1410] tabular-nums">
              {totalOrders}
            </span>
            <span className="text-xs text-[#6B5B50]">{labels.ordersUnit}</span>
          </div>
        </div>

        {/* Legend */}
        <ul className="flex w-full flex-col gap-3 sm:w-auto">
          {slices.map((slice) => (
            <li
              key={slice.segment}
              className="flex items-center justify-between gap-6"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-3 w-3 shrink-0 rounded-full ${slice.color.dot}`}
                />
                <span className="text-sm text-[#1C1410]">{slice.label}</span>
              </div>
              <span className="text-xs font-semibold text-[#1C1410] tabular-nums">
                {slice.percent}% ({slice.count})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
