import {
  BanknotesIcon,
  ClockIcon,
  InboxIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { fetchCardData } from '@/app/lib/data/dashboard';
import type { Locale } from '@/app/lib/definitions';
import { formatCurrency } from '@/app/lib/utils/format';

const iconMap = {
  collected: {
    icon: BanknotesIcon,
    bg: 'bg-[#E3F1E8]',
    text: 'text-[#1E4D35]',
  },
  pending: {
    icon: ClockIcon,
    bg: 'bg-[#FEF3C7]',
    text: 'text-[#78350F]',
  },
  invoices: {
    icon: InboxIcon,
    bg: 'bg-[#FDECE2]',
    text: 'text-[#C25E28]',
  },
  customers: {
    icon: UserGroupIcon,
    bg: 'bg-[#F3EDE4]',
    text: 'text-[#2B201A]',
  },
};

interface CardWrapperProps {
  locale: Locale;
  labels: {
    collected: string;
    pending: string;
    totalInvoices: string;
    totalCustomers: string;
  };
}

export default async function CardWrapper({
  locale,
  labels,
}: CardWrapperProps) {
  const {
    totalPaidInvoices,
    totalPendingInvoices,
    numberOfInvoices,
    numberOfActiveCustomers,
  } = await fetchCardData();

  return (
    <>
      <KpiCard
        title={labels.collected}
        value={formatCurrency(totalPaidInvoices, locale)}
        type="collected"
      />
      <KpiCard
        title={labels.pending}
        value={formatCurrency(totalPendingInvoices, locale)}
        type="pending"
      />
      <KpiCard
        title={labels.totalInvoices}
        value={numberOfInvoices}
        type="invoices"
      />
      <KpiCard
        title={labels.totalCustomers}
        value={numberOfActiveCustomers}
        type="customers"
      />
    </>
  );
}

interface KpiCardProps {
  title: string;
  value: string | number;
  type: keyof typeof iconMap;
}

export function KpiCard({ title, value, type }: KpiCardProps) {
  const { icon: Icon, bg, text } = iconMap[type];

  return (
    <div className="rounded-2xl border border-[#E7DFD5] bg-white p-5 transition-colors duration-150 hover:border-[#D6C8BD]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs font-semibold tracking-wide text-[#6B5B50] uppercase">
          {title}
        </h3>
        <span
          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${bg} ${text}`}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-4 truncate font-[family-name:var(--font-display)] text-2xl font-bold text-[#1C1410] tabular-nums">
        {value}
      </p>
    </div>
  );
}
