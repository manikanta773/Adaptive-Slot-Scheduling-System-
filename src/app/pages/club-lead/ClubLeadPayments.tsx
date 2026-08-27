import { DollarSign, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';

export default function ClubLeadPayments() {
  const { participants, events, verifyPayment } = useData();
  
  const paymentsData = participants.map(p => {
    const event = events.find(e => e.id === p.eventId);
    return { ...p, eventName: event?.title, fee: event?.fee || 0 };
  });

  const handleVerifyPayment = (participantId: string) => {
    verifyPayment(participantId);
    toast.success('Payment verified successfully');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Payments</h1>
        <p className="text-gray-600">Track and verify event payments</p>
      </div>

      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <DollarSign className="w-8 h-8 text-green-600 mb-3" />
          <div className="text-2xl mb-1">
            ₹{paymentsData.filter(p => p.paymentStatus === 'paid').reduce((sum, p) => sum + p.fee, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Total Collected</div>
        </Card>

        <Card className="p-6">
          <CheckCircle className="w-8 h-8 text-blue-600 mb-3" />
          <div className="text-2xl mb-1">
            {paymentsData.filter(p => p.paymentStatus === 'paid').length}
          </div>
          <div className="text-sm text-gray-600">Paid</div>
        </Card>

        <Card className="p-6">
          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mb-3">
            <DollarSign className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="text-2xl mb-1">
            {paymentsData.filter(p => p.paymentStatus !== 'paid').length}
          </div>
          <div className="text-sm text-gray-600">Pending</div>
        </Card>
      </div>

      {/* Payments Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3">Student</th>
                <th className="text-left p-3">Event</th>
                <th className="text-left p-3">Amount</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Payment ID</th>
                <th className="text-left p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {paymentsData.map(payment => (
                <tr key={payment.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{payment.name}</td>
                  <td className="p-3">{payment.eventName}</td>
                  <td className="p-3">₹{payment.fee}</td>
                  <td className="p-3">
                    <Badge
                      variant="secondary"
                      className={
                        payment.paymentStatus === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }
                    >
                      {payment.paymentStatus}
                    </Badge>
                  </td>
                  <td className="p-3 text-sm text-gray-600">{payment.paymentId || 'N/A'}</td>
                  <td className="p-3">
                    {payment.paymentStatus !== 'paid' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleVerifyPayment(payment.id)}
                      >
                        Verify
                      </Button>
                    )}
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