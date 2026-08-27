import { useState } from 'react';
import { CheckCircle, XCircle, Eye, Filter, Calendar, Users, DollarSign, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';

export default function FacultyApprovals() {
  const [selectedTab, setSelectedTab] = useState('all');
  const { events, approveEvent, rejectEvent, slotBookings } = useData();
  const { user } = useAuth();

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

  const renderEventCard = (event: typeof events[0]) => (
    <Card key={event.id} className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg">{event.title}</h3>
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
            <Badge variant="outline" className="capitalize">
              {event.type}
            </Badge>
          </div>
          <div className="text-sm text-gray-600 mb-3">{event.description}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Date & Time</div>
            <div>{event.date}</div>
            <div className="text-xs">{event.startTime} - {event.endTime}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Venue</div>
            <div>{event.venue}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Users className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Capacity</div>
            <div>{event.capacity} participants</div>
            {event.registered > 0 && <div className="text-xs">{event.registered} registered</div>}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-xs text-gray-500">Fee</div>
            <div>{event.fee === 0 ? 'Free' : `₹${event.fee}`}</div>
            {event.fee > 0 && event.registered > 0 && (
              <div className="text-xs">₹{(event.fee * event.registered).toLocaleString()} collected</div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div className="text-sm text-gray-600">
          Organized by <span className="font-medium">{event.organizer}</span>
        </div>

        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Eye className="w-4 h-4 mr-1" />
            View Details
          </Button>
          {event.status === 'pending' && (
            <>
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
            </>
          )}
          {event.status === 'approved' && event.approvedBy && (
            <div className="text-sm text-green-600">Approved by {event.approvedBy}</div>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Approvals</h1>
          <p className="text-gray-600">Review and approve event and slot booking requests</p>
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Requests</TabsTrigger>
          <TabsTrigger value="pending">
            Pending
            <Badge className="ml-2 bg-yellow-500" variant="secondary">
              {events.filter(e => e.status === 'pending').length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {events.map(event => renderEventCard(event))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {events.filter(e => e.status === 'pending').map(event => renderEventCard(event))}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          {events.filter(e => e.status === 'approved').map(event => renderEventCard(event))}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {events.filter(e => e.status === 'rejected').length === 0 ? (
            <Card className="p-12 text-center">
              <XCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">No rejected events</p>
            </Card>
          ) : (
            events.filter(e => e.status === 'rejected').map(event => renderEventCard(event))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
