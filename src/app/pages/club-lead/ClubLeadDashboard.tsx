import { Trophy, Calendar, Users, DollarSign, Clock, CheckCircle, Info } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Link } from 'react-router';
import { useData } from '../../contexts/DataContext';

export default function ClubLeadDashboard() {
  const { events } = useData();
  
  // Filter events organized by current club lead
  const myEvents = events.filter(e => e.organizer === 'Tech Club');
  const pendingEvents = myEvents.filter(e => e.status === 'pending');
  const approvedEvents = myEvents.filter(e => e.status === 'approved');

  const stats = [
    { label: 'Total Events', value: myEvents.length, icon: Trophy, color: 'bg-orange-500' },
    { label: 'Awaiting Approval', value: pendingEvents.length, icon: Clock, color: 'bg-yellow-500' },
    { label: 'Approved Events', value: approvedEvents.length, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Total Participants', value: myEvents.reduce((sum, e) => sum + e.registered, 0), icon: Users, color: 'bg-blue-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Club Lead Dashboard</h1>
        <p className="text-gray-600">Manage your events and participants</p>
      </div>

      {/* Welcome Guide */}
      <Alert className="bg-orange-50 border-orange-200">
        <Info className="h-4 w-4 text-orange-600" />
        <AlertDescription className="text-orange-900">
          <strong>Welcome to Club Lead Portal!</strong> You can request event slots, create events, manage participants, 
          track payments, and publish certificates. Use the sidebar to navigate between different sections.
        </AlertDescription>
      </Alert>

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
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/club-lead/scheduling">
            <Button className="w-full bg-[#FFA726] hover:bg-[#fb8c00]">
              <Calendar className="w-4 h-4 mr-2" />
              Request Slot
            </Button>
          </Link>
          <Link to="/club-lead/events">
            <Button variant="outline" className="w-full">
              <Trophy className="w-4 h-4 mr-2" />
              Manage Events
            </Button>
          </Link>
          <Link to="/club-lead/participants">
            <Button variant="outline" className="w-full">
              <Users className="w-4 h-4 mr-2" />
              View Participants
            </Button>
          </Link>
        </div>
      </Card>

      {/* My Events */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl">My Events</h2>
          <Link to="/club-lead/events">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>

        <div className="space-y-4">
          {myEvents.slice(0, 3).map((event) => (
            <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-medium">{event.title}</h3>
                  <Badge
                    variant="secondary"
                    className={
                      event.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : event.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }
                  >
                    {event.status}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  {event.date} • {event.registered}/{event.capacity} registered
                  {event.fee > 0 && ` • ₹${(event.fee * event.registered).toLocaleString()} collected`}
                </div>
              </div>
              <Link to={`/club-lead/events/${event.id}`}>
                <Button size="sm" variant="outline">View Details</Button>
              </Link>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
