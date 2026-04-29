import { ChangeEvent } from 'react';
import { ExperimentSettings as SettingsType } from '@/types/experiment';
import { Language, translations } from '@/lib/i18n';

interface ExperimentSettingsProps {
  settings: SettingsType;
  onSettingsChange: (settings: SettingsType) => void;
  language: Language;
}

const fontOptions = [
  'Times New Roman',
  'Arial',
  'Courier New',
  'Georgia',
  'Verdana',
  'Calibri',
  'SimSun',
  'Microsoft YaHei'
];

function clampInteger(value: number, min: number, max: number) {
  return Math.min(Math.max(Math.floor(value), min), max);
}

export default function ExperimentSettings({ settings, onSettingsChange, language }: ExperimentSettingsProps) {
  const t = translations[language];
  const fontWeightOptions = [
    { value: '300', label: t.thin },
    { value: 'normal', label: t.regular },
    { value: '500', label: t.medium },
    { value: '600', label: t.semibold },
    { value: 'bold', label: t.bold },
    { value: '800', label: t.extraBold },
    { value: '900', label: t.black }
  ];

  const updateSettings = (partial: Partial<SettingsType>) => {
    const nextSettings = { ...settings, ...partial };
    const totalChars = nextSettings.lineCount * nextSettings.charsPerLine;

    onSettingsChange({
      ...nextSettings,
      targetCount: Math.min(nextSettings.targetCount, totalChars)
    });
  };

  const handleTargetCharChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextChar = event.target.value.trim().slice(0, 1);
    updateSettings({ targetChar: nextChar });
  };

  const handleTargetCountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(event.target.value, 10) || 1;
    updateSettings({ targetCount: clampInteger(value, 1, settings.lineCount * settings.charsPerLine) });
  };

  const handleDocumentCountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(event.target.value, 10) || 1;
    updateSettings({ documentCount: clampInteger(value, 1, 100) });
  };

  const handleLineCountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(event.target.value, 10) || 1;
    updateSettings({ lineCount: clampInteger(value, 1, 80) });
  };

  const handleCharsPerLineChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(event.target.value, 10) || 1;
    updateSettings({ charsPerLine: clampInteger(value, 1, 120) });
  };

  return (
    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="text-xl font-bold text-gray-900">{t.settingsTitle}</h2>
        <div className="text-sm text-gray-500">
          {settings.lineCount} {t.rows} x {settings.charsPerLine} {t.chars}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">{t.targetChar}</span>
          <input
            type="text"
            maxLength={1}
            value={settings.targetChar}
            onChange={handleTargetCharChange}
            className="w-full p-2 border border-gray-300 rounded-md text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={t.targetCharPlaceholder}
          />
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">
            {t.targetCount}: {settings.targetCount}
          </span>
          <input
            type="number"
            min="1"
            max={settings.lineCount * settings.charsPerLine}
            value={settings.targetCount}
            onChange={handleTargetCountChange}
            className="w-full p-2 border border-gray-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">{t.lineCount}</span>
          <input
            type="number"
            min="1"
            max="80"
            value={settings.lineCount}
            onChange={handleLineCountChange}
            className="w-full p-2 border border-gray-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">{t.charsPerLine}</span>
          <input
            type="number"
            min="1"
            max="120"
            value={settings.charsPerLine}
            onChange={handleCharsPerLineChange}
            className="w-full p-2 border border-gray-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">{t.fontFamily}</span>
          <select
            value={settings.fontFamily}
            onChange={(event) => updateSettings({ fontFamily: event.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {fontOptions.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">{t.fontWeight}</span>
          <select
            value={settings.fontWeight}
            onChange={(event) => updateSettings({ fontWeight: event.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {fontWeightOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">{t.pageOrientation}</span>
          <select
            value={settings.pageOrientation}
            onChange={(event) =>
              updateSettings({
                pageOrientation: event.target.value as SettingsType['pageOrientation']
              })
            }
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="landscape">{t.a4Landscape}</option>
            <option value="portrait">{t.a4Portrait}</option>
          </select>
        </label>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">{t.generationMode}</span>
          <div className="grid grid-cols-2 overflow-hidden rounded-md border border-gray-300">
            <button
              type="button"
              onClick={() => updateSettings({ generationMode: 'single' })}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                settings.generationMode === 'single'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {t.singleDocument}
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ generationMode: 'multiple' })}
              className={`px-3 py-2 text-sm font-medium transition-colors border-l border-gray-300 ${
                settings.generationMode === 'multiple'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {t.multipleDocuments}
            </button>
          </div>
        </div>

        {settings.generationMode === 'multiple' && (
          <label className="space-y-2">
            <span className="block text-sm font-medium text-gray-700">
              {t.documentCount}: {settings.documentCount}
            </span>
            <input
              type="number"
              min="1"
              max="100"
              value={settings.documentCount}
              onChange={handleDocumentCountChange}
              className="w-full p-2 border border-gray-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>
        )}

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">
            {t.fontSize}: {settings.fontSize}px
          </span>
          <input
            type="range"
            min="10"
            max="32"
            step="1"
            value={settings.fontSize}
            onChange={(event) => updateSettings({ fontSize: Number(event.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>10px</span>
            <span>32px</span>
          </div>
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-gray-700">
            {t.lineHeight}: {settings.lineHeight.toFixed(1)}x
          </span>
          <input
            type="range"
            min="1"
            max="2.4"
            step="0.1"
            value={settings.lineHeight}
            onChange={(event) => updateSettings({ lineHeight: Number(event.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>1.0x</span>
            <span>2.4x</span>
          </div>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="block text-sm font-medium text-gray-700">
            {t.pageMargin}: {settings.pageMargin}mm
          </span>
          <input
            type="range"
            min="5"
            max="35"
            step="1"
            value={settings.pageMargin}
            onChange={(event) => updateSettings({ pageMargin: Number(event.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>5mm</span>
            <span>35mm</span>
          </div>
        </label>
      </div>
    </section>
  );
}
