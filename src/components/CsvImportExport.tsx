import React, { useCallback, useRef, useState } from 'react';
import Icon from './Icon';

interface Props {
  onImportComplete?: () => void;
}

export default function CsvImportExport({ onImportComplete }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleExport = useCallback(() => {
    window.open('/api/assessments.csv', '_blank');
  }, []);

  const handleImport = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setResult(null);

    try {
      const text = await file.text();
      const res = await fetch('/api/assessments/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csv: text }),
      });
      const data = await res.json();

      if (res.ok) {
        setResult(`Imported ${data.imported} of ${data.total} assessments.${data.errors?.length ? ` ${data.errors.length} errors.` : ''}`);
        onImportComplete?.();
      } else {
        setResult(`Error: ${data.error}`);
      }
    } catch {
      setResult('Import failed. Please check the file format.');
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }, [onImportComplete]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={handleExport} className="btn-secondary text-sm">
        <Icon name="download" size={16} />
        Export CSV
      </button>

      <label className="btn-secondary text-sm cursor-pointer">
        <Icon name="upload" size={16} />
        {importing ? 'Importing...' : 'Import CSV'}
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleImport}
          className="sr-only"
        />
      </label>

      {result && (
        <span className="text-xs text-gray-600 dark:text-gray-400">{result}</span>
      )}
    </div>
  );
}
