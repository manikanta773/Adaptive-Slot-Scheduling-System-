import { useState } from 'react';
import { Calendar, Clock, Filter, TrendingUp, CheckCircle, XCircle, AlertCircle, BarChart3 } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { useData } from '../../contexts/DataContext';

export default function AdminSlots() {
  const { slotBookings, events, resources } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  // Calculate statistics
  const totalSlots = slotBookings.length;
  const approvedSlots = slotBookings.filter(b => b.status === 'approved').length;
  const pendingSlots = slotBookings.filter(b => b.status === 'pending').length;
  const rejectedSlots = slotBookings.filter(b => b.status === 'rejected').length;
  const approvalRate = totalSlots > 0 ? Math.round((approvedSlots / totalSlots) * 100) : 0;

  // Get today's date for filtering
  const today = new Date();
  const upcomingSlots = slotBookings.filter(b => {
    const slotDate = new Date(b.date);
    return slotDate >= today && b.status === 'approved';
  }).length;

  // Resource utilization
  const utilizationByResource = resources.map(resource => {
    const resourceSlots = slotBookings.filter(
      b => b.resourceId === resource.id && b.status === 'approved'
    ).length;
    return {
      name: resource.name,
      slots: resourceSlots,
      utilization: totalSlots > 0 ? Math.round((resourceSlots / totalSlots) * 100) : 0
    };
  }).sort((a, b) => b.slots - a.slots);

  // Time slot distribution (morning, afternoon, evening)
  const timeDistribution = {
    morning: slotBookings.filter(b => {
      const hour = parseInt(b.startTime.split(':')[0]);
      return hour >= 6 && hour < 12;
    }).length,
    afternoon: slotBookings.filter(b => {
      const hour = parseInt(b.startTime.split(':')[0]);
      return hour >= 12 && hour < 17;
    }).length,
    evening: slotBookings.filter(b => {
      const hour = parseInt(b.startTime.split(':')[0]);
      return hour >= 17 && hour < 22;
    }).length,
  };

  // Filter slots
  const filteredSlots = slotBookings.filter(booking => {
    const event = events.find(e => e.id === booking.eventId);
    const resource = resources.find(r => r.id === booking.resourceId);
    
    const matchesSearch = 
      event?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.date.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      approved: 'bg-[#43A047] text-white',
      pending: 'bg-[#FFA726] text-white',
      rejected: 'bg-[#E53935] text-white',
    };
    return colors[status] || 'bg-gray-500 text-white';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Slot Management</h1>
        <p className="text-gray-600">Comprehensive slot booking statistics and management</p>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-gradient-to-br from-[#2F5DAB]/5 to-[#2F5DAB]/10 border-[#2F5DAB]/20">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-[#2F5DAB]/10 rounded-lg">
              <Calendar className="w-6 h-6 text-[#2F5DAB]" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#2F5DAB]">{totalSlots}</div>
              <div className="text-sm text-gray-600">Total Slots</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">All slot bookings in system</div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-[#43A047]" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#43A047]">{approvedSlots}</div>
              <div className="text-sm text-gray-600">Approved</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">{approvalRate}% approval rate</div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-[#FFA726]" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#FFA726]">{pendingSlots}</div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Awaiting approval</div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-purple-600">{upcomingSlots}</div>
              <div className="text-sm text-gray-600">Upcoming</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Future approved slots</div>
        </Card>
      </div>

      {/* Time Distribution */}
      <Card className="p-6">
        <h2 className="text-xl mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#2F5DAB]" />
          Time Slot Distribution
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Morning (6 AM - 12 PM)</span>
              <span className="text-2xl font-bold text-blue-600">{timeDistribution.morning}</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${totalSlots > 0 ? (timeDistribution.morning / totalSlots) * 100 : 0}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Afternoon (12 PM - 5 PM)</span>
              <span className="text-2xl font-bold text-orange-600">{timeDistribution.afternoon}</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-2">
              <div 
                className="bg-orange-600 h-2 rounded-full transition-all"
                style={{ width: `${totalSlots > 0 ? (timeDistribution.afternoon / totalSlots) * 100 : 0}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Evening (5 PM - 10 PM)</span>
              <span className="text-2xl font-bold text-purple-600">{timeDistribution.evening}</span>
            </div>
            <div className="w-full bg-purple-200 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${totalSlots > 0 ? (timeDistribution.evening / totalSlots) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </Card>

      {/* Resource Utilization */}
      <Card className="p-6">
        <h2 className="text-xl mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[#2F5DAB]" />
          Resource Utilization
        </h2>
        <div className="space-y-3">
          {utilizationByResource.slice(0, 10).map((resource, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-32 text-sm font-medium text-gray-700 truncate">
                {resource.name}
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                <div 
                  className="bg-gradient-to-r from-[#2F5DAB] to-[#43A047] h-6 rounded-full transition-all flex items-center justify-end pr-2"
                  style={{ width: `${resource.utilization}%` }}
                >
                  {resource.utilization > 15 && (
                    <span className="text-xs font-medium text-white">{resource.slots}</span>
                  )}
                </div>
                {resource.utilization <= 15 && (
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-600">
                    {resource.slots}
                  </span>
                )}
              </div>
              <div className="w-16 text-sm font-medium text-gray-600 text-right">
                {resource.utilization}%
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Search and Filter */}
      <Card className="p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search slots by event, resource, or date..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={statusFilter === 'all' ? 'default' : 'outline'}
              onClick={() => setStatusFilter('all')}
              className={statusFilter === 'all' ? 'bg-[#2F5DAB] hover:bg-[#1e3a70]' : ''}
            >
              All
            </Button>
            <Button
              variant={statusFilter === 'pending' ? 'default' : 'outline'}
              onClick={() => setStatusFilter('pending')}
              className={statusFilter === 'pending' ? 'bg-[#FFA726] hover:bg-orange-600' : ''}
            >
              Pending
            </Button>
            <Button
              variant={statusFilter === 'approved' ? 'default' : 'outline'}
              onClick={() => setStatusFilter('approved')}
              className={statusFilter === 'approved' ? 'bg-[#43A047] hover:bg-green-600' : ''}
            >
              Approved
            </Button>
            <Button
              variant={statusFilter === 'rejected' ? 'default' : 'outline'}
              onClick={() => setStatusFilter('rejected')}
              className={statusFilter === 'rejected' ? 'bg-[#E53935] hover:bg-red-600' : ''}
            >
              Rejected
            </Button>
          </div>
        </div>
      </Card>

      {/* Slots List */}
      <div className="space-y-4">
        {filteredSlots.map((booking) => {
          const event = events.find(e => e.id === booking.eventId);
          const resource = resources.find(r => r.id === booking.resourceId);
          
          return (
            <Card key={booking.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-medium">{event?.title || 'Unknown Event'}</h3>
                    <Badge className={getStatusColor(booking.status)}>
                      {booking.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{booking.startTime} - {booking.endTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      <span>{resource?.name || 'Unknown Resource'}</span>
                    </div>
                  </div>

                  {event?.description && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-1">{event.description}</p>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredSlots.length === 0 && (
        <Card className="p-12 text-center">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg mb-2">No slots found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </Card>
      )}
    </div>
  );
}
