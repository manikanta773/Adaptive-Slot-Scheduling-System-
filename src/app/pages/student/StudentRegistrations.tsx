import { Calendar, MapPin, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useData } from '../../contexts/DataContext';
import { Link } from 'react-router';

export default function StudentRegistrations() {
  const { events } = useData();
  
  // Mock registered events - in real app this would filter by current user
  const registeredEvents = events.filter(e => e.status === 'approved').slice(0, 3);

  const upcomingEvents = registeredEvents.filter(e => new Date(e.date) >= new Date());
  const completedEvents = registeredEvents.filter(e => new Date(e.date) < new Date());

  const renderEventCard = (event: typeof events[0], isCompleted = false) => (
    <Card key={event.id} className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg">{event.title}</h3>
            <Badge variant="secondary" className={isCompleted ? 'bg-gray-100 text-gray-700' : 'bg-green-100 text-green-700'}>
              {isCompleted ? 'Completed' : 'Upcoming'}
            </Badge>
          </div>
          <p className="text-sm text-gray-600">{event.description}</p>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>{event.date} • {event.startTime} - {event.endTime}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span>{event.venue}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <span>Fee: {event.fee === 0 ? 'Free' : `₹${event.fee}`}</span>
          <Badge variant="secondary" className="bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Paid
          </Badge>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div className="text-sm text-gray-600">
          Organized by {event.organizer}
        </div>
        <div className="flex gap-2">
          <Link to={`/student/events/${event.id}`}>
            <Button size="sm" variant="outline">View Details</Button>
          </Link>
          {isCompleted && event.certificateReady && (
            <Link to="/student/certificates">
              <Button size="sm" className="bg-[#8E24AA] hover:bg-[#7b1fa2]">
                Get Certificate
              </Button>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">My Registrations</h1>
        <p className="text-gray-600">Track your registered events and attendance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="text-2xl mb-1">{registeredEvents.length}</div>
          <div className="text-sm text-gray-600">Total Registrations</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-blue-600 mb-1">{upcomingEvents.length}</div>
          <div className="text-sm text-gray-600">Upcoming Events</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-green-600 mb-1">{completedEvents.length}</div>
          <div className="text-sm text-gray-600">Completed Events</div>
        </Card>
      </div>

      {/* Events Tabs */}
      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">
            <Clock className="w-4 h-4 mr-2" />
            Upcoming ({upcomingEvents.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            <CheckCircle className="w-4 h-4 mr-2" />
            Completed ({completedEvents.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6 space-y-4">
          {upcomingEvents.length === 0 ? (
            <Card className="p-12 text-center">
              <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">No upcoming events</p>
              <Link to="/student/events">
                <Button className="mt-4 bg-[#8E24AA] hover:bg-[#7b1fa2]">Browse Events</Button>
              </Link>
            </Card>
          ) : (
            upcomingEvents.map(event => renderEventCard(event, false))
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-6 space-y-4">
          {completedEvents.length === 0 ? (
            <Card className="p-12 text-center">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">No completed events yet</p>
            </Card>
          ) : (
            completedEvents.map(event => renderEventCard(event, true))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
