import { sql } from '@vercel/postgres';
import type { LatestInvoice, Revenue } from '@/app/lib/definitions';

export interface DashboardCardData {
  totalPaidInvoices: number;
  totalPendingInvoices: number;
  numberOfInvoices: number;
  numberOfActiveCustomers: number;
}

export async function fetchCardData(): Promise<DashboardCardData> {
  try {
    const [invoiceStatusResult, activeCustomersResult] = await Promise.all([
      sql<{
        paid: string | null;
        pending: string | null;
        total_count: string;
      }>`
        SELECT
          SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid,
          SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS pending,
          COUNT(*) AS total_count
        FROM invoices
      `,
      sql<{ count: string }>`
        SELECT COUNT(DISTINCT customer_id) AS count
        FROM invoices
        WHERE status = 'paid'
      `,
    ]);

    const statusRow = invoiceStatusResult.rows[0];
    const activeCustomersRow = activeCustomersResult.rows[0];

    return {
      totalPaidInvoices: Number(statusRow?.paid ?? 0),
      totalPendingInvoices: Number(statusRow?.pending ?? 0),
      numberOfInvoices: Number(statusRow?.total_count ?? 0),
      numberOfActiveCustomers: Number(activeCustomersRow?.count ?? 0),
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch dashboard card data.');
  }
}

export async function fetchRevenue(): Promise<Revenue[]> {
  try {
    const data = await sql<Revenue>`
      SELECT month, revenue
      FROM revenue
      ORDER BY
        CASE month
          WHEN 'Jan' THEN 1
          WHEN 'Feb' THEN 2
          WHEN 'Mar' THEN 3
          WHEN 'Apr' THEN 4
          WHEN 'May' THEN 5
          WHEN 'Jun' THEN 6
          WHEN 'Jul' THEN 7
          WHEN 'Aug' THEN 8
          WHEN 'Sep' THEN 9
          WHEN 'Oct' THEN 10
          WHEN 'Nov' THEN 11
          WHEN 'Dec' THEN 12
          ELSE 13
        END ASC
      LIMIT 12
    `;

    return data.rows.map((row) => ({
      month: row.month,
      revenue: Number(row.revenue),
    }));
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}

export async function fetchLatestInvoices(): Promise<LatestInvoice[]> {
  try {
    const data = await sql<{
      id: string;
      customer_name: string;
      customer_email: string;
      customer_image_url: string | null;
      product_name: string | null;
      amount: number;
      status: 'pending' | 'paid';
      date: string | Date;
    }>`
      SELECT
        invoices.id,
        customers.name AS customer_name,
        customers.email AS customer_email,
        customers.image_url AS customer_image_url,
        products.name AS product_name,
        invoices.amount,
        invoices.status,
        invoices.date
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      LEFT JOIN products ON invoices.product_id = products.id
      ORDER BY invoices.date DESC, invoices.id DESC
      LIMIT 5
    `;

    return data.rows.map((row) => ({
      ...row,
      amount: Number(row.amount),
      date:
        row.date instanceof Date
          ? row.date.toISOString().split('T')[0]
          : String(row.date),
    }));
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch latest invoices.');
  }
}
