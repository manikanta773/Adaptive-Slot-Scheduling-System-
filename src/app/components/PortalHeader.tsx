import { Bell, LogOut, User } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import institutionLogo from '../../assets/3f598f55a62c15d4d9da718fc09609815226c736.png';

interface PortalHeaderProps {
  portalName: string;
  portalLabel: string;
}

export default function PortalHeader({ portalName, portalLabel }: PortalHeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img 
            src={institutionLogo} 
            alt="MLRIT-ASSS" 
            className="h-12 object-contain"
          />
          <div>
            <div className="text-sm text-gray-500">{portalLabel}</div>
            <div className="text-xl">{portalName}</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-96 overflow-y-auto">
                <div className="p-3 hover:bg-gray-50 cursor-pointer border-b">
                  <div className="text-sm mb-1">New event approval request</div>
                  <div className="text-xs text-gray-500">5 minutes ago</div>
                </div>
                <div className="p-3 hover:bg-gray-50 cursor-pointer border-b">
                  <div className="text-sm mb-1">Payment received for AI Workshop</div>
                  <div className="text-xs text-gray-500">1 hour ago</div>
                </div>
                <div className="p-3 hover:bg-gray-50 cursor-pointer">
                  <div className="text-sm mb-1">Resource booking conflict detected</div>
                  <div className="text-xs text-gray-500">2 hours ago</div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2">
                <div className="w-8 h-8 bg-[#2F5DAB] rounded-full flex items-center justify-center text-white">
                  <User className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-sm">{user?.name}</div>
                  <div className="text-xs text-gray-500 capitalize">{user?.role?.replace('-', ' ')}</div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
