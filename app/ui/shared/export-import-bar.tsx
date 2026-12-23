'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState, type ChangeEvent } from 'react';
import Button from './button';

export interface ImportErrorRow {
  row: number;
  message: string;
}

export interface ImportResult {
  inserted: number;
  failed: number;
  errors?: ImportErrorRow[];
  message?: string;
}

export interface ExportImportLabels {
  exportCsv: string;
  exportXls: string;
  exportXlsx: string;
  downloadTemplate: string;
  importButton: string;
  importing: string;
  summaryPrefix: string;
  failedPrefix: string;
  requestError: string;
}

interface ExportImportBarProps {
  exportBaseUrl: string;
  importUrl: string;
  templateUrl: string;
  labels: ExportImportLabels;
}

export default function ExportImportBar({
  exportBaseUrl,
  importUrl,
  templateUrl,
  labels,
}: ExportImportBarProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setResult(null);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch(importUrl, { method: 'POST', body: formData });
      const data = (await res.json()) as ImportResult;

      if (!res.ok) {
        setErrorMsg(data.message || labels.requestError);
      } else {
        setResult(data);
        router.refresh();
      }
    } catch {
      setErrorMsg(labels.requestError);
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={`${exportBaseUrl}?format=csv`}
          className="inline-flex h-8 items-center rounded-lg border border-[#E7DFD5] bg-white px-3 text-xs font-semibold text-[#1C1410] transition-colors duration-150 hover:bg-[#F3EDE4]"
        >
          {labels.exportCsv}
        </a>
        <a
          href={`${exportBaseUrl}?format=xls`}
          className="inline-flex h-8 items-center rounded-lg border border-[#E7DFD5] bg-white px-3 text-xs font-semibold text-[#1C1410] transition-colors duration-150 hover:bg-[#F3EDE4]"
        >
          {labels.exportXls}
        </a>
        <a
          href={`${exportBaseUrl}?format=xlsx`}
          className="inline-flex h-8 items-center rounded-lg border border-[#E7DFD5] bg-white px-3 text-xs font-semibold text-[#1C1410] transition-colors duration-150 hover:bg-[#F3EDE4]"
        >
          {labels.exportXlsx}
        </a>
        <a
          href={templateUrl}
          className="inline-flex h-8 items-center rounded-lg border border-[#E7DFD5] bg-[#FAF6F0] px-3 text-xs font-semibold text-[#6B5B50] transition-colors duration-150 hover:bg-[#F3EDE4] hover:text-[#1C1410]"
        >
          {labels.downloadTemplate}
        </a>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xls,.xlsx"
          onChange={handleFileChange}
          className="hidden"
        />
        <Button
          variant="secondary"
          size="sm"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {isUploading ? labels.importing : labels.importButton}
        </Button>
      </div>

      {errorMsg && (
        <p className="rounded-lg bg-[#FEE2E2] px-3 py-2 text-xs font-medium text-[#7F1D1D]">
          {errorMsg}
        </p>
      )}

      {result && (
        <div className="rounded-xl border border-[#E7DFD5] bg-white p-3 text-xs text-[#1C1410]">
          <p className="font-semibold">
            {labels.summaryPrefix}: {result.inserted} | {labels.failedPrefix}:{' '}
            {result.failed}
          </p>
          {result.errors && result.errors.length > 0 && (
            <ul className="mt-2 max-h-32 space-y-1 overflow-y-auto text-[#7F1D1D]">
              {result.errors.map((err, idx) => (
                <li key={`${err.row}-${idx}`}>
                  #{err.row}: {err.message}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
