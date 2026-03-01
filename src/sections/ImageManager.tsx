import { useState } from 'react';
import { 
  Upload, 
  Search, 
  Trash2, 
  Copy, 
  ExternalLink,
  Image as ImageIcon,
  Folder,
  Grid,
  List,
  CheckCircle,
  MoreVertical,
  Download,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { useTranslation } from 'react-i18next';

interface MediaFile {
  id: number;
  name: string;
  url: string;
  type: 'image' | 'video';
  size: string;
  dimensions: string;
  uploadedAt: string;
  folder: string;
}

const initialFiles: MediaFile[] = [
  {
    id: 1,
    name: 'billboard-phnom-penh.jpg',
    url: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b9?w=800',
    type: 'image',
    size: '2.4 MB',
    dimensions: '1920x1080',
    uploadedAt: '2025-02-15',
    folder: 'Campaigns'
  },
  {
    id: 2,
    name: 'bus-branding-campaign.jpg',
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800',
    type: 'image',
    size: '1.8 MB',
    dimensions: '1600x900',
    uploadedAt: '2025-02-14',
    folder: 'Campaigns'
  },
  {
    id: 3,
    name: 'shelter-advertising.jpg',
    url: 'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=800',
    type: 'image',
    size: '3.1 MB',
    dimensions: '2048x1365',
    uploadedAt: '2025-02-12',
    folder: 'Services'
  },
  {
    id: 4,
    name: 'transit-media.jpg',
    url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800',
    type: 'image',
    size: '1.5 MB',
    dimensions: '1500x1000',
    uploadedAt: '2025-02-10',
    folder: 'Services'
  },
  {
    id: 5,
    name: 'company-logo.png',
    url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
    type: 'image',
    size: '245 KB',
    dimensions: '512x512',
    uploadedAt: '2025-02-08',
    folder: 'Branding'
  },
  {
    id: 6,
    name: 'hero-background.jpg',
    url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800',
    type: 'image',
    size: '4.2 MB',
    dimensions: '2560x1440',
    uploadedAt: '2025-02-05',
    folder: 'Homepage'
  }
];

const folders = ['All', 'Campaigns', 'Services', 'Homepage', 'About', 'Branding'];

interface ImageManagerProps {
  onBack: () => void;
}

export function ImageManager({ onBack }: ImageManagerProps) {
  const { t } = useTranslation();
  const [files, setFiles] = useState<MediaFile[]>(initialFiles);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFiles, setSelectedFiles] = useState<number[]>([]);
  const [isUploadSheetOpen, setIsUploadSheetOpen] = useState(false);
  const [isDeleteSheetOpen, setIsDeleteSheetOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState<MediaFile | null>(null);

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = selectedFolder === 'All' || file.folder === selectedFolder;
    return matchesSearch && matchesFolder;
  });

  const toggleFileSelection = (id: number) => {
    setSelectedFiles(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const handleDelete = () => {
    setFiles(files.filter(f => !selectedFiles.includes(f.id)));
    setSelectedFiles([]);
    setIsDeleteSheetOpen(false);
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
  };

  const UploadFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsUploadSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button className="bg-blue-700 hover:bg-blue-800">
        <Upload className="w-4 h-4 mr-2" />
        {t('common.upload')}
      </Button>
    </div>
  );

  const DeleteFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsDeleteSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleDelete} variant="destructive">
        <Trash2 className="w-4 h-4 mr-2" />
        {t('common.delete')}
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(var(--background))' }}>
      {/* Page Header Banner */}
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
                <h1 className="text-2xl font-bold">{t('pages.media.title')}</h1>
                <p className="text-blue-100 text-sm mt-1">{t('pages.media.subtitle')}</p>
              </div>
            </div>
            <Button 
              onClick={() => setIsUploadSheetOpen(true)}
              className="bg-white text-blue-700 hover:bg-blue-50"
            >
              <Upload className="w-4 h-4 mr-2" />
              {t('pages.media.uploadFiles')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-container">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{t('pages.media.totalFiles')}</p>
                  <p className="text-2xl font-bold" style={{ color: 'hsl(var(--foreground))' }}>{files.length}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-blue-700" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{t('pages.media.images')}</p>
                  <p className="text-2xl font-bold text-green-600">{files.filter(f => f.type === 'image').length}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-green-700" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{t('pages.media.videos')}</p>
                  <p className="text-2xl font-bold text-purple-600">{files.filter(f => f.type === 'video').length}</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Folder className="w-5 h-5 text-purple-700" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{t('pages.media.storageUsed')}</p>
                  <p className="text-2xl font-bold text-orange-600">13.2 MB</p>
                </div>
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Folder className="w-5 h-5 text-orange-700" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Toolbar */}
        <Card 
          className="mb-6"
          style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
        >
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
                <Input
                  type="text"
                  placeholder={t('common.search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Folder className="w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
                  <select
                    value={selectedFolder}
                    onChange={(e) => setSelectedFolder(e.target.value)}
                    className="border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 text-sm"
                    style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                  >
                    {folders.map(folder => (
                      <option key={folder} value={folder}>{folder}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-blue-100 text-blue-700' : 'hover:text-gray-600'}`}
                    style={viewMode !== 'grid' ? { color: 'hsl(var(--muted-foreground))' } : {}}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-blue-100 text-blue-700' : 'hover:text-gray-600'}`}
                    style={viewMode !== 'list' ? { color: 'hsl(var(--muted-foreground))' } : {}}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
                {selectedFiles.length > 0 && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setIsDeleteSheetOpen(true)}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    {t('common.delete')} ({selectedFiles.length})
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Files Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredFiles.map((file) => (
              <Card 
                key={file.id} 
                className={`overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${
                  selectedFiles.includes(file.id) ? 'ring-2 ring-blue-500' : ''
                }`}
                style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                onClick={() => toggleFileSelection(file.id)}
              >
                <div className="aspect-square bg-gray-100 flex items-center justify-center relative group">
                  {file.type === 'image' ? (
                    <img 
                      src={file.url} 
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center">
                      <Folder className="w-16 h-16 text-blue-300" />
                      <span className="text-xs text-gray-500 mt-2">Video</span>
                    </div>
                  )}
                  {selectedFiles.includes(file.id) && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => { e.stopPropagation(); setPreviewFile(file); }}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => { e.stopPropagation(); copyUrl(file.url); }}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-3">
                  <p className="text-sm truncate" style={{ color: 'hsl(var(--foreground))' }}>{file.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>{file.size}</span>
                    <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700 border-0">
                      {file.folder}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
            <CardContent className="p-0">
              <div className="divide-y" style={{ borderColor: 'hsl(var(--border))' }}>
                {filteredFiles.map((file) => (
                  <div 
                    key={file.id} 
                    className={`flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer ${
                      selectedFiles.includes(file.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                    onClick={() => toggleFileSelection(file.id)}
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      {file.type === 'image' ? (
                        <ImageIcon className="w-5 h-5 text-blue-700" />
                      ) : (
                        <Folder className="w-5 h-5 text-purple-700" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>{file.name}</p>
                      <div className="flex items-center space-x-4 text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        <span>{file.size}</span>
                        <span>{file.dimensions}</span>
                        <span>Uploaded {file.uploadedAt}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="mr-4 bg-blue-100 text-blue-700 border-0">
                      {file.folder}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                          <MoreVertical className="w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" style={{ backgroundColor: 'hsl(var(--card))' }}>
                        <DropdownMenuItem onClick={() => setPreviewFile(file)}>
                          <ExternalLink className="w-4 h-4 mr-2" /> {t('common.preview')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => copyUrl(file.url)}>
                          <Copy className="w-4 h-4 mr-2" /> {t('common.copy')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" /> {t('common.download')}
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => { setSelectedFiles([file.id]); setIsDeleteSheetOpen(true); }}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> {t('common.delete')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Upload Sheet */}
      <SlideInSheet
        isOpen={isUploadSheetOpen}
        onClose={() => setIsUploadSheetOpen(false)}
        title={t('pages.media.uploadFiles')}
        footer={UploadFooter}
      >
        <div className="space-y-4">
          <div 
            className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
          >
            <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <p className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>{t('pages.media.dropFiles')}</p>
            <p className="text-sm mt-1" style={{ color: 'hsl(var(--muted-foreground))' }}>{t('pages.media.orBrowse')}</p>
            <p className="text-xs mt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>{t('pages.media.supportedFormats')}</p>
          </div>
          <div className="space-y-2">
            <Label>Destination Folder</Label>
            <select 
              className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
              style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
            >
              {folders.filter(f => f !== 'All').map(folder => (
                <option key={folder} value={folder}>{folder}</option>
              ))}
            </select>
          </div>
        </div>
      </SlideInSheet>

      {/* Preview Sheet */}
      <SlideInSheet
        isOpen={!!previewFile}
        onClose={() => setPreviewFile(null)}
        title={previewFile?.name || ''}
        size="lg"
      >
        {previewFile && (
          <div className="space-y-4">
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              {previewFile.type === 'image' ? (
                <img src={previewFile.url} alt={previewFile.name} className="max-w-full max-h-full object-contain" />
              ) : (
                <div className="flex flex-col items-center">
                  <Folder className="w-24 h-24 text-blue-300" />
                  <span className="text-gray-500 mt-4">Video preview not available</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">File Name:</span>
                <span className="ml-2" style={{ color: 'hsl(var(--foreground))' }}>{previewFile.name}</span>
              </div>
              <div>
                <span className="text-gray-500">Size:</span>
                <span className="ml-2" style={{ color: 'hsl(var(--foreground))' }}>{previewFile.size}</span>
              </div>
              <div>
                <span className="text-gray-500">Dimensions:</span>
                <span className="ml-2" style={{ color: 'hsl(var(--foreground))' }}>{previewFile.dimensions}</span>
              </div>
              <div>
                <span className="text-gray-500">Uploaded:</span>
                <span className="ml-2" style={{ color: 'hsl(var(--foreground))' }}>{previewFile.uploadedAt}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Input
                value={previewFile.url}
                readOnly
                className="text-sm"
              />
              <Button variant="outline" onClick={() => copyUrl(previewFile.url)}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </SlideInSheet>

      {/* Delete Confirmation Sheet */}
      <SlideInSheet
        isOpen={isDeleteSheetOpen}
        onClose={() => setIsDeleteSheetOpen(false)}
        title={t('common.delete')}
        footer={DeleteFooter}
        size="sm"
      >
        <p style={{ color: 'hsl(var(--foreground))' }}>
          {t('common.confirmDelete')} {selectedFiles.length} {t('common.items')}?
        </p>
        <p className="text-sm mt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {t('common.cannotUndo')}
        </p>
      </SlideInSheet>
    </div>
  );
}
