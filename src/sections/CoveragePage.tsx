import { useState } from 'react';
import { ArrowLeft, Save, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

interface CoverageOption {
  key: string;
  labelKey: string;
}

interface MediaRow {
  key: string;
  labelKey: string;
  options: CoverageOption[];
}

interface CoveragePageProps {
  onBack: () => void;
}

const MEDIA_ROWS: MediaRow[] = [
  { key: 'cityBus', labelKey: 'cityBus', options: [{ key: 'cityBus', labelKey: 'cityBus' }] },
  { key: 'billboard', labelKey: 'billboard', options: [{ key: 'phnomPenh', labelKey: 'phnomPenh' }, { key: 'provinces', labelKey: 'provinces' }] },
  { key: 'wetMarket', labelKey: 'wetMarket', options: [{ key: 'phnomPenh', labelKey: 'phnomPenh' }, { key: 'provinces', labelKey: 'provinces' }] },
  { key: 'led', labelKey: 'led', options: [{ key: 'phnomPenh', labelKey: 'phnomPenh' }, { key: 'provinces', labelKey: 'provinces' }] },
  { key: 'adsBox', labelKey: 'adsBox', options: [{ key: 'phnomPenh', labelKey: 'phnomPenh' }, { key: 'provinces', labelKey: 'provinces' }] },
  { key: 'tukTuk', labelKey: 'tukTuk', options: [{ key: 'tukTuk', labelKey: 'tukTuk' }] },
];

function createInitialCoverage(): Record<string, Record<string, boolean>> {
  const state: Record<string, Record<string, boolean>> = {};
  MEDIA_ROWS.forEach((row) => {
    state[row.key] = {};
    row.options.forEach((opt) => {
      state[row.key][opt.key] = true;
    });
  });
  return state;
}

export function CoveragePage({ onBack }: CoveragePageProps) {
  const { t } = useTranslation();
  const [coverage, setCoverage] = useState(createInitialCoverage);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const setChecked = (mediaKey: string, optionKey: string, checked: boolean) => {
    setCoverage((prev) => ({
      ...prev,
      [mediaKey]: {
        ...prev[mediaKey],
        [optionKey]: checked,
      },
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="profile-banner">
        <div className="content-container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                {t('common.back')}
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {t('pages.coverage.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.coverage.subtitle')}
                </p>
              </div>
            </div>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-white text-blue-700 hover:bg-blue-50"
            >
              {isSaving ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-700"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  {t('common.saving')}
                </span>
              ) : showSuccess ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                  {t('common.success')}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {t('common.save')}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="content-container py-8">
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: 'hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}
        >
          <div
            className="px-5 py-4 text-lg font-semibold text-white"
            style={{ backgroundColor: 'hsl(var(--primary))' }}
          >
            {t('pages.coverage.sectionTitle')}
          </div>
          <div className="divide-y" style={{ borderColor: 'hsl(var(--border))' }}>
            {MEDIA_ROWS.map((row) => (
              <div
                key={row.key}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4"
              >
                <span className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>
                  {t(`pages.coverage.media.${row.labelKey}`)}
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {row.options.map((opt) => (
                    <label
                      key={opt.key}
                      className="flex items-center gap-2 cursor-pointer select-none text-sm"
                      style={{ color: 'hsl(var(--foreground))' }}
                    >
                      <Checkbox
                        checked={coverage[row.key]?.[opt.key] ?? false}
                        onCheckedChange={(checked) =>
                          setChecked(row.key, opt.key, checked === true)
                        }
                      />
                      <span>{t(`pages.coverage.options.${opt.labelKey}`)}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
