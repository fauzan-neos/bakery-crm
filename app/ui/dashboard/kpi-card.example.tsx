/**
 * TEMPLATE DASHBOARD UI — Contoh KPI Card di app/ui/dashboard/
 * Terima semua teks via props agar mudah diterjemahkan (ID/EN).
 */

interface KpiCardExampleProps {
  title: string;
  value: string | number;
  subtitle?: string;
}

export default function KpiCardExample({
  title,
  value,
  subtitle,
}: KpiCardExampleProps) {
  return (
    <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
      <div className="px-4 py-3">
        <h3 className="text-sm font-medium text-gray-700">{title}</h3>
      </div>
      <div className="rounded-xl bg-white px-4 py-6 text-center">
        <p className="truncate text-2xl font-semibold text-gray-900">{value}</p>
        {subtitle && <p className="mt-1 text-xs text-gray-500">{subtitle}</p>}
      </div>
    </div>
  );
}
