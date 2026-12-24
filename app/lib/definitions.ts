export type Locale = 'id' | 'en';

export type UserRole = 'admin' | 'staff';

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  image_url: string | null;
};

export type RegionLevel = 'province' | 'city';

export type Region = {
  code: string;
  name: string;
  level: RegionLevel;
  parent_code: string | null;
};

export type CustomerGender = 'M' | 'F';

export type CustomerSegment = 'retail' | 'reseller' | 'b2b';

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  gender: CustomerGender | null;
  birthdate: string | null;
  address: string | null;
  province: string | null;
  city: string | null;
  segment: CustomerSegment;
  notes: string | null;
  image_url: string | null;
  created_at: string;
  province_name?: string | null;
  city_name?: string | null;
  is_customer?: boolean;
  total_invoices?: number;
  total_paid?: number;
  total_pending?: number;
};

export type CustomerForm = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  gender: CustomerGender | null;
  birthdate: string | null;
  address: string | null;
  province: string | null;
  city: string | null;
  segment: CustomerSegment;
  notes: string | null;
  image_url: string | null;
};

export type CustomerOption = {
  id: string;
  name: string;
  email: string;
};

export type ProductCategory = 'bread' | 'cake' | 'pastry' | 'custom';

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  is_available: boolean;
  image_url: string | null;
  description: string | null;
};

export type ProductForm = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  is_available: boolean;
  image_url: string | null;
  description: string | null;
};

export type ProductOption = {
  id: string;
  name: string;
  price: number;
};

export type InvoiceStatus = 'pending' | 'paid';

export type Invoice = {
  id: string;
  customer_id: string;
  product_id: string | null;
  amount: number;
  status: InvoiceStatus;
  date: string;
  notes: string | null;
  proof_image_url: string | null;
};

export type InvoicesTable = {
  id: string;
  customer_id: string;
  product_id: string | null;
  customer_name: string;
  customer_email: string;
  customer_image_url: string | null;
  product_name: string | null;
  amount: number;
  status: InvoiceStatus;
  date: string;
  notes: string | null;
  proof_image_url: string | null;
};

export type InvoiceForm = {
  id: string;
  customer_id: string;
  product_id: string | null;
  amount: number;
  status: InvoiceStatus;
  date: string;
  notes: string | null;
  proof_image_url: string | null;
};

export type LatestInvoice = {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_image_url: string | null;
  product_name: string | null;
  amount: number;
  status: InvoiceStatus;
  date: string;
};

export type Revenue = {
  month: string;
  revenue: number;
};

export type ActionState = {
  errors?: Record<string, string[]>;
  message?: string | null;
};
