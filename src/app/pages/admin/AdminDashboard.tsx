import { Database, Users, UserCheck, UserCog, TrendingUp, Activity } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Link } from 'react-router';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Resources', value: '24', icon: Database, color: 'bg-blue-500', change: '+2 this month' },
    { label: 'Active Students', value: '1,247', icon: Users, color: 'bg-green-500', change: '+45 this month' },
    { label: 'Faculty Members', value: '87', icon: UserCheck, color: 'bg-purple-500', change: '+3 this month' },
    { label: 'Club Leads', value: '15', icon: UserCog, color: 'bg-orange-500', change: 'No change' },
  ];

  const recentActivities = [
    { action: 'Resource Added', detail: 'Computer Lab 3 added to system', time: '10 mins ago', type: 'create' },
    { action: 'Student Import', detail: '50 students imported from CSV', time: '1 hour ago', type: 'upload' },
    { action: 'Faculty Updated', detail: 'Dr. Smith designation changed to HOD', time: '2 hours ago', type: 'update' },
    { action: 'Club Lead Removed', detail: 'John Doe removed from Robotics Club', time: '3 hours ago', type: 'delete' },
    { action: 'Bulk Upload', detail: 'Faculty data uploaded successfully', time: '1 day ago', type: 'upload' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">System-wide data management and configuration</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <TrendingUp className="w-4 h-4" />
                {stat.change}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Activity className="w-5 h-5" />
          <h2 className="text-xl">Recent Activity</h2>
        </div>

        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                activity.type === 'create' ? 'bg-green-500' :
                activity.type === 'upload' ? 'bg-blue-500' :
                activity.type === 'update' ? 'bg-yellow-500' :
                'bg-red-500'
              }`}>
                {activity.type === 'create' && '+'}
                {activity.type === 'upload' && '↑'}
                {activity.type === 'update' && '✎'}
                {activity.type === 'delete' && '−'}
              </div>
              <div className="flex-1">
                <div className="mb-1">{activity.action}</div>
                <div className="text-sm text-gray-600">{activity.detail}</div>
              </div>
              <div className="text-sm text-gray-500">{activity.time}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/admin/resources">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <Database className="w-8 h-8 text-[#2F5DAB] mb-3" />
            <h3 className="text-lg mb-2">Manage Resources</h3>
            <p className="text-sm text-gray-600">Add, edit, or remove institutional resources</p>
          </Card>
        </Link>

        <Link to="/admin/settings">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <Users className="w-8 h-8 text-[#2F5DAB] mb-3" />
            <h3 className="text-lg mb-2">Import Students</h3>
            <p className="text-sm text-gray-600">Bulk upload student data via CSV</p>
          </Card>
        </Link>

        <Link to="/admin/settings">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <UserCheck className="w-8 h-8 text-[#2F5DAB] mb-3" />
            <h3 className="text-lg mb-2">Manage Faculty</h3>
            <p className="text-sm text-gray-600">Add or update faculty information</p>
          </Card>
        </Link>
      </div>
    </div>
  );
}