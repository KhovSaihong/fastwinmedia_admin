import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  MoreVertical,
  Briefcase,
  CheckCircle,
  XCircle,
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

interface Service {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  order: number;
}

const initialServices: Service[] = [
  {
    id: 1,
    name: 'Billboard Advertising',
    description: 'Strategic billboard placements across prime locations in Cambodia',
    status: 'active',
    order: 1
  },
  {
    id: 2,
    name: 'Public Transportation Ads',
    description: 'Advertise on buses, tuk-tuks, and other public transport',
    status: 'active',
    order: 2
  },
  {
    id: 3,
    name: 'Bus Shelter Advertising',
    description: 'Eye-catching displays at high-traffic bus shelter locations',
    status: 'active',
    order: 3
  },
  {
    id: 4,
    name: 'City Bus Branding',
    description: 'Full and partial bus wraps for maximum brand visibility',
    status: 'active',
    order: 4
  },
  {
    id: 5,
    name: 'Transit Media Placements',
    description: 'Targeted advertising in transit hubs and stations',
    status: 'inactive',
    order: 5
  },
  {
    id: 6,
    name: 'Outdoor Campaign Execution',
    description: 'End-to-end campaign management and execution',
    status: 'active',
    order: 6
  },
  {
    id: 7,
    name: 'Media Printing Services',
    description: 'High-quality large format printing for all OOH materials',
    status: 'active',
    order: 7
  },
  {
    id: 8,
    name: 'Campaign Consultation',
    description: 'Expert advice on OOH strategy and planning',
    status: 'inactive',
    order: 8
  }
];

interface ServicesPageProps {
  onBack: () => void;
}

export function ServicesPage({ onBack }: ServicesPageProps) {
  const { t } = useTranslation();
  const [services, setServices] = useState<Service[]>(initialServices);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
  const [isDeleteSheetOpen, setIsDeleteSheetOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [newService, setNewService] = useState<Partial<Service>>({
    name: '',
    description: '',
    status: 'active'
  });

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddService = () => {
    if (newService.name && newService.description) {
      const service: Service = {
        id: services.length + 1,
        name: newService.name,
        description: newService.description,
        status: newService.status as 'active' | 'inactive',
        order: services.length + 1
      };
      setServices([...services, service]);
      setNewService({ name: '', description: '', status: 'active' });
      setIsAddSheetOpen(false);
    }
  };

  const handleEditService = () => {
    if (selectedService) {
      setServices(services.map(s => s.id === selectedService.id ? selectedService : s));
      setIsEditSheetOpen(false);
      setSelectedService(null);
    }
  };

  const handleDeleteService = () => {
    if (selectedService) {
      setServices(services.filter(s => s.id !== selectedService.id));
      setIsDeleteSheetOpen(false);
      setSelectedService(null);
    }
  };

  const toggleStatus = (id: number) => {
    setServices(services.map(s => 
      s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s
    ));
  };

  const AddServiceFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsAddSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleAddService} className="bg-blue-700 hover:bg-blue-800">
        <Save className="w-4 h-4 mr-2" />
        {t('common.add')}
      </Button>
    </div>
  );

  const EditServiceFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsEditSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleEditService} className="bg-blue-700 hover:bg-blue-800">
        <Save className="w-4 h-4 mr-2" />
        {t('common.save')}
      </Button>
    </div>
  );

  const DeleteServiceFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsDeleteSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleDeleteService} variant="destructive">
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
                <h1 className="text-2xl font-bold">{t('pages.services.title')}</h1>
                <p className="text-blue-100 text-sm mt-1">{t('pages.services.subtitle')}</p>
              </div>
            </div>
            <Button 
              onClick={() => setIsAddSheetOpen(true)}
              className="bg-white text-blue-700 hover:bg-blue-50"
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('pages.services.addService')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-container">
        {/* Search */}
        <Card 
          className="mb-6"
          style={{ 
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))' 
          }}
        >
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
              <Input
                type="text"
                placeholder={t('common.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((service) => (
            <Card 
              key={service.id} 
              className="card-hover"
              style={{ 
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))' 
              }}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-blue-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: 'hsl(var(--foreground))' }}>{service.name}</h3>
                      <Badge 
                        variant="secondary" 
                        className={`mt-1 text-xs ${
                          service.status === 'active' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {service.status === 'active' ? (
                          <><CheckCircle className="w-3 h-3 mr-1" /> {t('common.active')}</>
                        ) : (
                          <><XCircle className="w-3 h-3 mr-1" /> {t('common.inactive')}</>
                        )}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" style={{ backgroundColor: 'hsl(var(--card))' }}>
                      <DropdownMenuItem 
                        onClick={() => { setSelectedService(service); setIsEditSheetOpen(true); }}
                      >
                        <Edit2 className="w-4 h-4 mr-2" /> {t('common.edit')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toggleStatus(service.id)}>
                        {service.status === 'active' ? (
                          <><XCircle className="w-4 h-4 mr-2" /> {t('common.inactive')}</>
                        ) : (
                          <><CheckCircle className="w-4 h-4 mr-2" /> {t('common.active')}</>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => { setSelectedService(service); setIsDeleteSheetOpen(true); }}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> {t('common.delete')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <p className="text-sm mt-3 line-clamp-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {service.description}
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
                  <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Order: {service.order}</span>
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    <Eye className="w-4 h-4 mr-1" /> {t('common.preview')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Service Sheet */}
      <SlideInSheet
        isOpen={isAddSheetOpen}
        onClose={() => setIsAddSheetOpen(false)}
        title={t('pages.services.addService')}
        footer={AddServiceFooter}
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>{t('pages.services.serviceName')}</Label>
            <Input
              value={newService.name}
              onChange={(e) => setNewService({ ...newService, name: e.target.value })}
              placeholder={t('pages.services.placeholder')}
            />
          </div>
          <div className="space-y-2">
            <Label>{t('common.description')}</Label>
            <textarea
              value={newService.description}
              onChange={(e) => setNewService({ ...newService, description: e.target.value })}
              placeholder={t('common.description')}
              className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[80px]"
              style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
            />
          </div>
          <div className="space-y-2">
            <Label>{t('common.status')}</Label>
            <select
              value={newService.status}
              onChange={(e) => setNewService({ ...newService, status: e.target.value as 'active' | 'inactive' })}
              className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
              style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
            >
              <option value="active">{t('common.active')}</option>
              <option value="inactive">{t('common.inactive')}</option>
            </select>
          </div>
        </div>
      </SlideInSheet>

      {/* Edit Service Sheet */}
      <SlideInSheet
        isOpen={isEditSheetOpen}
        onClose={() => setIsEditSheetOpen(false)}
        title={t('common.edit')}
        footer={EditServiceFooter}
      >
        {selectedService && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.services.serviceName')}</Label>
              <Input
                value={selectedService.name}
                onChange={(e) => setSelectedService({ ...selectedService, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('common.description')}</Label>
              <textarea
                value={selectedService.description}
                onChange={(e) => setSelectedService({ ...selectedService, description: e.target.value })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[80px]"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('common.status')}</Label>
              <select
                value={selectedService.status}
                onChange={(e) => setSelectedService({ ...selectedService, status: e.target.value as 'active' | 'inactive' })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              >
                <option value="active">{t('common.active')}</option>
                <option value="inactive">{t('common.inactive')}</option>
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
        footer={DeleteServiceFooter}
        size="sm"
      >
        <p style={{ color: 'hsl(var(--foreground))' }}>
          {t('common.confirmDelete')} <strong>{selectedService?.name}</strong>?
        </p>
        <p className="text-sm mt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {t('common.cannotUndo')}
        </p>
      </SlideInSheet>
    </div>
  );
}
