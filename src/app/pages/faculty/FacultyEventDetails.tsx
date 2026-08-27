import { useParams } from 'react-router';
import { Calendar, MapPin, Users, DollarSign, CheckCircle, Download, Award } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';

export default function FacultyEventDetails() {
  const { id } = useParams();
  const { events, participants: allParticipants } = useData();
  const event = events.find(e => e.id === id);
  const participants = allParticipants.filter(p => p.eventId === id);

  if (!event) {
    return <div>Event not found</div>;
  }

  const handleAuthorizeCertificates = () => {
    toast.success('Certificates authorized for generation');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{event.title}</h1>
        <p className="text-gray-600">Complete event details and participant management</p>
      </div>

      {/* Event Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Calendar className="w-5 h-5 text-[#43A047]" />
            <h3 className="text-lg">Schedule</h3>
          </div>
          <div className="space-y-1 text-sm">
            <div>Date: {event.date}</div>
            <div>Time: {event.startTime} - {event.endTime}</div>
            <div>Venue: {event.venue}</div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-5 h-5 text-[#43A047]" />
            <h3 className="text-lg">Participation</h3>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">{event.registered}/{event.capacity}</div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#43A047]"
                style={{ width: `${(event.registered / event.capacity) * 100}%` }}
              ></div>
            </div>
            <div className="text-sm text-gray-600">
              {((event.registered / event.capacity) * 100).toFixed(0)}% filled
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <DollarSign className="w-5 h-5 text-[#43A047]" />
            <h3 className="text-lg">Revenue</h3>
          </div>
          <div className="space-y-1">
            <div className="text-2xl">₹{(event.fee * event.registered).toLocaleString()}</div>
            <div className="text-sm text-gray-600">
              Fee: {event.fee === 0 ? 'Free' : `₹${event.fee}`}
            </div>
            <div className="text-sm text-gray-600">
              {participants.filter(p => p.paymentStatus === 'paid').length}/{participants.length} paid
            </div>
          </div>
        </Card>
      </div>

      {/* Actions */}
      <Card className="p-6">
        <h3 className="text-lg mb-4">Event Actions</h3>
        <div className="flex gap-3">
          <Button className="bg-[#43A047] hover:bg-[#2e7d32]" onClick={handleAuthorizeCertificates}>
            <Award className="w-4 h-4 mr-2" />
            Authorize Certificates
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Participant List
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>
      </Card>

      {/* Participants Table */}
      <Card className="p-6">
        <h3 className="text-lg mb-4">Participants</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3">Student ID</th>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Department</th>
                <th className="text-left p-3">Payment Status</th>
                <th className="text-left p-3">Attendance</th>
                <th className="text-left p-3">Certificate</th>
              </tr>
            </thead>
            <tbody>
              {participants.map(participant => (
                <tr key={participant.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{participant.studentId}</td>
                  <td className="p-3">{participant.name}</td>
                  <td className="p-3">{participant.department}</td>
                  <td className="p-3">
                    <Badge
                      variant="secondary"
                      className={
                        participant.paymentStatus === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : participant.paymentStatus === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }
                    >
                      {participant.paymentStatus}
                    </Badge>
                  </td>
                  <td className="p-3">
                    {participant.attendance ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                    )}
                  </td>
                  <td className="p-3">
                    <Badge
                      variant="secondary"
                      className={
                        participant.certificateIssued
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }
                    >
                      {participant.certificateIssued ? 'Issued' : 'Pending'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
