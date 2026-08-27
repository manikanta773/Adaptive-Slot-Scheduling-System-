import { Outlet, Link, useLocation } from 'react-router';
import { Home, Calendar, CheckSquare, Award, User, Settings } from 'lucide-react';
import PortalHeader from '../components/PortalHeader';
import { cn } from '../lib/utils';

export default function StudentLayout() {
  const location = useLocation();

  const menuItems = [
    { path: '/student', label: 'Home', icon: Home, exact: true },
    { path: '/student/events', label: 'Browse Events', icon: Calendar },
    { path: '/student/registrations', label: 'My Registrations', icon: CheckSquare },
    { path: '/student/certificates', label: 'Certificates', icon: Award },
    { path: '/student/profile', label: 'Profile', icon: User },
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar - FIXED FOR STUDENT PORTAL */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="text-xs uppercase text-gray-500 mb-1">Portal</div>
          <div className="text-xl text-[#8E24AA]">Student Portal</div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  active 
                    ? "bg-[#8E24AA] text-white" 
                    : "text-gray-700 hover:bg-gray-100"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">Event Participation</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64">
        <PortalHeader portalName="Student Portal" portalLabel="My Dashboard" />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
