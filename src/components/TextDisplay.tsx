import { TestText, ExperimentSettings } from '@/types/experiment';
import { getPageLayout } from '@/lib/documentLayout';
import { Language, translations } from '@/lib/i18n';

interface TextDisplayProps {
  testTexts: TestText[];
  settings: ExperimentSettings;
  language: Language;
}

export default function TextDisplay({ testTexts, settings, language }: TextDisplayProps) {
  const t = translations[language];

  if (testTexts.length === 0) {
    return (
      <section className="bg-white border border-dashed border-gray-300 rounded-lg p-10 text-center">
        <p className="text-gray-500">{t.emptyPreview}</p>
      </section>
    );
  }

  const layout = getPageLayout(settings);
  const previewWidth = settings.pageOrientation === 'landscape' ? 900 : 640;
  const previewHeight = previewWidth * (layout.pageHeight / layout.pageWidth);
  const scale = previewWidth / layout.pageWidth;
  const totalTargetCount = testTexts.reduce(
    (sum, text) => sum + text.targetPositions.length,
    0
  );

  return (
    <section className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{t.previewPage}</h2>
          <p className="text-sm text-gray-500">
            {t.targetCharSummary} <span className="font-bold text-red-600">{testTexts[0].targetChar}</span>,
            {' '}{t.totalPrefix} {testTexts.length} {t.docCounter}, {totalTargetCount} {t.targetCharsSuffix}
          </p>
        </div>
        <div className="text-sm text-gray-500">
          {t.eachDocument} {settings.lineCount} {t.rows} x {settings.charsPerLine} {t.chars}
        </div>
      </div>

      <div className="overflow-auto rounded-md bg-gray-100 p-4 space-y-6">
        {testTexts.map((testText, pageIndex) => (
          <div key={`page-${pageIndex}`} className="space-y-2">
            {testTexts.length > 1 && (
              <div className="mx-auto text-sm text-gray-500" style={{ width: previewWidth }}>
                {t.documentIndexPrefix} {pageIndex + 1} {language === 'zh' ? t.docCounter : ''}
              </div>
            )}
            <div
              className="mx-auto bg-white shadow-sm border border-gray-200 overflow-hidden"
              style={{
                width: `${previewWidth}px`,
                height: `${previewHeight}px`,
                padding: `${settings.pageMargin * scale}px`
              }}
            >
              <table
                className="border-collapse table-fixed"
                style={{
                  width: `${layout.contentWidth * scale}px`,
                  height: `${layout.contentHeight * scale}px`,
                  fontFamily: settings.fontFamily,
                  fontSize: `${settings.fontSize}px`,
                  lineHeight: settings.lineHeight,
                  fontWeight: settings.fontWeight
                }}
              >
                <tbody>
                  {testText.content.map((row, rowIndex) => (
                    <tr key={`row-${pageIndex}-${rowIndex}`} style={{ height: `${layout.rowHeight * scale}px` }}>
                      {row.map((char, colIndex) => (
                        <td
                          key={`char-${pageIndex}-${rowIndex}-${colIndex}`}
                          className="p-0 text-center align-middle whitespace-nowrap overflow-hidden"
                          style={{
                            width: `${layout.cellWidth * scale}px`,
                            height: `${layout.rowHeight * scale}px`
                          }}
                        >
                          {char}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
