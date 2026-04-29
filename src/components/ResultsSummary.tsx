import { ExperimentStatus } from '@/types/experiment';
import { Language, translations } from '@/lib/i18n';

interface ResultsSummaryProps {
  status: ExperimentStatus;
  targetChar: string;
  targetCount: number;
  totalChars: number;
  documentCount: number;
  language: Language;
}

export default function ResultsSummary({
  status,
  targetChar,
  targetCount,
  totalChars,
  documentCount,
  language
}: ResultsSummaryProps) {
  const hasPreview = status === 'ready';
  const t = translations[language];

  return (
    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold mb-4 text-gray-900">{t.infoTitle}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        <div className="bg-gray-50 p-4 rounded-md text-center border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">{t.previewStatus}</p>
          <p className="text-lg font-bold text-gray-900">{hasPreview ? t.generated : t.notGenerated}</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-md text-center border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">{t.targetChar}</p>
          <p className="text-2xl font-bold text-red-600">{targetChar || '-'}</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-md text-center border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">{t.targetCount}</p>
          <p className="text-2xl font-bold text-gray-900">{targetCount}</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-md text-center border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">{t.documents}</p>
          <p className="text-2xl font-bold text-gray-900">{documentCount}</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-md text-center border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">{t.totalChars}</p>
          <p className="text-2xl font-bold text-gray-900">{totalChars}</p>
        </div>
      </div>
    </section>
  );
}
