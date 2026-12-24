import Link from 'next/link';
import {
  ArrowRightIcon,
  ArrowTrendingUpIcon,
  ClockIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
import { fetchCardData, fetchRevenue } from '@/app/lib/data/dashboard';
import type { Locale, Revenue } from '@/app/lib/definitions';
import { formatCurrency } from '@/app/lib/utils/format';

interface CardWrapperProps {
  locale: Locale;
  labels: {
    collected: string;
    vsLastMonth: string;
    pending: string;
    awaitingTransfer: string;
    reviewPending: string;
    totalCustomers: string;
    b2bResellerAccounts: string;
    openDirectory: string;
    emptyRevenue: string;
  };
}

function buildSparklinePaths(revenue: Revenue[]) {
  const width = 480;
  const height = 96;
  const padTop = 10;
  const padBottom = 14;
  const usableHeight = height - padTop - padBottom;

  const values = revenue.map((r) => r.revenue);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = Math.max(maxVal - minVal, 1);

  const points = revenue.map((item, idx) => {
    const x =
      revenue.length === 1 ? width / 2 : (idx / (revenue.length - 1)) * width;
    const normalized = (item.revenue - minVal) / range;
    const y = padTop + (1 - normalized) * usableHeight;
    return { x, y, month: item.month };
  });

  if (points.length === 1) {
    const p = points[0];
    return {
      linePath: `M 0 ${p.y} L ${width} ${p.y}`,
      areaPath: `M 0 ${p.y} L ${width} ${p.y} L ${width} ${height} L 0 ${height} Z`,
      lastPoint: { x: width, y: p.y },
    };
  }

  let linePath = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = ((curr.x + next.x) / 2).toFixed(1);
    linePath += ` C ${midX} ${curr.y.toFixed(1)}, ${midX} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }

  const lastPoint = points[points.length - 1];
  const areaPath = `${linePath} L ${lastPoint.x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;

  return { linePath, areaPath, lastPoint };
}

export default async function CardWrapper({
  locale,
  labels,
}: CardWrapperProps) {
  const [cardData, revenue] = await Promise.all([
    fetchCardData(),
    fetchRevenue(),
  ]);

  const lastMonth = revenue.at(-1);
  const prevMonth = revenue.at(-2);
  const growthPct =
    lastMonth && prevMonth && prevMonth.revenue > 0
      ? ((lastMonth.revenue - prevMonth.revenue) / prevMonth.revenue) * 100
      : null;

  const sparkline = revenue.length > 0 ? buildSparklinePaths(revenue) : null;

  return (
    <>
      {/* Wide Hero Revenue Card with Smooth 12-Month Area Sparkline */}
      <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[#6B5B50]">
              {labels.collected}
            </span>
            <p className="font-[family-name:var(--font-display)] text-[28px] leading-tight font-bold tracking-tight text-[#1C1410] tabular-nums sm:text-[36px]">
              {formatCurrency(cardData.totalPaidInvoices, locale)}
            </p>
            {growthPct !== null && (
              <div className="mt-0.5 flex items-center gap-2">
                <span
                  className={
                    growthPct >= 0
                      ? 'inline-flex items-center rounded-full bg-[#E3F1E8] px-2.5 py-0.5 text-xs font-semibold text-[#1E4D35] tabular-nums'
                      : 'inline-flex items-center rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-semibold text-[#7F1D1D] tabular-nums'
                  }
                >
                  {growthPct >= 0 ? '+' : ''}
                  {growthPct.toFixed(1)}%
                </span>
                <span className="text-xs text-[#6B5B50]">
                  {labels.vsLastMonth}
                </span>
              </div>
            )}
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDECE2] text-[#7C330D]">
            <ArrowTrendingUpIcon className="h-5 w-5" />
          </span>
        </div>

        {/* 12-Month Smooth Area Sparkline */}
        <div className="w-full pt-1">
          {sparkline ? (
            <>
              <svg
                viewBox="0 0 480 96"
                className="h-24 w-full overflow-visible"
                role="img"
                aria-label="12-month revenue trend sparkline"
              >
                <defs>
                  <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C25E28" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#C25E28" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path d={sparkline.areaPath} fill="url(#revAreaGrad)" />
                <path
                  d={sparkline.linePath}
                  fill="none"
                  stroke="#C25E28"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle
                  cx={sparkline.lastPoint.x}
                  cy={sparkline.lastPoint.y}
                  r="4"
                  fill="#C25E28"
                />
              </svg>
              <div className="mt-1 flex items-center justify-between text-[10px] font-medium text-[#8C7B70]">
                {revenue.map((item) => (
                  <span key={item.month}>{item.month}</span>
                ))}
              </div>
            </>
          ) : (
            <p className="py-8 text-center text-xs text-[#6B5B50]">
              {labels.emptyRevenue}
            </p>
          )}
        </div>
      </article>

      {/* Compact Tile 1: Pending Orders */}
      <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-3">
        <header className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#6B5B50]">
            {labels.pending}
          </span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#78350F]">
            <ClockIcon className="h-5 w-5" />
          </span>
        </header>

        <div className="flex flex-col gap-1">
          <p className="font-[family-name:var(--font-display)] text-[28px] leading-tight font-bold text-[#1C1410] tabular-nums sm:text-[36px]">
            {cardData.numberOfPendingInvoices}
          </p>
          <p className="text-sm text-[#6B5B50] tabular-nums">
            {formatCurrency(cardData.totalPendingInvoices, locale)}{' '}
            {labels.awaitingTransfer}
          </p>
        </div>

        <Link
          href="/dashboard/invoices?status=pending"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C330D] hover:underline"
        >
          <span>{labels.reviewPending}</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </article>

      {/* Compact Tile 2: Active Customers */}
      <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-3">
        <header className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#6B5B50]">
            {labels.totalCustomers}
          </span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E3F1E8] text-[#1E4D35]">
            <UsersIcon className="h-5 w-5" />
          </span>
        </header>

        <div className="flex flex-col gap-1">
          <p className="font-[family-name:var(--font-display)] text-[28px] leading-tight font-bold text-[#1C1410] tabular-nums sm:text-[36px]">
            {cardData.numberOfActiveCustomers}
          </p>
          <p className="text-sm text-[#6B5B50]">
            {cardData.numberOfB2bResellerCustomers} {labels.b2bResellerAccounts}
          </p>
        </div>

        <Link
          href="/dashboard/customers"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C330D] hover:underline"
        >
          <span>{labels.openDirectory}</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </article>
    </>
  );
}
