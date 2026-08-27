import { Outlet, Link, useLocation } from 'react-router';
import { LayoutDashboard, Database, FileText, Settings, BarChart3, Calendar } from 'lucide-react';
import PortalHeader from '../components/PortalHeader';
import { cn } from '../lib/utils';

export default function AdminLayout() {
  const location = useLocation();

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { path: '/admin/analytics', label: 'Analytics & ML', icon: BarChart3 },
    { path: '/admin/slots', label: 'Slots', icon: Calendar },
    { path: '/admin/resources', label: 'Resources', icon: Database },
    { path: '/admin/audit-logs', label: 'Audit Logs', icon: FileText },
    { path: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar - FIXED FOR ADMIN PORTAL */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="text-xs uppercase text-gray-500 mb-1">Portal</div>
          <div className="text-xl text-[#2F5DAB]">Admin Portal</div>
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
                    ? "bg-[#2F5DAB] text-white" 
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
          <div className="text-xs text-gray-500">System & Data Management</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64">
        <PortalHeader portalName="Admin Portal" portalLabel="System Administration" />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
