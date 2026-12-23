interface FieldErrorProps {
  id?: string;
  errors?: string[];
}

export default function FieldError({ id, errors }: FieldErrorProps) {
  if (!errors?.length) return null;

  return (
    <div id={id} aria-live="polite" aria-atomic="true" className="mt-1 space-y-0.5">
      {errors.map((error) => (
        <p key={error} className="text-xs font-medium text-[#DC2626]">
          {error}
        </p>
      ))}
    </div>
  );
}
