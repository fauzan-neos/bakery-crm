import { fetchRevenue } from '@/app/lib/data/dashboard';
import type { Locale } from '@/app/lib/definitions';
import { formatCurrency } from '@/app/lib/utils/format';

interface RevenueChartProps {
  locale: Locale;
  labels: {
    title: string;
    subtitle: string;
    empty: string;
  };
}

export default async function RevenueChart({
  locale,
  labels,
}: RevenueChartProps) {
  const revenue = await fetchRevenue();

  if (revenue.length === 0) {
    return (
      <section className="rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-4">
        <h2 className="text-lg font-semibold text-[#1C1410]">{labels.title}</h2>
        <p className="mt-1 text-xs text-[#6B5B50]">{labels.subtitle}</p>
        <p className="mt-12 text-center text-sm text-[#6B5B50]">
          {labels.empty}
        </p>
      </section>
    );
  }

  const maxRevenue = Math.max(...revenue.map((item) => item.revenue), 1);
  const topTick = Math.ceil(maxRevenue / 10_000_000) * 10_000_000;
  const yAxisTicks = [
    topTick,
    Math.round(topTick * 0.75),
    Math.round(topTick * 0.5),
    Math.round(topTick * 0.25),
    0,
  ];
  const chartHeight = 220;

  return (
    <section className="rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-4">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#1C1410]">{labels.title}</h2>
        <p className="mt-0.5 text-xs text-[#6B5B50]">{labels.subtitle}</p>
      </div>

      <div className="flex gap-4">
        <div
          className="hidden flex-col justify-between pb-7 text-right text-[11px] font-medium text-[#8C7B70] tabular-nums sm:flex"
          style={{ height: `${chartHeight + 28}px` }}
        >
          {yAxisTicks.map((tick) => (
            <span key={tick}>{formatCurrency(tick, locale)}</span>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-12 items-end gap-2">
          {revenue.map((month) => {
            const barHeight = Math.max(
              Math.round((month.revenue / topTick) * chartHeight),
              6,
            );
            return (
              <div
                key={month.month}
                className="group flex flex-col items-center gap-2"
              >
                <div
                  className="flex w-full items-end justify-center"
                  style={{ height: `${chartHeight}px` }}
                >
                  <div
                    title={`${month.month}: ${formatCurrency(month.revenue, locale)}`}
                    className="w-full max-w-8 rounded-t-lg bg-[#C25E28]/85 transition-colors duration-150 group-hover:bg-[#C25E28]"
                    style={{ height: `${barHeight}px` }}
                  />
                </div>
                <span className="text-[11px] font-medium text-[#6B5B50]">
                  {month.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
