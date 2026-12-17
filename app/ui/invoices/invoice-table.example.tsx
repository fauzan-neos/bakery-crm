/**
 * TEMPLATE TABLE — Contoh tabel responsif (mobile card + desktop table) di app/ui/invoices/
 */

interface InvoiceRowExample {
  id: string;
  customerName: string;
  formattedAmount: string;
  formattedDate: string;
  status: 'pending' | 'paid';
}

export default function InvoiceTableExample({
  rows,
}: {
  rows: InvoiceRowExample[];
}) {
  return (
    <div className="mt-6 rounded-lg bg-gray-50 p-2">
      <div className="space-y-2 md:hidden">
        {rows.map((row) => (
          <div key={row.id} className="rounded-md bg-white p-4 shadow-xs">
            <div className="flex justify-between">
              <p className="font-medium">{row.customerName}</p>
              <span className="text-xs uppercase">{row.status}</span>
            </div>
            <p className="mt-2 text-lg font-semibold">{row.formattedAmount}</p>
            <p className="text-xs text-gray-500">{row.formattedDate}</p>
          </div>
        ))}
      </div>

      <table className="hidden min-w-full text-sm text-gray-900 md:table">
        <thead className="text-left font-medium text-gray-600">
          <tr>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y bg-white">
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="px-4 py-3 font-medium">{row.customerName}</td>
              <td className="px-4 py-3">{row.formattedAmount}</td>
              <td className="px-4 py-3">{row.formattedDate}</td>
              <td className="px-4 py-3 uppercase">{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
