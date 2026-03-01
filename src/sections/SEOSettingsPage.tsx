import { useState } from 'react';
import { 
  Settings, 
  Save, 
  Globe, 
  Search,
  FileText,
  Link,
  CheckCircle,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useTranslation } from 'react-i18next';

interface SEOSettingsPageProps {
  onBack: () => void;
}

export function SEOSettingsPage({ onBack }: SEOSettingsPageProps) {
  const { t } = useTranslation();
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
                <h1 className="text-2xl font-bold">{t('pages.seo.title')}</h1>
                <p className="text-blue-100 text-sm mt-1">{t('pages.seo.subtitle')}</p>
              </div>
            </div>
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

      {/* Main Content */}
      <div className="content-container">
        {showSuccess && (
          <div className="bg-green-100 border border-green-200 rounded-lg p-4 flex items-center text-green-700 mb-6">
            <CheckCircle className="w-5 h-5 mr-2" />
            {t('common.success')}
          </div>
        )}

        <Tabs defaultValue="global" className="space-y-6">
          <TabsList 
            className="border"
            style={{ 
              backgroundColor: 'hsl(var(--card))',
              borderColor: 'hsl(var(--border))' 
            }}
          >
            <TabsTrigger value="global" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              <Globe className="w-4 h-4 mr-2" /> {t('pages.seo.globalSettings')}
            </TabsTrigger>
            <TabsTrigger value="pages" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              <FileText className="w-4 h-4 mr-2" /> {t('pages.seo.pageSEO')}
            </TabsTrigger>
            <TabsTrigger value="advanced" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
              <Settings className="w-4 h-4 mr-2" /> {t('pages.seo.advanced')}
            </TabsTrigger>
          </TabsList>

          {/* Global SEO Settings */}
          <TabsContent value="global" className="space-y-6">
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle className="flex items-center" style={{ color: 'hsl(var(--foreground))' }}>
                  <Globe className="w-5 h-5 mr-2 text-blue-600" />
                  {t('pages.seo.globalSettings')}
                </CardTitle>
                <CardDescription style={{ color: 'hsl(var(--muted-foreground))' }}>
                  These settings apply to your entire website.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>{t('pages.seo.siteTitle')}</Label>
                  <Input defaultValue="FastWin Media - OOH Advertising Cambodia" />
                  <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>This appears in browser tabs and search results.</p>
                </div>

                <div className="space-y-2">
                  <Label>{t('pages.seo.siteDescription')}</Label>
                  <textarea
                    defaultValue="Cambodia's leading out-of-home advertising company. Billboard, transit, and outdoor media solutions."
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[80px]"
                    style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                  />
                  <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Maximum 160 characters recommended for search engines.</p>
                </div>

                <div className="space-y-2">
                  <Label>{t('pages.seo.keywords')}</Label>
                  <textarea
                    defaultValue="billboard advertising, OOH, outdoor media, Cambodia, Phnom Penh, bus branding, transit advertising"
                    className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[60px]"
                    style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                  />
                  <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Comma-separated list of relevant keywords.</p>
                </div>

                <div className="space-y-2">
                  <Label>{t('pages.seo.author')}</Label>
                  <Input defaultValue="FastWin Media Co., Ltd." />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{t('pages.seo.favicon')}</Label>
                    <Input defaultValue="/favicon.ico" />
                  </div>
                  <div className="space-y-2">
                    <Label>{t('pages.seo.ogImage')}</Label>
                    <Input defaultValue="/images/og-image.jpg" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle style={{ color: 'hsl(var(--foreground))' }}>Social Media</CardTitle>
                <CardDescription style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Configure social media integration.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label>Twitter Handle</Label>
                  <Input placeholder="@username" defaultValue="@fastwinmedia" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Page SEO */}
          <TabsContent value="pages" className="space-y-6">
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle className="flex items-center" style={{ color: 'hsl(var(--foreground))' }}>
                  <FileText className="w-5 h-5 mr-2 text-blue-600" />
                  {t('pages.seo.pageSEO')}
                </CardTitle>
                <CardDescription style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Customize SEO settings for individual pages.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { name: 'Homepage', url: '/', title: 'FastWin Media - Leading OOH Advertising in Cambodia' },
                    { name: 'About Us', url: '/about', title: 'About FastWin Media - OOH Advertising Experts' },
                    { name: 'Services', url: '/services', title: 'Our Services - Billboard & Transit Advertising' },
                    { name: 'Contact', url: '/contact', title: 'Contact Us - FastWin Media' }
                  ].map((page, index) => (
                    <div 
                      key={index} 
                      className="p-4 rounded-lg border space-y-4"
                      style={{ 
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))' 
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Badge className="bg-blue-100 text-blue-700">{page.name}</Badge>
                          <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{page.url}</span>
                        </div>
                        <Badge variant="outline" className="border-green-300 text-green-700">
                          <CheckCircle className="w-3 h-3 mr-1" /> Optimized
                        </Badge>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <Label className="text-xs">Page Title</Label>
                          <Input defaultValue={page.title} className="mt-1" />
                        </div>
                        <div>
                          <Label className="text-xs">Meta Description</Label>
                          <textarea
                            defaultValue="Page description for search engines..."
                            className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 mt-1 min-h-[60px]"
                            style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advanced Settings */}
          <TabsContent value="advanced" className="space-y-6">
            <Card style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <CardHeader>
                <CardTitle className="flex items-center" style={{ color: 'hsl(var(--foreground))' }}>
                  <Settings className="w-5 h-5 mr-2 text-blue-600" />
                  {t('pages.seo.advanced')}
                </CardTitle>
                <CardDescription style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Configure advanced SEO and analytics options.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Google Analytics ID</Label>
                  <Input placeholder="GA-XXXXXXXXX or G-XXXXXXXXX" defaultValue="G-XXXXXXXXX" />
                  <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Enter your Google Analytics tracking ID.</p>
                </div>

                <div className="space-y-4">
                  <div 
                    className="flex items-center justify-between p-4 rounded-lg border"
                    style={{ 
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))' 
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <Link className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>XML Sitemap</p>
                        <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>Automatically generate sitemap.xml</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div 
                    className="flex items-center justify-between p-4 rounded-lg border"
                    style={{ 
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))' 
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <Search className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>Robots.txt</p>
                        <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>Allow search engine indexing</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-yellow-800 dark:text-yellow-200 font-medium">SEO Best Practices</p>
                    <ul className="text-gray-600 dark:text-gray-400 text-sm mt-2 space-y-1">
                      <li>• Keep page titles under 60 characters</li>
                      <li>• Meta descriptions should be 150-160 characters</li>
                      <li>• Use relevant keywords naturally in content</li>
                      <li>• Ensure all images have alt text</li>
                    </ul>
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
