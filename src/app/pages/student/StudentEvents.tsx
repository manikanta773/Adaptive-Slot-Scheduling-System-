import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Calendar, Users, DollarSign, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useData } from '../../contexts/DataContext';

export default function StudentEvents() {
  const [searchTerm, setSearchTerm] = useState('');
  const { events } = useData();

  const availableEvents = events.filter(e => e.status === 'approved');

  const filteredEvents = availableEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderEventCard = (event: typeof events[0]) => (
    <Card key={event.id} className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg">{event.title}</h3>
            <Badge variant="secondary" className="capitalize bg-purple-100 text-purple-700">
              {event.type}
            </Badge>
            {event.fee === 0 && (
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                Free
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-600 mb-3">{event.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Date</div>
            <div>{event.date}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Venue</div>
            <div>{event.venue}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Seats</div>
            <div>{event.capacity - event.registered} available</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Fee</div>
            <div>{event.fee === 0 ? 'Free' : `₹${event.fee}`}</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div className="text-sm text-gray-600">by {event.organizer}</div>
        <Link to={`/student/events/${event.id}`}>
          <Button size="sm" className="bg-[#8E24AA] hover:bg-[#7b1fa2]">
            View & Register
          </Button>
        </Link>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Browse Events</h1>
        <p className="text-gray-600">Discover and register for upcoming events</p>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      {/* Events by Category */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Events</TabsTrigger>
          <TabsTrigger value="workshop">Workshops</TabsTrigger>
          <TabsTrigger value="seminar">Seminars</TabsTrigger>
          <TabsTrigger value="competition">Competitions</TabsTrigger>
          <TabsTrigger value="cultural">Cultural</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map(event => renderEventCard(event))}
          </div>
        </TabsContent>

        <TabsContent value="workshop" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.filter(e => e.type === 'workshop').map(event => renderEventCard(event))}
          </div>
        </TabsContent>

        <TabsContent value="seminar" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.filter(e => e.type === 'seminar').map(event => renderEventCard(event))}
          </div>
        </TabsContent>

        <TabsContent value="competition" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.filter(e => e.type === 'competition').map(event => renderEventCard(event))}
          </div>
        </TabsContent>

        <TabsContent value="cultural" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.filter(e => e.type === 'cultural').map(event => renderEventCard(event))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
