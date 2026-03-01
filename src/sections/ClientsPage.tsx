import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  CheckCircle,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

export interface Client {
  id: string;
  logoUrl: string;
  name: string;
}

interface ClientsPageProps {
  onBack: () => void;
}

const STOCK_LOGOS = [
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
  'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200',
  'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200',
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=200',
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200',
  'https://images.unsplash.com/photo-1557683316-973673baf926?w=200',
  'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=200',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200',
];

const createEmptyClient = (logoUrl = ''): Client => ({
  id: crypto.randomUUID(),
  logoUrl,
  name: '',
});

const createInitialClients = (): Client[] =>
  STOCK_LOGOS.map((logoUrl, i) => ({
    ...createEmptyClient(logoUrl),
    name: ['Coca-Cola', 'foodpanda', 'AEON', 'UnionPay', 'Kulen', 'AJINOMOTO', 'cellcard', 'OREO'][i] || `Client ${i + 1}`,
  }));

export function ClientsPage({ onBack }: ClientsPageProps) {
  const { t } = useTranslation();
  const [clients, setClients] = useState<Client[]>(() => createInitialClients());
  const [activeIndex, setActiveIndex] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const activeClient = clients[activeIndex];

  const updateClient = (index: number, updates: Partial<Client>) => {
    setClients((prev) =>
      prev.map((c, i) => (i === index ? { ...c, ...updates } : c))
    );
  };

  const addClient = () => {
    setClients((prev) => [...prev, createEmptyClient('')]);
    setActiveIndex(clients.length);
    setSheetOpen(true);
  };

  const removeClient = (index: number) => {
    setClients((prev) => prev.filter((_, i) => i !== index));
    setActiveIndex((prev) =>
      prev >= clients.length - 1 ? Math.max(0, prev - 1) : prev
    );
    setSheetOpen(false);
  };

  const openEditSheet = (index: number) => {
    setActiveIndex(index);
    setSheetOpen(true);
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
                  {t('pages.clients.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.clients.subtitle')}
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

      <div className="content-container py-8 space-y-6">
        {/* Grid of client logos */}
        <div className="space-y-4">
          <Label className="text-muted-foreground">{t('pages.clients.clickToEdit')}</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {clients.map((client, index) => (
              <button
                key={client.id}
                type="button"
                onClick={() => openEditSheet(index)}
                className="group relative aspect-square rounded-xl overflow-hidden border-2 transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50 bg-white flex items-center justify-center p-4"
                style={{ borderColor: 'hsl(var(--border))' }}
              >
                {client.logoUrl ? (
                  <img
                    src={client.logoUrl}
                    alt={client.name || ''}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <span className="text-2xl font-medium text-muted-foreground">
                    {index + 1}
                  </span>
                )}
                {client.name && (
                  <span className="absolute bottom-0 left-0 right-0 py-1 bg-black/50 text-white text-xs text-center truncate px-2">
                    {client.name}
                  </span>
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={addClient}
              className="aspect-square rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors hover:bg-muted/50 hover:border-primary/50"
              style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--muted-foreground))' }}
            >
              <Plus className="w-8 h-8" />
              <span className="text-sm font-medium">{t('pages.clients.addClient')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Edit client in slide-in sheet */}
      <SlideInSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={activeClient ? (activeClient.name || t('pages.clients.editingClient')) : t('pages.clients.editingClient')}
        size="md"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => activeClient && removeClient(activeIndex)}
              disabled={!activeClient}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {t('common.delete')}
            </Button>
            <Button onClick={() => setSheetOpen(false)}>
              {t('common.done')}
            </Button>
          </div>
        }
      >
        {activeClient && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.clients.logo')}</Label>
              <ImagePicker
                value={activeClient.logoUrl}
                onChange={(url) => updateClient(activeIndex, { logoUrl: url })}
                placeholder={t('pages.clients.chooseLogo')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.clients.clientName')}</Label>
              <Input
                placeholder={t('pages.clients.clientNamePlaceholder')}
                value={activeClient.name}
                onChange={(e) => updateClient(activeIndex, { name: e.target.value })}
              />
            </div>
          </div>
        )}
      </SlideInSheet>
    </div>
  );
}
