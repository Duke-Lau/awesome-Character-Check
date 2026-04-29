import { ExperimentSettings, TestText } from '@/types/experiment';

export const A4_SIZE_MM = {
  landscape: { width: 297, height: 210 },
  portrait: { width: 210, height: 297 }
} as const;

export function getPageLayout(settings: ExperimentSettings) {
  const page = A4_SIZE_MM[settings.pageOrientation];
  const contentWidth = Math.max(page.width - settings.pageMargin * 2, 40);
  const contentHeight = Math.max(page.height - settings.pageMargin * 2, 40);
  const cellWidth = contentWidth / Math.max(settings.charsPerLine, 1);
  const rowHeight = contentHeight / Math.max(settings.lineCount, 1);

  return {
    pageWidth: page.width,
    pageHeight: page.height,
    contentWidth,
    contentHeight,
    cellWidth,
    rowHeight
  };
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function renderTextRows(text: TestText) {
  return text.content
    .map(
      (row) => `
        <tr>
          ${row.map((char) => `<td>${escapeHtml(char)}</td>`).join('')}
        </tr>
      `
    )
    .join('');
}
