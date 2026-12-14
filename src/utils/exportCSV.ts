type Cell = string | number | boolean | null | undefined;
export type CsvRow = Record<string, Cell>;

export interface CsvSection {
  title?: string;
  rows: CsvRow[];
}

const escapeCell = (value: Cell) => {
  let text = String(value ?? '');
  // Prevent spreadsheet formula injection
  if (/^[=+\-@]/.test(text) && Number.isNaN(Number(text))) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

const sectionToCsv = ({ title, rows }: CsvSection) => {
  if (!rows.length) return title ? escapeCell(title) : '';
  const headers = Object.keys(rows[0]);
  const lines = [
    ...(title ? [escapeCell(title)] : []),
    headers.map(escapeCell).join(','),
    ...rows.map((row) => headers.map((h) => escapeCell(row[h])).join(',')),
  ];
  return lines.join('\r\n');
};

/** Downloads one or more sections as a single CSV file (opens cleanly in Excel). */
export function exportToCSV(sections: CsvSection[], filename = 'legaltrack-report.csv') {
  const csv = sections.map(sectionToCsv).filter(Boolean).join('\r\n\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}