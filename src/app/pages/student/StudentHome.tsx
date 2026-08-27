import { Link } from 'react-router';
import { Calendar, Trophy, Award, TrendingUp, Clock, Users } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';

export default function StudentHome() {
  const { events } = useData();
  const upcomingEvents = events.filter(e => e.status === 'approved').slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Welcome Back!</h1>
        <p className="text-gray-600">Discover and register for exciting events</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Registered Events</p>
              <p className="text-3xl">3</p>
            </div>
            <div className="bg-purple-500 p-3 rounded-lg">
              <Trophy className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Upcoming</p>
              <p className="text-3xl">2</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-3xl">1</p>
            </div>
            <div className="bg-green-500 p-3 rounded-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Certificates</p>
              <p className="text-3xl">1</p>
            </div>
            <div className="bg-orange-500 p-3 rounded-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Upcoming Events */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl">Upcoming Events</h2>
          <Link to="/student/events">
            <Button variant="outline" size="sm">View All Events</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingEvents.map(event => (
            <div key={event.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium">{event.title}</h3>
                    {event.fee === 0 && (
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        Free
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>
                </div>
              </div>

              <div className="space-y-1 text-sm text-gray-600 mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{event.registered}/{event.capacity} registered</span>
                </div>
              </div>

              <Link to={`/student/events/${event.id}`}>
                <Button size="sm" className="w-full bg-[#8E24AA] hover:bg-[#7b1fa2]">
                  View Details
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/student/events">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <Calendar className="w-8 h-8 text-[#8E24AA] mb-3" />
            <h3 className="text-lg mb-2">Browse Events</h3>
            <p className="text-sm text-gray-600">Explore all available events</p>
          </Card>
        </Link>

        <Link to="/student/registrations">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <Trophy className="w-8 h-8 text-[#8E24AA] mb-3" />
            <h3 className="text-lg mb-2">My Registrations</h3>
            <p className="text-sm text-gray-600">View your registered events</p>
          </Card>
        </Link>

        <Link to="/student/certificates">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <Award className="w-8 h-8 text-[#8E24AA] mb-3" />
            <h3 className="text-lg mb-2">Certificates</h3>
            <p className="text-sm text-gray-600">Download your certificates</p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
