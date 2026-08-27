import { Link } from 'react-router';
import { Eye, Calendar, Users, DollarSign, Award, Info } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useData } from '../../contexts/DataContext';

export default function FacultyEvents() {
  const { events } = useData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Events Monitoring</h1>
        <p className="text-gray-600">Monitor and track all approved events organized by Club Leads</p>
      </div>

      {/* Info Alert */}
      <Alert className="bg-blue-50 border-blue-200">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-900">
          <strong>Faculty Role:</strong> Monitor event progress, participant registrations, and data analytics. 
          Events are created and managed by Club Leads. Faculty participate in events and ensure quality oversight.
        </AlertDescription>
      </Alert>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.filter(e => e.status === 'approved').map(event => (
          <Card key={event.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg">{event.title}</h3>
                  <Badge variant="secondary" className="capitalize bg-green-100 text-green-700">
                    {event.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{event.description}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{event.date} • {event.startTime} - {event.endTime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-gray-400" />
                <span>{event.registered}/{event.capacity} participants</span>
                <div className="flex-1">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#43A047]"
                      style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-gray-400" />
                <span>
                  {event.fee === 0 ? 'Free Event' : `₹${(event.fee * event.registered).toLocaleString()} revenue`}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2">
                {event.certificateReady && (
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 gap-1">
                    <Award className="w-3 h-3" />
                    Published by Club Lead
                  </Badge>
                )}
                <span className="text-sm text-gray-600">Organized by {event.organizer}</span>
              </div>
              <Link to={`/faculty/events/${event.id}`}>
                <Button size="sm" variant="outline">
                  <Eye className="w-4 h-4 mr-1" />
                  View Details
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="text-2xl mb-1">{events.filter(e => e.status === 'approved').length}</div>
          <div className="text-sm text-gray-600">Approved Events</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl mb-1">{events.reduce((sum, e) => sum + e.registered, 0)}</div>
          <div className="text-sm text-gray-600">Total Participants</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl mb-1">
            ₹{events.filter(e => e.status === 'approved').reduce((sum, e) => sum + (e.fee * e.registered), 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Revenue Generated</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl mb-1">
            {events.filter(e => e.certificateReady).length}
          </div>
          <div className="text-sm text-gray-600">Certificates Published</div>
        </Card>
      </div>

      {/* Faculty Participation Info */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-green-500 rounded-lg">
            <Info className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-green-900 mb-2">Faculty Participation & Oversight</h3>
            <ul className="space-y-2 text-sm text-green-800">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span><strong>Monitor Events:</strong> Track all events organized by Club Leads in real-time</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span><strong>Participate:</strong> Attend events as judges, coordinators, or special guests</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span><strong>Data Analytics:</strong> Access comprehensive event data and participant metrics</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span><strong>Quality Assurance:</strong> Ensure events meet institutional standards and guidelines</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
