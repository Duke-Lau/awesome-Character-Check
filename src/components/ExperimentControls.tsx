import { ExperimentStatus } from '@/types/experiment';
import { Language, translations } from '@/lib/i18n';

interface ExperimentControlsProps {
  status: ExperimentStatus;
  canExport: boolean;
  onGeneratePreview: () => void;
  onExportPdf: () => void;
  onExportWord: () => void;
  onResetPreview: () => void;
  language: Language;
}

export default function ExperimentControls({
  status,
  canExport,
  onGeneratePreview,
  onExportPdf,
  onExportWord,
  onResetPreview,
  language
}: ExperimentControlsProps) {
  const hasPreview = status === 'ready';
  const t = translations[language];

  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <button
        type="button"
        onClick={onGeneratePreview}
        className="px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
      >
        {hasPreview ? t.regeneratePreview : t.generatePreview}
      </button>

      <button
        type="button"
        onClick={onExportPdf}
        disabled={!canExport}
        className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
          canExport
            ? 'bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-200'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {t.exportPdf}
      </button>

      <button
        type="button"
        onClick={onExportWord}
        disabled={!canExport}
        className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
          canExport
            ? 'bg-amber-600 text-white hover:bg-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-200'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {t.exportWord}
      </button>

      <button
        type="button"
        onClick={onResetPreview}
        disabled={!hasPreview}
        className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
          hasPreview
            ? 'bg-gray-700 text-white hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-200'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {t.clearPreview}
      </button>
    </div>
  );
}
