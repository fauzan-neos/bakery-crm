/**
 * TEMPLATE PRODUCT CARD — Contoh tampilan katalog produk bakery di app/ui/products/
 */

import Image from 'next/image';

interface ProductCardExampleProps {
  name: string;
  category: string;
  formattedPrice: string;
  imageUrl?: string | null;
  availableLabel: string;
}

export default function ProductCardExample({
  name,
  category,
  formattedPrice,
  imageUrl,
  availableLabel,
}: ProductCardExampleProps) {
  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <div className="relative h-44 w-full bg-gray-100">
        <Image
          src={imageUrl || '/placeholders/image-placeholder.svg'}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      <div className="space-y-1 p-4">
        <span className="text-xs uppercase tracking-wide text-amber-700">
          {category}
        </span>
        <h3 className="truncate font-semibold text-gray-900">{name}</h3>
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm font-medium text-gray-800">{formattedPrice}</p>
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
            {availableLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
