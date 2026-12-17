/**
 * TEMPLATE FORM CRM — Contoh Client Form dengan useActionState & field error di app/ui/customers/
 */

'use client';

import { useActionState } from 'react';
import type { ActionState } from '@/app/lib/actions/module-action.example';

interface CustomerFormExampleProps {
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  submitLabel: string;
  defaultValues?: {
    name?: string;
    email?: string;
    segment?: 'retail' | 'reseller' | 'b2b';
  };
}

export default function CustomerFormExample({
  action,
  submitLabel,
  defaultValues,
}: CustomerFormExampleProps) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-4 rounded-xl bg-gray-50 p-6">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          defaultValue={defaultValues?.name}
          className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
        />
        {state.errors?.name?.map((err) => (
          <p key={err} className="mt-1 text-xs text-red-600">
            {err}
          </p>
        ))}
      </div>

      <div>
        <label htmlFor="segment" className="mb-1 block text-sm font-medium">
          Segment
        </label>
        <select
          id="segment"
          name="segment"
          defaultValue={defaultValues?.segment ?? 'retail'}
          className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
        >
          <option value="retail">Retail</option>
          <option value="reseller">Reseller</option>
          <option value="b2b">B2B / Cafe</option>
        </select>
      </div>

      {state.message && (
        <p className="text-sm text-red-600" role="alert">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-amber-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {isPending ? '...' : submitLabel}
      </button>
    </form>
  );
}
