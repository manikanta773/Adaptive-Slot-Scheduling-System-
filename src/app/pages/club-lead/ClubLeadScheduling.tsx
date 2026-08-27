import { useState } from 'react';
import { Plus, Calendar } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';
import { SmartSchedulingAssistant } from '../../components/SmartSchedulingAssistant';

export default function ClubLeadScheduling() {
  const [showRequestForm, setShowRequestForm] = useState(false);
  const { slotBookings, resources, createSlotBooking } = useData();
  const [formData, setFormData] = useState({
    resourceId: '',
    date: '',
    startTime: '',
    endTime: '',
    purpose: '',
  });

  const myBookings = slotBookings.filter(b => b.requestedBy === 'Tech Club');

  const handleSelectRecommendation = (recommendation: any) => {
    setFormData({
      resourceId: recommendation.resourceId,
      date: recommendation.date,
      startTime: recommendation.startTime,
      endTime: recommendation.endTime,
      purpose: '',
    });
    setShowRequestForm(true);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestSlot = () => {
    if (!formData.resourceId || !formData.date || !formData.startTime || !formData.endTime || !formData.purpose) {
      toast.error('Please fill in all fields');
      return;
    }

    createSlotBooking({
      resourceId: formData.resourceId,
      requestedBy: 'Tech Club',
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      purpose: formData.purpose,
      status: 'pending',
      conflict: false,
    });

    toast.success('Slot request submitted for approval');
    setShowRequestForm(false);
    setFormData({
      resourceId: '',
      date: '',
      startTime: '',
      endTime: '',
      purpose: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Scheduling</h1>
          <p className="text-gray-600">Request and manage slot bookings</p>
        </div>
        <Button
          className="bg-[#FFA726] hover:bg-[#fb8c00]"
          onClick={() => setShowRequestForm(!showRequestForm)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Request Slot
        </Button>
      </div>

      {/* Smart Scheduling Assistant */}
      <SmartSchedulingAssistant onSelectSlot={handleSelectRecommendation} />

      {/* Slot Request Form */}
      {showRequestForm && (
        <Card className="p-6">
          <h2 className="text-xl mb-4">New Slot Request</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="resource">Resource</Label>
              <select 
                id="resource" 
                className="w-full mt-1 px-3 py-2 border rounded-lg"
                value={formData.resourceId}
                onChange={(e) => setFormData({ ...formData, resourceId: e.target.value })}
              >
                <option value="">Select a resource</option>
                {resources.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input 
                id="date" 
                type="date" 
                className="mt-1"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="start-time">Start Time</Label>
              <Input 
                id="start-time" 
                type="time" 
                className="mt-1"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="end-time">End Time</Label>
              <Input 
                id="end-time" 
                type="time" 
                className="mt-1"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="purpose">Purpose</Label>
              <Input 
                id="purpose" 
                placeholder="Event name or purpose" 
                className="mt-1"
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button className="bg-[#FFA726] hover:bg-[#fb8c00]" onClick={handleRequestSlot}>
              Submit Request
            </Button>
            <Button variant="outline" onClick={() => setShowRequestForm(false)}>
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* My Bookings */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">My Slot Bookings</h2>
        <div className="space-y-3">
          {myBookings.map(booking => {
            const resource = resources.find(r => r.id === booking.resourceId);
            return (
              <div key={booking.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium">{booking.purpose}</h3>
                    <Badge
                      variant="secondary"
                      className={
                        booking.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : booking.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }
                    >
                      {booking.status}
                    </Badge>
                    {booking.conflict && (
                      <Badge variant="destructive">Conflict</Badge>
                    )}
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  <div>Resource: {resource?.name}</div>
                  <div>Date: {booking.date}</div>
                  <div>Time: {booking.startTime} - {booking.endTime}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
