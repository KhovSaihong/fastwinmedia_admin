import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  MoreVertical,
  Image as ImageIcon,
  MapPin,
  Calendar,
  CheckCircle,
  Filter,
  ArrowLeft,
  Save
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

interface Campaign {
  id: number;
  title: string;
  client: string;
  location: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'upcoming';
  type: string;
}

const initialCampaigns: Campaign[] = [
  {
    id: 1,
    title: 'Phnom Penh Central Billboard',
    client: 'Coca-Cola Cambodia',
    location: 'Monivong Blvd, Phnom Penh',
    startDate: '2025-01-15',
    endDate: '2025-03-15',
    status: 'active',
    type: 'Billboard'
  },
  {
    id: 2,
    title: 'City Bus Branding Campaign',
    client: 'Smart Axiata',
    location: 'Multiple Routes, Phnom Penh',
    startDate: '2025-02-01',
    endDate: '2025-04-30',
    status: 'upcoming',
    type: 'Bus Branding'
  },
  {
    id: 3,
    title: 'Bus Shelter Advertising',
    client: 'Samsung Cambodia',
    location: '15 Locations, Phnom Penh',
    startDate: '2024-11-01',
    endDate: '2025-01-31',
    status: 'completed',
    type: 'Bus Shelter'
  },
  {
    id: 4,
    title: 'Tuk-Tuk Advertising Network',
    client: 'Grab Cambodia',
    location: 'Phnom Penh & Siem Reap',
    startDate: '2025-01-01',
    endDate: '2025-06-30',
    status: 'active',
    type: 'Transit Media'
  },
  {
    id: 5,
    title: 'Airport Road Billboard',
    client: 'ANZ Royal Bank',
    location: 'Airport Road, Phnom Penh',
    startDate: '2025-02-15',
    endDate: '2025-05-15',
    status: 'upcoming',
    type: 'Billboard'
  },
  {
    id: 6,
    title: 'Riverside Promenade Campaign',
    client: 'Heineken Cambodia',
    location: 'Sisowath Quay, Phnom Penh',
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    status: 'active',
    type: 'Outdoor Display'
  }
];

interface CampaignsPageProps {
  onBack: () => void;
}

export function CampaignsPage({ onBack }: CampaignsPageProps) {
  const { t } = useTranslation();
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
  const [isDeleteSheetOpen, setIsDeleteSheetOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [newCampaign, setNewCampaign] = useState<Partial<Campaign>>({
    title: '',
    client: '',
    location: '',
    status: 'upcoming',
    type: 'Billboard'
  });

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         campaign.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1" /> {t('common.active')}</Badge>;
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-700"><CheckCircle className="w-3 h-3 mr-1" /> {t('common.published')}</Badge>;
      case 'upcoming':
        return <Badge className="bg-yellow-100 text-yellow-700"><Calendar className="w-3 h-3 mr-1" /> {t('common.draft')}</Badge>;
      default:
        return null;
    }
  };

  const handleAddCampaign = () => {
    if (newCampaign.title && newCampaign.client) {
      const campaign: Campaign = {
        id: campaigns.length + 1,
        title: newCampaign.title,
        client: newCampaign.client,
        location: newCampaign.location || '',
        startDate: newCampaign.startDate || new Date().toISOString().split('T')[0],
        endDate: newCampaign.endDate || new Date().toISOString().split('T')[0],
        status: newCampaign.status as 'active' | 'completed' | 'upcoming',
        type: newCampaign.type || 'Billboard'
      };
      setCampaigns([...campaigns, campaign]);
      setNewCampaign({ title: '', client: '', location: '', status: 'upcoming', type: 'Billboard' });
      setIsAddSheetOpen(false);
    }
  };

  const handleEditCampaign = () => {
    if (selectedCampaign) {
      setCampaigns(campaigns.map(c => c.id === selectedCampaign.id ? selectedCampaign : c));
      setIsEditSheetOpen(false);
      setSelectedCampaign(null);
    }
  };

  const handleDeleteCampaign = () => {
    if (selectedCampaign) {
      setCampaigns(campaigns.filter(c => c.id !== selectedCampaign.id));
      setIsDeleteSheetOpen(false);
      setSelectedCampaign(null);
    }
  };

  const AddCampaignFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsAddSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleAddCampaign} className="bg-blue-700 hover:bg-blue-800">
        <Save className="w-4 h-4 mr-2" />
        {t('common.add')}
      </Button>
    </div>
  );

  const EditCampaignFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsEditSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleEditCampaign} className="bg-blue-700 hover:bg-blue-800">
        <Save className="w-4 h-4 mr-2" />
        {t('common.save')}
      </Button>
    </div>
  );

  const DeleteCampaignFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsDeleteSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleDeleteCampaign} variant="destructive">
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
                <h1 className="text-2xl font-bold">{t('pages.campaigns.title')}</h1>
                <p className="text-blue-100 text-sm mt-1">{t('pages.campaigns.subtitle')}</p>
              </div>
            </div>
            <Button 
              onClick={() => setIsAddSheetOpen(true)}
              className="bg-white text-blue-700 hover:bg-blue-50"
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('pages.campaigns.addCampaign')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-container">
        {/* Search and Filter */}
        <Card 
          className="mb-6"
          style={{ 
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))' 
          }}
        >
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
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
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 text-sm"
                  style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                >
                  <option value="all">{t('common.all')}</option>
                  <option value="active">{t('common.active')}</option>
                  <option value="upcoming">{t('common.draft')}</option>
                  <option value="completed">{t('common.published')}</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCampaigns.map((campaign) => (
            <Card 
              key={campaign.id} 
              className="card-hover overflow-hidden"
              style={{ 
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))' 
              }}
            >
              <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                <ImageIcon className="w-12 h-12 text-blue-300" />
              </div>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold line-clamp-1" style={{ color: 'hsl(var(--foreground))' }}>{campaign.title}</h3>
                    <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{campaign.client}</p>
                  </div>
                  {getStatusBadge(campaign.status)}
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                    <span className="line-clamp-1">{campaign.location}</span>
                  </div>
                  <div className="flex items-center text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                    <span>{campaign.startDate} - {campaign.endDate}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
                  <Badge variant="outline" className="text-blue-600 border-blue-200">
                    {campaign.type}
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" style={{ backgroundColor: 'hsl(var(--card))' }}>
                      <DropdownMenuItem onClick={() => { setSelectedCampaign(campaign); setIsEditSheetOpen(true); }}>
                        <Edit2 className="w-4 h-4 mr-2" /> {t('common.edit')}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" /> {t('common.preview')}
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => { setSelectedCampaign(campaign); setIsDeleteSheetOpen(true); }}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> {t('common.delete')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Campaign Sheet */}
      <SlideInSheet
        isOpen={isAddSheetOpen}
        onClose={() => setIsAddSheetOpen(false)}
        title={t('pages.campaigns.addCampaign')}
        footer={AddCampaignFooter}
        size="lg"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>{t('pages.campaigns.campaignTitle')}</Label>
            <Input
              value={newCampaign.title}
              onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
              placeholder="e.g., Phnom Penh Central Billboard"
            />
          </div>
          <div className="space-y-2">
            <Label>{t('pages.campaigns.clientName')}</Label>
            <Input
              value={newCampaign.client}
              onChange={(e) => setNewCampaign({ ...newCampaign, client: e.target.value })}
              placeholder="e.g., Coca-Cola Cambodia"
            />
          </div>
          <div className="space-y-2">
            <Label>{t('pages.campaigns.location')}</Label>
            <Input
              value={newCampaign.location}
              onChange={(e) => setNewCampaign({ ...newCampaign, location: e.target.value })}
              placeholder="e.g., Monivong Blvd, Phnom Penh"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t('pages.campaigns.startDate')}</Label>
              <Input
                type="date"
                value={newCampaign.startDate}
                onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.campaigns.endDate')}</Label>
              <Input
                type="date"
                value={newCampaign.endDate}
                onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t('pages.campaigns.campaignType')}</Label>
              <select
                value={newCampaign.type}
                onChange={(e) => setNewCampaign({ ...newCampaign, type: e.target.value })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              >
                <option value="Billboard">Billboard</option>
                <option value="Bus Branding">Bus Branding</option>
                <option value="Bus Shelter">Bus Shelter</option>
                <option value="Transit Media">Transit Media</option>
                <option value="Outdoor Display">Outdoor Display</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>{t('common.status')}</Label>
              <select
                value={newCampaign.status}
                onChange={(e) => setNewCampaign({ ...newCampaign, status: e.target.value as 'active' | 'completed' | 'upcoming' })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              >
                <option value="upcoming">{t('common.draft')}</option>
                <option value="active">{t('common.active')}</option>
                <option value="completed">{t('common.published')}</option>
              </select>
            </div>
          </div>
        </div>
      </SlideInSheet>

      {/* Edit Campaign Sheet */}
      <SlideInSheet
        isOpen={isEditSheetOpen}
        onClose={() => setIsEditSheetOpen(false)}
        title={t('common.edit')}
        footer={EditCampaignFooter}
        size="lg"
      >
        {selectedCampaign && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.campaigns.campaignTitle')}</Label>
              <Input
                value={selectedCampaign.title}
                onChange={(e) => setSelectedCampaign({ ...selectedCampaign, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.campaigns.clientName')}</Label>
              <Input
                value={selectedCampaign.client}
                onChange={(e) => setSelectedCampaign({ ...selectedCampaign, client: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.campaigns.location')}</Label>
              <Input
                value={selectedCampaign.location}
                onChange={(e) => setSelectedCampaign({ ...selectedCampaign, location: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('common.status')}</Label>
              <select
                value={selectedCampaign.status}
                onChange={(e) => setSelectedCampaign({ ...selectedCampaign, status: e.target.value as 'active' | 'completed' | 'upcoming' })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              >
                <option value="upcoming">{t('common.draft')}</option>
                <option value="active">{t('common.active')}</option>
                <option value="completed">{t('common.published')}</option>
              </select>
            </div>
          </div>
        )}
      </SlideInSheet>

      {/* Delete Confirmation Sheet */}
      <SlideInSheet
        isOpen={isDeleteSheetOpen}
        onClose={() => setIsDeleteSheetOpen(false)}
        title={t('common.delete')}
        footer={DeleteCampaignFooter}
        size="sm"
      >
        <p style={{ color: 'hsl(var(--foreground))' }}>
          {t('common.confirmDelete')} <strong>{selectedCampaign?.title}</strong>?
        </p>
        <p className="text-sm mt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {t('common.cannotUndo')}
        </p>
      </SlideInSheet>
    </div>
  );
}
