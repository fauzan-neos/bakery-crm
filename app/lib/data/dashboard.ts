import { sql } from '@vercel/postgres';
import type {
  CustomerSegment,
  LatestInvoice,
  Revenue,
} from '@/app/lib/definitions';

export interface DashboardCardData {
  totalPaidInvoices: number;
  totalPendingInvoices: number;
  numberOfPendingInvoices: number;
  numberOfInvoices: number;
  numberOfActiveCustomers: number;
  numberOfB2bResellerCustomers: number;
}

export interface SegmentOrderStat {
  segment: CustomerSegment;
  count: number;
}

export interface LatestOrderItem extends LatestInvoice {
  product_image_url: string | null;
  notes: string | null;
}

export async function fetchCardData(): Promise<DashboardCardData> {
  try {
    const [invoiceStatusResult, activeCustomersResult, b2bResellerResult] =
      await Promise.all([
        sql<{
          paid: string | null;
          pending: string | null;
          pending_count: string;
          total_count: string;
        }>`
          SELECT
            SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid,
            SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS pending,
            COUNT(*) FILTER (WHERE status = 'pending') AS pending_count,
            COUNT(*) AS total_count
          FROM invoices
        `,
        sql<{ count: string }>`
          SELECT COUNT(DISTINCT customer_id) AS count
          FROM invoices
          WHERE status = 'paid'
        `,
        sql<{ count: string }>`
          SELECT COUNT(*) AS count
          FROM customers
          WHERE segment IN ('b2b', 'reseller')
        `,
      ]);

    const statusRow = invoiceStatusResult.rows[0];
    const activeCustomersRow = activeCustomersResult.rows[0];
    const b2bResellerRow = b2bResellerResult.rows[0];

    return {
      totalPaidInvoices: Number(statusRow?.paid ?? 0),
      totalPendingInvoices: Number(statusRow?.pending ?? 0),
      numberOfPendingInvoices: Number(statusRow?.pending_count ?? 0),
      numberOfInvoices: Number(statusRow?.total_count ?? 0),
      numberOfActiveCustomers: Number(activeCustomersRow?.count ?? 0),
      numberOfB2bResellerCustomers: Number(b2bResellerRow?.count ?? 0),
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

export async function fetchOrdersBySegment(): Promise<SegmentOrderStat[]> {
  try {
    const data = await sql<{ segment: CustomerSegment; count: string }>`
      SELECT
        customers.segment,
        COUNT(invoices.id) AS count
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      GROUP BY customers.segment
    `;

    const counts: Record<CustomerSegment, number> = {
      retail: 0,
      b2b: 0,
      reseller: 0,
    };

    for (const row of data.rows) {
      if (row.segment in counts) {
        counts[row.segment] = Number(row.count);
      }
    }

    return [
      { segment: 'retail', count: counts.retail },
      { segment: 'b2b', count: counts.b2b },
      { segment: 'reseller', count: counts.reseller },
    ];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch orders by segment.');
  }
}

export async function fetchLatestInvoices(): Promise<LatestOrderItem[]> {
  try {
    const data = await sql<{
      id: string;
      customer_name: string;
      customer_email: string;
      customer_image_url: string | null;
      product_name: string | null;
      product_image_url: string | null;
      amount: number;
      status: 'pending' | 'paid';
      date: string | Date;
      notes: string | null;
    }>`
      SELECT
        invoices.id,
        customers.name AS customer_name,
        customers.email AS customer_email,
        customers.image_url AS customer_image_url,
        products.name AS product_name,
        products.image_url AS product_image_url,
        invoices.amount,
        invoices.status,
        invoices.date,
        invoices.notes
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
