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

export interface TeamMember {
  id: string;
  profilePicUrl: string;
  name: string;
  position: string;
  experiences: string;
}

interface OurTeamPageProps {
  onBack: () => void;
}

const STOCK_PHOTOS = [
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
];

const createEmptyMember = (): TeamMember => ({
  id: crypto.randomUUID(),
  profilePicUrl: '',
  name: '',
  position: '',
  experiences: '',
});

const createInitialMembers = (): TeamMember[] => [
  {
    id: crypto.randomUUID(),
    profilePicUrl: STOCK_PHOTOS[0],
    name: 'AM POVVATANAK',
    position: 'Head of Business Development',
    experiences: `10 years of experience in Marketing & Business Analyst.
Strong Measure results and tracking project results and adjust plans on time to achieve business goals.
Understanding the real problem and resolving the problem.
High response on jobs and customer/vendor relations.`,
  },
  {
    id: crypto.randomUUID(),
    profilePicUrl: STOCK_PHOTOS[1],
    name: 'CHANLY PANHA',
    position: 'Creative Manager',
    experiences: `Experience over 6 years in the design industry.
Focus on social media design, including motion graphic design and printing design.
Technical problem-solving skills in visual communication based on design principles and in charge of all creative work.`,
  },
];

export function OurTeamPage({ onBack }: OurTeamPageProps) {
  const { t } = useTranslation();
  const [members, setMembers] = useState<TeamMember[]>(() => createInitialMembers());
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const activeMember = activeIndex !== null ? members[activeIndex] : null;

  const updateMember = (index: number, updates: Partial<TeamMember>) => {
    setMembers((prev) =>
      prev.map((m, i) => (i === index ? { ...m, ...updates } : m))
    );
  };

  const addMember = () => {
    setMembers((prev) => [...prev, createEmptyMember()]);
    setActiveIndex(members.length);
    setSheetOpen(true);
  };

  const removeMember = (index: number) => {
    setMembers((prev) => prev.filter((_, i) => i !== index));
    setActiveIndex(null);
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
                  {t('pages.ourTeam.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.ourTeam.subtitle')}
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
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {t('pages.ourTeam.clickToEdit')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member, index) => (
              <button
                key={member.id}
                type="button"
                onClick={() => openEditSheet(index)}
                className="group text-left rounded-xl border overflow-hidden transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50 bg-card shadow-sm"
                style={{ borderColor: 'hsl(var(--border))' }}
              >
                <div className="aspect-[4/3] bg-muted overflow-hidden">
                  {member.profilePicUrl ? (
                    <img
                      src={member.profilePicUrl}
                      alt={member.name || ''}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl font-medium text-muted-foreground">
                      {index + 1}
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-bold text-primary truncate">
                    {member.name || t('pages.ourTeam.unnamed')}
                  </h3>
                  <p className="text-sm text-muted-foreground truncate">
                    {member.position || '—'}
                  </p>
                  {member.experiences && (
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-2">
                      {member.experiences.split('\n')[0]}
                    </p>
                  )}
                </div>
              </button>
            ))}
            <button
              type="button"
              onClick={addMember}
              className="min-h-[200px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors hover:bg-muted/50 hover:border-primary/50"
              style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--muted-foreground))' }}
            >
              <Plus className="w-10 h-10" />
              <span className="text-sm font-medium">{t('pages.ourTeam.addMember')}</span>
            </button>
          </div>
        </div>
      </div>

      <SlideInSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={activeMember ? (activeMember.name || t('pages.ourTeam.editingMember')) : t('pages.ourTeam.editingMember')}
        size="lg"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => activeIndex !== null && removeMember(activeIndex)}
              disabled={activeIndex === null}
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
        {activeMember && activeIndex !== null && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.ourTeam.imageLabel')}</Label>
              <ImagePicker
                value={activeMember.profilePicUrl}
                onChange={(url) => updateMember(activeIndex, { profilePicUrl: url })}
                placeholder={t('pages.ourTeam.chooseImage')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.ourTeam.nameLabel')}</Label>
              <Input
                placeholder={t('pages.ourTeam.namePlaceholder')}
                value={activeMember.name}
                onChange={(e) => updateMember(activeIndex, { name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.ourTeam.positionLabel')}</Label>
              <Input
                placeholder={t('pages.ourTeam.positionPlaceholder')}
                value={activeMember.position}
                onChange={(e) => updateMember(activeIndex, { position: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.ourTeam.experiencesLabel')}</Label>
              <textarea
                value={activeMember.experiences}
                onChange={(e) => updateMember(activeIndex, { experiences: e.target.value })}
                placeholder={t('pages.ourTeam.experiencesPlaceholder')}
                rows={6}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ borderColor: 'hsl(var(--input))' }}
              />
              <p className="text-xs text-muted-foreground">
                {t('pages.ourTeam.experiencesHint')}
              </p>
            </div>
          </div>
        )}
      </SlideInSheet>
    </div>
  );
}
