import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';

export default function ClubLeadParticipants() {
  const { participants } = useData();
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Participants</h1>
        <p className="text-gray-600">View all participants across your events</p>
      </div>

      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Student ID</th>
                <th className="text-left p-3">Department</th>
                <th className="text-left p-3">Event</th>
                <th className="text-left p-3">Payment</th>
                <th className="text-left p-3">Attendance</th>
              </tr>
            </thead>
            <tbody>
              {participants.map(participant => (
                <tr key={participant.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{participant.name}</td>
                  <td className="p-3">{participant.studentId}</td>
                  <td className="p-3">{participant.department}</td>
                  <td className="p-3">{participant.eventId}</td>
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
                  <td className="p-3">{participant.attendance ? 'Present' : 'Absent'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
