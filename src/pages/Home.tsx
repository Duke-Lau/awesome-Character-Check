import { useState } from 'react';
import { generateTestText } from '@/lib/textGenerator';
import { getPageLayout, renderTextRows } from '@/lib/documentLayout';
import ExperimentSettings from '@/components/ExperimentSettings';
import TextDisplay from '@/components/TextDisplay';
import ExperimentControls from '@/components/ExperimentControls';
import ResultsSummary from '@/components/ResultsSummary';
import { ExperimentSettings as SettingsType, ExperimentStatus, TestText } from '@/types/experiment';
import { Language, translations } from '@/lib/i18n';

export default function Home() {
  const [language, setLanguage] = useState<Language>('zh');
  const [settings, setSettings] = useState<SettingsType>({
    fontFamily: 'Times New Roman',
    fontSize: 16,
    lineHeight: 1.2,
    pageMargin: 20,
    pageOrientation: 'landscape',
    generationMode: 'single',
    documentCount: 2,
    fontWeight: 'normal',
    targetChar: 'A',
    targetCount: 5,
    lineCount: 12,
    charsPerLine: 50
  });

  const [status, setStatus] = useState<ExperimentStatus>('not_started');
  const [testTexts, setTestTexts] = useState<TestText[]>([]);
  const [error, setError] = useState('');
  const t = translations[language];

  const generatePreview = () => {
    try {
      if (!settings.targetChar.trim()) {
        setError(t.missingTargetChar);
        return;
      }

      const count = settings.generationMode === 'multiple' ? settings.documentCount : 1;
      const nextTexts = Array.from({ length: count }, () =>
        generateTestText(
          settings.lineCount,
          settings.charsPerLine,
          settings.targetChar,
          settings.targetCount
        )
      );

      setTestTexts(nextTexts);
      setStatus('ready');
      setError('');
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : t.generateFailed);
    }
  };

  const resetPreview = () => {
    setTestTexts([]);
    setStatus('not_started');
    setError('');
  };

  const createDocumentHtml = (texts: TestText[]) => {
    const layout = getPageLayout(settings);
    const pages = texts
      .map((text) => `<section class="page"><table class="text-grid">${renderTextRows(text)}</table></section>`)
      .join('');

    return `
      <!doctype html>
      <html lang="zh-CN">
        <head>
          <meta charset="UTF-8" />
          <title>${t.documentTitle}</title>
          <style>
            @page {
              size: A4 ${settings.pageOrientation};
              margin: ${settings.pageMargin}mm;
              mso-page-orientation: ${settings.pageOrientation};
            }

            * {
              box-sizing: border-box;
            }

            html,
            body {
              margin: 0;
              min-height: 100%;
            }

            body {
              background: #fff;
              font-family: "${settings.fontFamily}", "Times New Roman", serif;
              font-size: ${settings.fontSize}px;
              line-height: ${settings.lineHeight};
              font-weight: ${settings.fontWeight};
            }

            main {
              width: 100%;
            }

            .page {
              width: ${layout.contentWidth}mm;
              height: ${layout.contentHeight}mm;
              margin: 0 auto;
              page-break-after: always;
              break-after: page;
            }

            .page:last-child {
              page-break-after: auto;
              break-after: auto;
            }

            .text-grid {
              width: ${layout.contentWidth}mm;
              height: ${layout.contentHeight}mm;
              border-collapse: collapse;
              table-layout: fixed;
              mso-table-lspace: 0pt;
              mso-table-rspace: 0pt;
            }

            .text-grid tr {
              height: ${layout.rowHeight}mm;
            }

            .text-grid td {
              width: ${layout.cellWidth}mm;
              height: ${layout.rowHeight}mm;
              padding: 0;
              text-align: center;
              vertical-align: middle;
              white-space: nowrap;
              overflow: hidden;
            }
          </style>
        </head>
        <body>
          <main>${pages}</main>
        </body>
      </html>
    `;
  };

  const exportToPdf = () => {
    if (testTexts.length === 0) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      setError(t.popupBlocked);
      return;
    }

    printWindow.document.write(createDocumentHtml(testTexts));
    printWindow.document.close();
    printWindow.focus();

    printWindow.onload = () => {
      window.setTimeout(() => {
        printWindow.print();
      }, 300);
    };
  };

  const exportToWord = () => {
    if (testTexts.length === 0) return;

    const html = createDocumentHtml(testTexts);
    const blob = new Blob(['\ufeff', html], {
      type: 'application/msword;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${t.documentTitle}-${settings.pageOrientation === 'landscape' ? t.landscape : t.portrait}-${testTexts.length}${t.docCounter}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const documentCount = testTexts.length > 0
    ? testTexts.length
    : settings.generationMode === 'multiple'
      ? settings.documentCount
      : 1;
  const charsPerDocument = settings.lineCount * settings.charsPerLine;

  return (
    <main className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="fixed left-4 top-4 z-20 rounded-md border border-gray-200 bg-white/90 px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm backdrop-blur">
        {t.brand}
      </div>
      <button
        type="button"
        onClick={() => setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))}
        className="fixed right-4 top-4 z-20 rounded-md border border-gray-300 bg-white/90 px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm transition-colors hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-blue-100"
        aria-label={t.languageToggle}
      >
        {t.languageToggle}
      </button>
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.appTitle}</h1>
          <p className="text-gray-600">{t.appSubtitle}</p>
        </header>

        <ExperimentSettings settings={settings} onSettingsChange={setSettings} language={language} />

        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <ExperimentControls
          status={status}
          canExport={testTexts.length > 0}
          onGeneratePreview={generatePreview}
          onExportPdf={exportToPdf}
          onExportWord={exportToWord}
          onResetPreview={resetPreview}
          language={language}
        />

        <TextDisplay testTexts={testTexts} settings={settings} language={language} />

        <ResultsSummary
          status={status}
          targetChar={testTexts[0]?.targetChar || settings.targetChar}
          totalChars={(testTexts[0]?.totalChars || charsPerDocument) * Math.max(documentCount, 1)}
          targetCount={
            testTexts.length > 0
              ? testTexts.reduce((sum, text) => sum + text.targetPositions.length, 0)
              : settings.targetCount
          }
          documentCount={documentCount}
          language={language}
        />
      </div>
    </main>
  );
}
