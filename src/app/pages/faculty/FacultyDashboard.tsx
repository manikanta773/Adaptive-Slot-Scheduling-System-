import { CheckCircle, Clock, XCircle, Trophy, Users, DollarSign, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Link } from 'react-router';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';

export default function FacultyDashboard() {
  const { events, approveEvent, rejectEvent } = useData();
  const { user } = useAuth();

  const pendingApprovals = events.filter(e => e.status === 'pending');
  const approvedEvents = events.filter(e => e.status === 'approved');
  const totalRevenue = events.filter(e => e.status === 'approved').reduce((sum, e) => sum + (e.fee * e.registered), 0);

  const handleApprove = (eventId: string) => {
    if (user) {
      approveEvent(eventId, user.name);
      toast.success('Event approved successfully');
    }
  };

  const handleReject = (eventId: string) => {
    rejectEvent(eventId);
    toast.error('Event rejected');
  };

  const stats = [
    { label: 'Pending Approvals', value: pendingApprovals.length, icon: Clock, color: 'bg-yellow-500', link: '/faculty/approvals' },
    { label: 'Approved Events', value: approvedEvents.length, icon: CheckCircle, color: 'bg-green-500', link: '/faculty/events' },
    { label: 'Total Participants', value: events.reduce((sum, e) => sum + e.registered, 0), icon: Users, color: 'bg-blue-500', link: '/faculty/events' },
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'bg-purple-500', link: '/faculty/reports' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Faculty Dashboard</h1>
        <p className="text-gray-600">Event approvals and oversight management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} to={stat.link}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Pending Approvals */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl">Pending Approvals</h2>
          <Link to="/faculty/approvals">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>

        <div className="space-y-4">
          {pendingApprovals.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No pending approvals</p>
            </div>
          ) : (
            pendingApprovals.slice(0, 3).map((event) => (
              <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium">{event.title}</h3>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                      Pending
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    Organized by {event.organizer} • {event.date} • {event.venue}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="bg-[#43A047] hover:bg-[#2e7d32]"
                    onClick={() => handleApprove(event.id)}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Approve
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => handleReject(event.id)}
                  >
                    <XCircle className="w-4 h-4 mr-1" />
                    Reject
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Recent Events */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            <h2 className="text-xl">Recent Events</h2>
          </div>
          <Link to="/faculty/events">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>

        <div className="space-y-4">
          {approvedEvents.slice(0, 4).map((event) => (
            <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-medium">{event.title}</h3>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Approved
                  </Badge>
                  {event.certificateReady && (
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      Certificate Ready
                    </Badge>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  {event.registered}/{event.capacity} participants • ₹{(event.fee * event.registered).toLocaleString()} revenue
                </div>
              </div>
              <Link to={`/faculty/events/${event.id}`}>
                <Button size="sm" variant="outline">View Details</Button>
              </Link>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
