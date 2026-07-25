import { readSheet } from 'read-excel-file/node';

const EMAIL_RE = /[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+/g;

/**
 * Extracts every email-looking string from an uploaded file, regardless of
 * which column it's in or whether there's a header row — scans all cell
 * text (or raw text for .csv) rather than assuming a fixed layout, since
 * we can't predict how an admin's spreadsheet is structured.
 */
export async function parseEmailsFromFile(buffer, filename) {
  const isCsv = /\.csv$/i.test(filename || '');

  let text;
  if (isCsv) {
    text = buffer.toString('utf8');
  } else {
    const rows = await readSheet(buffer);
    text = rows.map((row) => row.map((cell) => (cell == null ? '' : String(cell))).join(' ')).join(' ');
  }

  const matches = text.match(EMAIL_RE) || [];
  const cleaned = matches.map((e) => e.trim().toLowerCase().replace(/[.,;]+$/, ''));
  return [...new Set(cleaned)];
}
