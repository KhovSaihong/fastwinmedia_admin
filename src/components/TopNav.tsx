import { User, LogOut, ChevronDown, Moon, Sun, Maximize2, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logoImage from '@/assets/white_logo.png';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from 'react-i18next';

interface TopNavProps {
  onLogout: () => void;
}

export function TopNav({ onLogout }: TopNavProps) {
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="top-nav">
      {/* Logo Section */}
      <div className="flex items-center space-x-3">
        <div className="nav-logo-wrap">
          <img 
            src={logoImage} 
            alt="FastWin Logo" 
            className="nav-logo h-12"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-2">
        {/* Theme Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme}
          className="hover:bg-gray-100 dark:hover:bg-gray-800"
          style={{ color: 'hsl(var(--muted-foreground))' }}
          title={t('theme.toggle')}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>

        {/* Language Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="hover:bg-gray-100 dark:hover:bg-gray-800"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              <Globe className="w-4 h-4 mr-2" />
              <span className="mr-2 text-sm uppercase">{i18n.language}</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" style={{ backgroundColor: 'hsl(var(--card))' }}>
            <DropdownMenuLabel style={{ color: 'hsl(var(--card-foreground))' }}>
              {t('language.select')}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => changeLanguage('en')} className="cursor-pointer">
              <span className={i18n.language === 'en' ? 'font-semibold text-blue-600' : ''}>
                {t('language.en')}
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => changeLanguage('kh')} className="cursor-pointer">
              <span className={i18n.language === 'kh' ? 'font-semibold text-blue-600' : ''}>
                {t('language.kh')}
              </span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Fullscreen */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="hover:bg-gray-100 dark:hover:bg-gray-800"
          style={{ color: 'hsl(var(--muted-foreground))' }}
        >
          <Maximize2 className="w-5 h-5" />
        </Button>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <ChevronDown className="w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48" style={{ backgroundColor: 'hsl(var(--card))' }}>
            <DropdownMenuLabel style={{ color: 'hsl(var(--card-foreground))' }}>
              {t('auth.login')}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer" style={{ color: 'hsl(var(--card-foreground))' }}>
              <User className="w-4 h-4 mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={onLogout}
              className="text-red-600 cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {t('auth.logout')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
