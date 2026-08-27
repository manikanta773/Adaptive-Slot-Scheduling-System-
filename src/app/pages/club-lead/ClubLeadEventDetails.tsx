import { useParams } from 'react-router';
import { Users, CheckCircle, DollarSign, Download } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';

export default function ClubLeadEventDetails() {
  const { id } = useParams();
  const { events, participants: allParticipants, markAttendance, updateParticipant } = useData();
  const event = events.find(e => e.id === id);
  const participants = allParticipants.filter(p => p.eventId === id);

  if (!event) return <div>Event not found</div>;

  const handleMarkAttendance = (participantId: string) => {
    markAttendance(participantId, true);
    toast.success('Attendance marked');
  };

  const handleVerifyPayment = (participantId: string) => {
    updateParticipant(participantId, { paymentStatus: 'paid' });
    toast.success('Payment verified');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">{event.title}</h1>
        <p className="text-gray-600">Manage event participants and payments</p>
      </div>

      {/* Event Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <Users className="w-8 h-8 text-[#FFA726] mb-3" />
          <div className="text-2xl mb-1">{event.registered}/{event.capacity}</div>
          <div className="text-sm text-gray-600">Participants</div>
        </Card>

        <Card className="p-6">
          <DollarSign className="w-8 h-8 text-[#FFA726] mb-3" />
          <div className="text-2xl mb-1">₹{(event.fee * event.registered).toLocaleString()}</div>
          <div className="text-sm text-gray-600">Revenue</div>
        </Card>

        <Card className="p-6">
          <CheckCircle className="w-8 h-8 text-[#FFA726] mb-3" />
          <div className="text-2xl mb-1">
            {participants.filter(p => p.paymentStatus === 'paid').length}
          </div>
          <div className="text-sm text-gray-600">Payments Received</div>
        </Card>
      </div>

      {/* Participants Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg">Participants</h3>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export List
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Student ID</th>
                <th className="text-left p-3">Department</th>
                <th className="text-left p-3">Payment</th>
                <th className="text-left p-3">Attendance</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {participants.map(participant => (
                <tr key={participant.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{participant.name}</td>
                  <td className="p-3">{participant.studentId}</td>
                  <td className="p-3">{participant.department}</td>
                  <td className="p-3">
                    <Badge
                      variant="secondary"
                      className={
                        participant.paymentStatus === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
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
                    <div className="flex gap-2">
                      {!participant.attendance && (
                        <Button size="sm" variant="outline" onClick={() => handleMarkAttendance(participant.id)}>
                          Mark Present
                        </Button>
                      )}
                      {participant.paymentStatus !== 'paid' && (
                        <Button size="sm" variant="outline" onClick={() => handleVerifyPayment(participant.id)}>
                          Verify Payment
                        </Button>
                      )}
                    </div>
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
