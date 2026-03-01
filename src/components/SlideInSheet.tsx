import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';

interface SlideInSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function SlideInSheet({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer,
  size = 'md' 
}: SlideInSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    
    // Prevent body scroll when sheet is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const sizeClasses = {
    sm: 'w-96',
    md: 'w-[500px]',
    lg: 'w-[600px]',
    xl: 'w-[800px]'
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Sheet */}
      <div 
        ref={sheetRef}
        className={`absolute right-0 top-0 h-full ${sizeClasses[size]} sheet-animate-in shadow-2xl flex flex-col`}
        style={{ backgroundColor: 'hsl(var(--background))' }}
      >
        {/* Header */}
        <div 
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'hsl(var(--border))' }}
        >
          <h2 
            className="text-lg font-semibold"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            {title}
          </h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="w-5 h-5" style={{ color: 'hsl(var(--muted-foreground))' }} />
          </Button>
        </div>

        {/* Content */}
        <div 
          className="flex-1 overflow-auto p-6"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div 
            className="px-6 py-4 border-t"
            style={{ 
              borderColor: 'hsl(var(--border))',
              backgroundColor: 'hsl(var(--card))' 
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
