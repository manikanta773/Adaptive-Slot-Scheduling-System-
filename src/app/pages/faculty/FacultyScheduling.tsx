import { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, AlertTriangle, CheckCircle, XCircle, Info, Clock, MapPin, Users, Wrench, Building2, User } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';

export default function FacultyScheduling() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)); // March 2026
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const { slotBookings, resources, events, approveSlotBooking, rejectSlotBooking } = useData();

  const handleApproveBooking = (id: string) => {
    approveSlotBooking(id);
    toast.success('Slot booking approved');
  };

  const handleRejectBooking = (id: string) => {
    rejectSlotBooking(id);
    toast.error('Slot booking rejected');
  };

  // Get conflicts with detailed reasons
  const getConflictDetails = (booking: any) => {
    const conflicts = slotBookings.filter(existing =>
      existing.id !== booking.id &&
      existing.resourceId === booking.resourceId &&
      existing.date === booking.date &&
      existing.status !== 'rejected' &&
      !(booking.endTime <= existing.startTime || booking.startTime >= existing.endTime)
    );

    if (conflicts.length === 0) return null;

    return conflicts.map(conflict => {
      const event = events.find(e => e.id === conflict.eventId);
      return {
        reason: `Time overlap with "${conflict.purpose || event?.title}"`,
        time: `${conflict.startTime} - ${conflict.endTime}`,
        requestedBy: conflict.requestedBy,
        status: conflict.status
      };
    });
  };

  const getBookingsForDate = (date: string) => {
    return slotBookings.filter(booking => booking.date === date);
  };

  // Generate calendar days for current month
  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];
    
    // Add empty slots for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add actual days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const calendarDays = getDaysInMonth();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Scheduling Calendar</h1>
          <p className="text-gray-600">Monitor slot bookings, conflicts, and resource availability</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'calendar' ? 'default' : 'outline'}
              onClick={() => setViewMode('calendar')}
              className={viewMode === 'calendar' ? 'bg-[#2F5DAB] hover:bg-[#1e3a70]' : ''}
            >
              Calendar
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? 'bg-[#2F5DAB] hover:bg-[#1e3a70]' : ''}
            >
              List
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={previousMonth}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="px-4 py-2 border rounded-lg min-w-[160px] text-center">
              {monthYear}
            </div>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Available Resources Overview */}
      <Card className="p-6">
        <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#2F5DAB]" />
          Available Venues & Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {resources.map(resource => (
            <div key={resource.id} className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">{resource.name}</h3>
                  <Badge variant="secondary" className="text-xs capitalize mb-2">{resource.type}</Badge>
                </div>
                <div className={`w-3 h-3 rounded-full ${
                  resource.status === 'available' ? 'bg-green-500' :
                  resource.status === 'occupied' ? 'bg-orange-500' : 'bg-red-500'
                }`} title={resource.status}></div>
              </div>
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>{resource.capacity} seats</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span className="truncate">{resource.location}</span>
                </div>
                {resource.incharge && (
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span className="truncate">{resource.incharge}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Legend */}
      <Card className="p-4">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#43A047] rounded"></div>
            <span className="text-sm">Approved</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#FFA726] rounded"></div>
            <span className="text-sm">Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#E53935] rounded"></div>
            <span className="text-sm">Conflict</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-300 rounded"></div>
            <span className="text-sm">No Bookings</span>
          </div>
        </div>
      </Card>

      {viewMode === 'calendar' ? (
        /* Monthly Calendar View */
        <Card className="p-6">
          <div className="grid grid-cols-7 gap-2">
            {/* Weekday headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center font-medium text-gray-600 py-2">
                {day}
              </div>
            ))}
            
            {/* Calendar days */}
            {calendarDays.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} className="aspect-square"></div>;
              }
              
              const dateStr = formatDate(day);
              const bookings = getBookingsForDate(dateStr);
              const hasConflict = bookings.some(b => b.conflict);
              const hasPending = bookings.some(b => b.status === 'pending');
              const hasApproved = bookings.some(b => b.status === 'approved');
              
              let bgColor = 'bg-gray-50 hover:bg-gray-100';
              if (hasConflict) bgColor = 'bg-red-50 hover:bg-red-100 border-red-300';
              else if (hasPending) bgColor = 'bg-orange-50 hover:bg-orange-100 border-orange-300';
              else if (hasApproved) bgColor = 'bg-green-50 hover:bg-green-100 border-green-300';
              
              const isToday = formatDate(new Date()) === dateStr;
              
              return (
                <div
                  key={dateStr}
                  className={`aspect-square border-2 rounded-lg p-2 transition-all cursor-pointer ${bgColor} ${
                    isToday ? 'ring-2 ring-[#2F5DAB]' : ''
                  }`}
                >
                  <div className="flex flex-col h-full">
                    <div className={`text-sm font-medium mb-1 ${isToday ? 'text-[#2F5DAB]' : 'text-gray-700'}`}>
                      {day.getDate()}
                    </div>
                    {bookings.length > 0 && (
                      <div className="flex-1 flex flex-col gap-1">
                        {bookings.slice(0, 2).map(booking => {
                          const event = events.find(e => e.id === booking.eventId);
                          return (
                            <div
                              key={booking.id}
                              className={`text-xs px-1 py-0.5 rounded truncate ${
                                booking.conflict
                                  ? 'bg-[#E53935] text-white'
                                  : booking.status === 'approved'
                                  ? 'bg-[#43A047] text-white'
                                  : 'bg-[#FFA726] text-white'
                              }`}
                            >
                              {event?.title || booking.purpose}
                            </div>
                          );
                        })}
                        {bookings.length > 2 && (
                          <div className="text-xs text-gray-600">+{bookings.length - 2} more</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ) : (
        /* List View */
        <div className="space-y-4">
          {slotBookings
            .filter(booking => {
              const bookingDate = new Date(booking.date);
              return (
                bookingDate.getMonth() === currentDate.getMonth() &&
                bookingDate.getFullYear() === currentDate.getFullYear()
              );
            })
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .map(booking => {
              const resource = resources.find(r => r.id === booking.resourceId);
              const event = events.find(e => e.id === booking.eventId);
              const conflictDetails = getConflictDetails(booking);
              
              return (
                <Card
                  key={booking.id}
                  className={`p-6 ${
                    booking.conflict
                      ? 'border-l-4 border-l-[#E53935] bg-red-50/50'
                      : booking.status === 'approved'
                      ? 'border-l-4 border-l-[#43A047] bg-green-50/50'
                      : 'border-l-4 border-l-[#FFA726] bg-orange-50/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h4 className="text-lg font-medium">{event?.title || booking.purpose}</h4>
                        <Badge
                          className={
                            booking.status === 'approved'
                              ? 'bg-[#43A047] text-white'
                              : booking.status === 'pending'
                              ? 'bg-[#FFA726] text-white'
                              : 'bg-gray-500 text-white'
                          }
                        >
                          {booking.status}
                        </Badge>
                        {booking.conflict && (
                          <Badge className="bg-[#E53935] text-white">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Conflict Detected
                          </Badge>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-4 h-4 text-blue-600" />
                          <span>{new Date(booking.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span>{booking.startTime} - {booking.endTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-orange-600" />
                          <span className="font-medium">{resource?.name || 'Unknown Resource'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Info className="w-4 h-4 text-gray-400" />
                          <span>Requested by {booking.requestedBy}</span>
                        </div>
                      </div>

                      {/* Venue/Resource Details Card */}
                      {resource && (
                        <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-center gap-2 mb-3">
                            <Building2 className="w-5 h-5 text-[#2F5DAB]" />
                            <h5 className="font-medium text-gray-900">Venue Details</h5>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-red-500 mt-0.5" />
                              <div>
                                <div className="text-gray-500 text-xs">Location</div>
                                <div className="font-medium text-gray-900">{resource.location}</div>
                              </div>
                            </div>
                            <div className="flex items-start gap-2">
                              <Users className="w-4 h-4 text-green-500 mt-0.5" />
                              <div>
                                <div className="text-gray-500 text-xs">Capacity</div>
                                <div className="font-medium text-gray-900">{resource.capacity} seats</div>
                              </div>
                            </div>
                            {resource.incharge && (
                              <div className="flex items-start gap-2">
                                <User className="w-4 h-4 text-blue-500 mt-0.5" />
                                <div>
                                  <div className="text-gray-500 text-xs">Incharge</div>
                                  <div className="font-medium text-gray-900">{resource.incharge}</div>
                                </div>
                              </div>
                            )}
                            {resource.department && (
                              <div className="flex items-start gap-2">
                                <Building2 className="w-4 h-4 text-purple-500 mt-0.5" />
                                <div>
                                  <div className="text-gray-500 text-xs">Department</div>
                                  <div className="font-medium text-gray-900">{resource.department}</div>
                                </div>
                              </div>
                            )}
                          </div>
                          
                          {/* Facilities */}
                          {resource.facilities && resource.facilities.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <div className="flex items-center gap-2 mb-2">
                                <Wrench className="w-4 h-4 text-gray-400" />
                                <span className="text-xs text-gray-500 font-medium">Available Facilities:</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {resource.facilities.map((facility, idx) => (
                                  <Badge key={idx} variant="secondary" className="bg-blue-50 text-blue-700 text-xs">
                                    {facility}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {booking.status === 'pending' && (
                      <div className="flex gap-2 ml-4">
                        <Button
                          size="sm"
                          className="bg-[#43A047] hover:bg-[#2e7d32]"
                          onClick={() => handleApproveBooking(booking.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 hover:bg-red-50"
                          onClick={() => handleRejectBooking(booking.id)}
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Conflict Details */}
                  {conflictDetails && conflictDetails.length > 0 && (
                    <Alert className="mt-4 bg-red-50 border-red-200">
                      <AlertTriangle className="h-4 w-4 text-[#E53935]" />
                      <AlertDescription>
                        <div className="font-medium text-[#E53935] mb-2">Conflict Reasons:</div>
                        <div className="space-y-2">
                          {conflictDetails.map((conflict, idx) => (
                            <div key={idx} className="text-sm bg-white rounded p-3 border border-red-200">
                              <div className="flex items-start gap-2">
                                <div className="flex-1">
                                  <div className="font-medium text-gray-900">{conflict.reason}</div>
                                  <div className="text-gray-600 mt-1">
                                    Time: {conflict.time} • Requested by: {conflict.requestedBy}
                                  </div>
                                  <Badge
                                    className="mt-2"
                                    variant="secondary"
                                  >
                                    Status: {conflict.status}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="text-xs text-gray-600 mt-3">
                          💡 Faculty can monitor and approve/reject slots to resolve conflicts
                        </div>
                      </AlertDescription>
                    </Alert>
                  )}
                </Card>
              );
            })}
        </div>
      )}

      {/* Resource Utilization */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">Resource Utilization - {monthYear}</h2>
        <div className="space-y-3">
          {resources.map(resource => {
            const monthBookings = slotBookings.filter(b => {
              const bookingDate = new Date(b.date);
              return (
                b.resourceId === resource.id &&
                bookingDate.getMonth() === currentDate.getMonth() &&
                bookingDate.getFullYear() === currentDate.getFullYear() &&
                b.status === 'approved'
              );
            });
            const utilization = Math.min((monthBookings.length / 30) * 100, 100);

            return (
              <div key={resource.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{resource.name}</span>
                  <span className="text-sm text-gray-600">{monthBookings.length} bookings • {utilization.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#2F5DAB] to-[#43A047] transition-all"
                    style={{ width: `${utilization}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Info Card */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-blue-900 mb-1">Faculty Role in Slot Management</h3>
            <p className="text-sm text-blue-800">
              As faculty, you can monitor all slot bookings, view conflict details, and approve or reject scheduling requests. 
              Certificate authorization is published by Club Leads only. Your role focuses on ensuring optimal resource allocation 
              and resolving scheduling conflicts.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
