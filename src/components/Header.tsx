import { Bell, Search, User, LogOut, ChevronDown, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  onLogout: () => void;
}

export function Header({ onLogout }: HeaderProps) {
  return (
    <header className="h-16 bg-card/80 backdrop-blur-xl border-b border-blue-500/20 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search content, campaigns, services..."
            className="pl-10 bg-background/50 border-blue-500/20 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-gray-500 w-full"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Language Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-blue-500/10">
              <span className="mr-2">EN</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-card border-blue-500/20">
            <DropdownMenuItem className="text-white hover:bg-blue-500/20 cursor-pointer">
              English
            </DropdownMenuItem>
            <DropdownMenuItem className="text-white hover:bg-blue-500/20 cursor-pointer">
              Khmer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative text-gray-300 hover:text-white hover:bg-blue-500/10">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 bg-card border-blue-500/20">
            <DropdownMenuLabel className="text-white">Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-blue-500/20" />
            <div className="max-h-64 overflow-auto">
              <DropdownMenuItem className="flex flex-col items-start py-3 cursor-pointer hover:bg-blue-500/10">
                <span className="text-sm text-white font-medium">New campaign published</span>
                <span className="text-xs text-gray-400 mt-1">Billboard Campaign - Phnom Penh</span>
                <span className="text-xs text-blue-400 mt-1">2 minutes ago</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start py-3 cursor-pointer hover:bg-blue-500/10">
                <span className="text-sm text-white font-medium">Article approved</span>
                <span className="text-xs text-gray-400 mt-1">OOH Advertising Trends 2025</span>
                <span className="text-xs text-blue-400 mt-1">1 hour ago</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start py-3 cursor-pointer hover:bg-blue-500/10">
                <span className="text-sm text-white font-medium">System update completed</span>
                <span className="text-xs text-gray-400 mt-1">CMS v2.0.0 is now live</span>
                <span className="text-xs text-blue-400 mt-1">3 hours ago</span>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-3 hover:bg-blue-500/10">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium text-white">Admin User</p>
                <p className="text-xs text-gray-400">Super Admin</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-card border-blue-500/20">
            <DropdownMenuLabel className="text-white">My Account</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-blue-500/20" />
            <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-blue-500/20 cursor-pointer">
              <User className="w-4 h-4 mr-2" />
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-blue-500/20 cursor-pointer">
              <Settings className="w-4 h-4 mr-2" />
              Account Preferences
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-blue-500/20" />
            <DropdownMenuItem 
              onClick={onLogout}
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
