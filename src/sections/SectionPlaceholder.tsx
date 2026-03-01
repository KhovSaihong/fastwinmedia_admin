import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SectionPlaceholderProps {
  title: string;
  onBack: () => void;
}

export function SectionPlaceholder({ title, onBack }: SectionPlaceholderProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(var(--background))' }}>
      <div className="profile-banner">
        <div className="content-container">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-white">{title}</h1>
          </div>
        </div>
      </div>
      <div className="content-container py-8">
        <p style={{ color: 'hsl(var(--muted-foreground))' }}>
          Content for this section is coming soon.
        </p>
      </div>
    </div>
  );
}
