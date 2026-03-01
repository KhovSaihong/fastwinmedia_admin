import { useRef } from 'react';
import { ImagePlus } from 'lucide-react';

interface ImagePickerProps {
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
  className?: string;
}

export function ImagePicker({ value, onChange, placeholder = 'Choose image', className = '' }: ImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (result) onChange(result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className={className}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full rounded-lg border-2 border-dashed overflow-hidden transition-colors hover:border-primary/50 hover:bg-muted/50"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        <div className="aspect-video w-full relative bg-muted flex items-center justify-center">
          {value ? (
            <img
              src={value}
              alt=""
              className="w-full h-full object-cover"
              onError={() => onChange('')}
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <ImagePlus className="w-10 h-10" />
              <span className="text-sm font-medium">{placeholder}</span>
            </div>
          )}
        </div>
      </button>
    </div>
  );
}
