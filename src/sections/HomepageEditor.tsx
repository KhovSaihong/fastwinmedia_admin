import { useState } from 'react';
import { 
  Save, 
  Eye, 
  Image as ImageIcon,
  Layout,
  ArrowRight,
  CheckCircle,
  Plus,
  ArrowLeft
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

interface HomepageEditorProps {
  onBack: () => void;
}

export function HomepageEditor({ onBack }: HomepageEditorProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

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
                <h1 className="text-2xl font-bold">{t('pages.homepage.title')}</h1>
                <p className="text-blue-100 text-sm mt-1">{t('pages.homepage.subtitle')}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                <Eye className="w-4 h-4 mr-2" />
                {t('common.preview')}
              </Button>
              <Button 
                onClick={handleSave}
                disabled={isSaving}
                className="bg-white text-blue-700 hover:bg-blue-50"
              >
                {isSaving ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {t('common.saving')}
                  </span>
                ) : (
                  <><Save className="w-4 h-4 mr-2" /> {t('common.save')}</>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-container">
        {showSuccess && (
          <div className="bg-green-100 border border-green-200 rounded-lg p-4 flex items-center text-green-700 mb-6">
            <CheckCircle className="w-5 h-5 mr-2" />
            {t('common.success')}
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList 
            className="border"
            style={{ 
              backgroundColor: 'hsl(var(--card))',
              borderColor: 'hsl(var(--border))' 
            }}
          >
            <TabsTrigger value="hero" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              <Layout className="w-4 h-4 mr-2" /> {t('pages.homepage.heroSection')}
            </TabsTrigger>
            <TabsTrigger value="features" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              {t('pages.homepage.features')}
            </TabsTrigger>
            <TabsTrigger value="services" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              {t('pages.homepage.servicesPreview')}
            </TabsTrigger>
            <TabsTrigger value="stats" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              {t('pages.homepage.statsSection')}
            </TabsTrigger>
          </TabsList>

          {/* Hero Section Editor */}
          <TabsContent value="hero" className="space-y-6">
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle style={{ color: 'hsl(var(--foreground))' }}>{t('pages.homepage.heroSection')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>{t('pages.homepage.heroTitle')}</Label>
                  <Input defaultValue="Cambodia's Leading OOH Media Partner" />
                </div>
                <div className="space-y-2">
                  <Label>{t('pages.homepage.heroSubtitle')}</Label>
                  <textarea
                    defaultValue="Strategic billboard, transit, and outdoor advertising solutions that put your brand in the spotlight"
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[80px]"
                    style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{t('pages.homepage.ctaButton')}</Label>
                    <Input defaultValue="Explore Our Services" />
                  </div>
                  <div className="space-y-2">
                    <Label>{t('pages.homepage.ctaLink')}</Label>
                    <Input defaultValue="/services" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>{t('pages.homepage.backgroundImage')}</Label>
                  <div className="flex items-center space-x-4">
                    <div className="w-32 h-20 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                      <ImageIcon className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <Input placeholder="Image URL or path" />
                      <p className="text-xs text-gray-500 mt-1">Recommended size: 1920x1080px</p>
                    </div>
                    <Button variant="outline">
                      {t('common.upload')}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle className="flex items-center" style={{ color: 'hsl(var(--foreground))' }}>
                  <Eye className="w-4 h-4 mr-2" /> {t('common.preview')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative h-64 bg-gradient-to-br from-blue-800 to-blue-600 rounded-lg flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920')] bg-cover bg-center opacity-30"></div>
                  <div className="relative z-10 text-center px-8">
                    <h2 className="text-3xl font-bold text-white mb-3">Cambodia's Leading OOH Media Partner</h2>
                    <p className="text-blue-100 mb-6 max-w-xl">Strategic billboard, transit, and outdoor advertising solutions</p>
                    <Button className="bg-white text-blue-700 hover:bg-blue-50">
                      Explore Our Services <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Features Section Editor */}
          <TabsContent value="features" className="space-y-6">
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle style={{ color: 'hsl(var(--foreground))' }}>{t('pages.homepage.features')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Section Title</Label>
                  <Input defaultValue="Why Choose FastWin Media?" />
                </div>
                <div className="space-y-2">
                  <Label>Section Description</Label>
                  <textarea
                    defaultValue="With over a decade of experience in out-of-home advertising, we deliver results that matter."
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[80px]"
                    style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                  />
                </div>
                <div className="space-y-3">
                  <Label>Feature Points</Label>
                  {['Prime locations across Cambodia', 'End-to-end campaign management', 'High-quality printing services', 'Measurable ROI and analytics'].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Badge className="bg-blue-100 text-blue-700">{index + 1}</Badge>
                      <Input defaultValue={feature} className="flex-1" />
                      <Button variant="ghost" size="sm" className="text-red-600">
                        Remove
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" /> Add Feature
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Preview Editor */}
          <TabsContent value="services" className="space-y-6">
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle style={{ color: 'hsl(var(--foreground))' }}>{t('pages.homepage.servicesPreview')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Billboard Advertising', visible: true },
                    { name: 'Bus Branding', visible: true },
                    { name: 'Transit Media', visible: false }
                  ].map((service, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-4 rounded-lg border"
                      style={{ 
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))' 
                      }}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <ImageIcon className="w-6 h-6 text-blue-700" />
                        </div>
                        <div>
                          <h4 className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>{service.name}</h4>
                          <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                            {service.visible ? 'Shown on homepage' : 'Hidden on homepage'}
                          </p>
                        </div>
                      </div>
                      <Badge className={service.visible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                        {service.visible ? 'Visible' : 'Hidden'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stats Section Editor */}
          <TabsContent value="stats" className="space-y-6">
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle style={{ color: 'hsl(var(--foreground))' }}>{t('pages.homepage.statsSection')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label>Billboards</Label>
                    <Input defaultValue="150+" />
                  </div>
                  <div className="space-y-2">
                    <Label>Happy Clients</Label>
                    <Input defaultValue="500+" />
                  </div>
                  <div className="space-y-2">
                    <Label>Cities Covered</Label>
                    <Input defaultValue="5" />
                  </div>
                  <div className="space-y-2">
                    <Label>Years Experience</Label>
                    <Input defaultValue="10+" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
