import { 
  Home, 
  Info,
  LayoutGrid,
  Printer,
  Calendar,
  Mail,
  ArrowRight,
  Images,
  Users,
  Newspaper,
  Image as ImageIcon,
  BookOpen,
  User,
  Bus,
  Car,
  PanelTop,
  Package,
  Monitor,
  Store,
  Star,
  Target,
  Briefcase,
  MessageCircle,
  Phone,
  MapPin,
  PanelBottom
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

type Page = 'dashboard' | 'homepage' | 'slideshow' | 'clients' | 'news' | 'about' | 'aboutBanner' | 'ourHistory' | 'ceoProfile' | 'ourTeam' | 'oohMedia' | 'cityBus' | 'tukTuk' | 'billboard' | 'adsBox' | 'led' | 'wetMarket' | 'productPrinting' | 'materialsRenting' | 'premiumItem' | 'mediaPlanning' | 'sellingPoints' | 'coverage' | 'contact' | 'message' | 'contactInfo' | 'location' | 'extraLogo' | 'extraFooter';

export type SheetOverlayType = 'banner' | 'ourHistory' | 'ceoProfile' | 'message' | 'contactInfo' | 'location';

interface DashboardProps {
  onPageChange: (page: Page) => void;
  onOpenSheet?: (type: SheetOverlayType) => void;
}

export function Dashboard({ onPageChange, onOpenSheet }: DashboardProps) {
  const { t } = useTranslation();

  const sections = [
    { key: 'home', title: t('dashboard.sections.home'), modules: [
      { id: 'slideshow' as Page, label: t('dashboard.labels.slideshow'), icon: Images },
      { id: 'clients' as Page, label: t('dashboard.labels.clients'), icon: Users },
      { id: 'news' as Page, label: t('dashboard.labels.news'), icon: Newspaper },
    ] },
    { key: 'about', title: t('dashboard.sections.about'), modules: [
      { id: 'aboutBanner' as Page, label: t('dashboard.labels.banner'), icon: ImageIcon },
      { id: 'ourHistory' as Page, label: t('dashboard.labels.ourHistory'), icon: BookOpen },
      { id: 'ceoProfile' as Page, label: t('dashboard.labels.ceoProfile'), icon: User },
      { id: 'ourTeam' as Page, label: t('dashboard.labels.ourTeam'), icon: Users },
    ] },
    { key: 'oohMedia', title: t('dashboard.sections.oohMedia'), modules: [
      { id: 'cityBus' as Page, label: t('dashboard.labels.cityBus'), icon: Bus },
      { id: 'tukTuk' as Page, label: t('dashboard.labels.tukTuk'), icon: Car },
      { id: 'billboard' as Page, label: t('dashboard.labels.billboard'), icon: PanelTop },
      { id: 'adsBox' as Page, label: t('dashboard.labels.adsBox'), icon: Package },
      { id: 'led' as Page, label: t('dashboard.labels.led'), icon: Monitor },
      { id: 'wetMarket' as Page, label: t('dashboard.labels.wetMarket'), icon: Store },
    ] },
    { key: 'productPrinting', title: t('dashboard.sections.productPrinting'), modules: [
      { id: 'materialsRenting' as Page, label: t('dashboard.labels.materialsRenting'), icon: Package },
      { id: 'premiumItem' as Page, label: t('dashboard.labels.premiumItem'), icon: Star },
    ] },
    { key: 'mediaPlanning', title: t('dashboard.sections.mediaPlanning'), modules: [
      { id: 'sellingPoints' as Page, label: t('dashboard.labels.sellingPoints'), icon: Target },
      { id: 'coverage' as Page, label: t('dashboard.labels.coverage'), icon: Briefcase },
    ] },
    { key: 'contact', title: t('dashboard.sections.contact'), modules: [
      { id: 'message' as Page, label: t('dashboard.labels.message'), icon: MessageCircle },
      { id: 'contactInfo' as Page, label: t('dashboard.labels.contactInfo'), icon: Phone },
      { id: 'location' as Page, label: t('dashboard.labels.location'), icon: MapPin },
    ] },
    { key: 'extra', title: t('dashboard.sections.extra'), modules: [
      { id: 'extraLogo' as Page, label: t('dashboard.labels.logo'), icon: ImageIcon },
      { id: 'extraFooter' as Page, label: t('dashboard.labels.footer'), icon: PanelBottom },
    ] },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(var(--background))' }}>
      {/* Profile Banner */}
      <div className="profile-banner">
        <div className="content-container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              {/* Profile Avatar */}
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-white/30">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-blue-700">A</span>
                </div>
              </div>
              
              {/* Profile Info */}
              <div>
                <h2 className="text-2xl font-bold text-white">Admin User</h2>
                <p className="text-blue-200 text-sm mt-0.5">{t('app.name')} Co., Ltd.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm"
              >
                <Mail className="w-4 h-4 mr-2" />
                {t('dashboard.messages')}
              </Button>
              <Button 
                variant="secondary" 
                className="bg-white text-blue-700 hover:bg-blue-50"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                {t('dashboard.viewSite')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-container space-y-10">
        {/* Quick Overview */}
        <section 
          className="rounded-xl border p-6"
          style={{ 
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))' 
          }}
        >
          <h3 
            className="text-lg font-semibold mb-4"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            {t('dashboard.quickOverview')}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-700">8</div>
              <div className="text-sm mt-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {t('dashboard.activeServices')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">24</div>
              <div className="text-sm mt-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {t('dashboard.totalCampaigns')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">16</div>
              <div className="text-sm mt-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {t('dashboard.publishedArticles')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">12.5K</div>
              <div className="text-sm mt-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {t('dashboard.totalViews')}
              </div>
            </div>
          </div>
        </section>

        {/* Section groups */}
        {sections.map((section) => (
          <section key={section.key}>
            <h3 className="section-title">{section.title}</h3>
            <div className="flex flex-wrap items-stretch gap-3">
              {section.modules.map((module) => {
                const Icon = module.icon;
                return (
                  <div
                    key={module.id}
                    className="icon-card"
                    onClick={() => {
                      if (module.id === 'aboutBanner' && onOpenSheet) {
                        onOpenSheet('banner');
                        return;
                      }
                      if (module.id === 'ourHistory' && onOpenSheet) {
                        onOpenSheet('ourHistory');
                        return;
                      }
                      if (module.id === 'ceoProfile' && onOpenSheet) {
                        onOpenSheet('ceoProfile');
                        return;
                      }
                      if (module.id === 'message' && onOpenSheet) {
                        onOpenSheet('message');
                        return;
                      }
                      if (module.id === 'contactInfo' && onOpenSheet) {
                        onOpenSheet('contactInfo');
                        return;
                      }
                      if (module.id === 'location' && onOpenSheet) {
                        onOpenSheet('location');
                        return;
                      }
                      onPageChange(module.id);
                    }}
                  >
                    <div className="icon-wrapper">
                      <Icon />
                    </div>
                    <span className="card-label">{module.label}</span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
