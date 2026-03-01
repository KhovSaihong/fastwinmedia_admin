import { 
  LayoutDashboard, 
  Home, 
  Info,
  LayoutGrid,
  Printer,
  Calendar,
  Mail,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

type Page = 'dashboard' | 'homepage' | 'slideshow' | 'clients' | 'news' | 'about' | 'aboutBanner' | 'ourHistory' | 'ceoProfile' | 'ourTeam' | 'oohMedia' | 'cityBus' | 'tukTuk' | 'billboard' | 'adsBox' | 'led' | 'wetMarket' | 'productPrinting' | 'materialsRenting' | 'premiumItem' | 'mediaPlanning' | 'sellingPoints' | 'coverage' | 'contact' | 'message' | 'contactInfo' | 'location' | 'extraLogo' | 'extraFooter';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const menuItems = [
  { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'homepage' as Page, label: 'Home', icon: Home },
  { id: 'about' as Page, label: 'About', icon: Info },
  { id: 'oohMedia' as Page, label: 'OOH Media', icon: LayoutGrid },
  { id: 'productPrinting' as Page, label: 'Product Printing', icon: Printer },
  { id: 'mediaPlanning' as Page, label: 'Media Planning', icon: Calendar },
  { id: 'contact' as Page, label: 'Contact', icon: Mail },
];

export function Sidebar({ currentPage, onPageChange, isCollapsed, onToggleCollapse }: SidebarProps) {
  return (
    <div 
      className={`fixed left-0 top-0 h-full bg-card/90 backdrop-blur-xl border-r border-blue-500/20 transition-all duration-300 z-50 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-blue-500/20">
        {!isCollapsed && (
          <div className="nav-logo-wrap">
            <img 
              src="/src/components/ui/image.png" 
              alt="FastWin Logo" 
              className="nav-logo h-12 w-auto"
            />
          </div>
        )}
        {isCollapsed && (
          <div className="nav-logo-wrap w-10 h-10 flex items-center justify-center mx-auto">
            <img 
              src="/src/components/ui/image.png" 
              alt="FastWin Logo" 
              className="nav-logo h-8 w-auto"
            />
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className={`text-gray-400 hover:text-white transition-colors ${isCollapsed ? 'absolute -right-3 top-16 bg-card border border-blue-500/20 rounded-full p-1' : ''}`}
        >
          {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-500/20 text-blue-400 border-r-2 border-blue-500' 
                  : 'text-gray-400 hover:bg-blue-500/10 hover:text-gray-200'
              } ${isCollapsed ? 'justify-center' : ''}`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'group-hover:text-gray-200'}`} />
              {!isCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      {!isCollapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-500/20">
          <div className="bg-blue-500/10 rounded-lg p-3">
            <p className="text-xs text-blue-300 mb-1">CMS Version</p>
            <p className="text-sm font-semibold text-white">v2.0.0</p>
          </div>
        </div>
      )}
    </div>
  );
}
