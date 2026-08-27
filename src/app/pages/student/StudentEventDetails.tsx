import { useState } from 'react';
import { useParams } from 'react-router';
import { Calendar, MapPin, Users, DollarSign, Clock, Award, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../components/ui/dialog';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { QRCodeSVG } from 'qrcode.react';
import { toast } from 'sonner';

export default function StudentEventDetails() {
  const { id } = useParams();
  const { events, registerForEvent } = useData();
  const { user } = useAuth();
  const event = events.find(e => e.id === id);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  if (!event) return <div>Event not found</div>;

  const handleRegister = () => {
    if (event.fee > 0) {
      setShowPaymentModal(true);
    } else {
      completeRegistration('paid');
    }
  };

  const completeRegistration = (paymentStatus: 'paid' | 'unpaid' | 'pending') => {
    if (user && event) {
      registerForEvent({
        name: user.name,
        studentId: user.id,
        department: user.department || 'Unknown',
        year: '3rd Year',
        email: user.email,
        phone: '+91 9876543210',
        eventId: event.id,
        registrationDate: new Date().toISOString().split('T')[0],
        paymentStatus,
        paymentId: paymentStatus === 'paid' ? `PAY${Date.now()}` : undefined,
        attendance: false,
        certificateIssued: false,
      });

      setIsRegistered(true);
      toast.success(event.fee === 0 ? 'Successfully registered for the event!' : 'Payment successful! You are now registered.');
    }
  };

  const handlePaymentComplete = () => {
    setShowPaymentModal(false);
    completeRegistration('paid');
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl">{event.title}</h1>
          <Badge variant="secondary" className="capitalize bg-purple-100 text-purple-700">
            {event.type}
          </Badge>
          {event.fee === 0 && (
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              Free
            </Badge>
          )}
        </div>
        <p className="text-gray-600">{event.description}</p>
      </div>

      {/* Event Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg mb-4">Event Information</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Date</div>
                <div>{event.date}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Time</div>
                <div>{event.startTime} - {event.endTime}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Venue</div>
                <div>{event.venue}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Organizer</div>
                <div>{event.organizer}</div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg mb-4">Registration Details</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <div className="text-sm text-gray-500 mb-1">Seats Available</div>
                <div className="text-2xl">{event.capacity - event.registered}/{event.capacity}</div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full bg-[#8E24AA]"
                    style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Registration Fee</div>
                <div className="text-2xl">{event.fee === 0 ? 'Free' : `₹${event.fee}`}</div>
              </div>
            </div>

            {event.certificateReady && (
              <div className="flex items-center gap-3 text-green-600">
                <Award className="w-5 h-5" />
                <div className="text-sm">Certificate will be provided</div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Registration Button */}
      <Card className="p-6">
        {isRegistered ? (
          <div className="flex items-center justify-center gap-3 text-green-600 py-4">
            <CheckCircle className="w-6 h-6" />
            <div className="text-lg">You are registered for this event!</div>
          </div>
        ) : (
          <div>
            <div className="mb-4">
              <h3 className="text-lg mb-2">Ready to join?</h3>
              <p className="text-sm text-gray-600">
                Click the button below to register for this event
                {event.fee > 0 && ' and proceed with payment'}
              </p>
            </div>
            <Button 
              className="w-full bg-[#8E24AA] hover:bg-[#7b1fa2]" 
              size="lg"
              onClick={handleRegister}
              disabled={event.registered >= event.capacity}
            >
              {event.registered >= event.capacity ? 'Event Full' : `Register Now ${event.fee > 0 ? `- Pay ₹${event.fee}` : ''}`}
            </Button>
          </div>
        )}
      </Card>

      {/* Payment Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Payment</DialogTitle>
            <DialogDescription>Scan the QR code below to pay using any UPI app</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">Scan QR Code to Pay</div>
              <div className="flex justify-center mb-3">
                <div className="p-4 bg-white border-2 border-gray-200 rounded-lg">
                  <QRCodeSVG value={`upi://pay?pa=asss@upi&pn=ASSS&am=${event.fee}&tn=${event.title}`} size={200} />
                </div>
              </div>
              <div className="text-2xl mb-1">₹{event.fee}</div>
              <div className="text-sm text-gray-600">{event.title}</div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-sm text-blue-900">
                <div className="mb-2">Payment Instructions:</div>
                <ol className="list-decimal list-inside space-y-1 text-xs">
                  <li>Open any UPI app (GPay, PhonePe, Paytm)</li>
                  <li>Scan the QR code above</li>
                  <li>Verify amount and event details</li>
                  <li>Complete the payment</li>
                </ol>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                className="flex-1 bg-[#8E24AA] hover:bg-[#7b1fa2]"
                onClick={handlePaymentComplete}
              >
                I Have Paid
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowPaymentModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
