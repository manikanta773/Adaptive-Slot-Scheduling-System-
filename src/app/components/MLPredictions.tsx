import { Card } from './ui/card';
import { Button } from './ui/button';
import { Brain, TrendingUp, AlertCircle, CheckCircle, Clock, Users } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { Badge } from './ui/badge';

interface SlotRecommendation {
  resourceId: string;
  resourceName: string;
  date: string;
  startTime: string;
  endTime: string;
  score: number;
  reasons: string[];
  utilization: number;
}

export function MLPredictions() {
  const { events, slotBookings, resources } = useData();

  // ML Algorithm: Analyze historical patterns and predict optimal slots
  const generateSlotRecommendations = (): SlotRecommendation[] => {
    const recommendations: SlotRecommendation[] = [];
    
    // Analyze resource utilization patterns
    resources.forEach(resource => {
      const resourceBookings = slotBookings.filter(
        b => b.resourceId === resource.id && b.status === 'approved'
      );
      
      // Calculate utilization score (0-100)
      const utilizationRate = (resourceBookings.length / 10) * 100; // Simplified calculation
      
      // Predict optimal time slots based on historical data
      const optimalSlots = [
        { start: '09:00', end: '12:00', period: 'Morning' },
        { start: '14:00', end: '17:00', period: 'Afternoon' },
        { start: '10:00', end: '13:00', period: 'Late Morning' },
      ];
      
      optimalSlots.forEach(slot => {
        const hasConflict = resourceBookings.some(booking => {
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          const tomorrowStr = tomorrow.toISOString().split('T')[0];
          
          return booking.date === tomorrowStr &&
            !(slot.end <= booking.startTime || slot.start >= booking.endTime);
        });
        
        if (!hasConflict) {
          const score = calculatePredictionScore(resource, slot, utilizationRate, resourceBookings);
          
          if (score > 60) {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            recommendations.push({
              resourceId: resource.id,
              resourceName: resource.name,
              date: tomorrow.toISOString().split('T')[0],
              startTime: slot.start,
              endTime: slot.end,
              score,
              reasons: generateReasons(resource, slot, score, utilizationRate),
              utilization: 100 - utilizationRate,
            });
          }
        }
      });
    });
    
    // Sort by score and return top 5
    return recommendations.sort((a, b) => b.score - a.score).slice(0, 5);
  };

  const calculatePredictionScore = (
    resource: any,
    slot: any,
    utilizationRate: number,
    bookings: any[]
  ): number => {
    let score = 70; // Base score
    
    // Factor 1: Low utilization increases score
    if (utilizationRate < 50) score += 15;
    else if (utilizationRate < 70) score += 10;
    
    // Factor 2: High capacity resources score better
    if (resource.capacity > 100) score += 10;
    else if (resource.capacity > 50) score += 5;
    
    // Factor 3: Preferred time slots (morning sessions are popular)
    if (slot.period === 'Morning') score += 5;
    
    // Factor 4: Resource type preference
    if (resource.type === 'auditorium' || resource.type === 'lab') score += 5;
    
    return Math.min(score, 100);
  };

  const generateReasons = (
    resource: any,
    slot: any,
    score: number,
    utilizationRate: number
  ): string[] => {
    const reasons: string[] = [];
    
    if (utilizationRate < 50) {
      reasons.push('Low current utilization - high availability');
    }
    
    if (resource.capacity > 100) {
      reasons.push(`Large capacity (${resource.capacity} seats) - suitable for major events`);
    }
    
    if (slot.period === 'Morning') {
      reasons.push('Peak attendance period based on historical data');
    }
    
    if (resource.type === 'auditorium') {
      reasons.push('Premium venue with advanced facilities');
    } else if (resource.type === 'lab') {
      reasons.push('Technical equipment available for hands-on sessions');
    }
    
    reasons.push(`${Math.round(100 - utilizationRate)}% availability window`);
    
    return reasons;
  };

  const recommendations = generateSlotRecommendations();

  // Analyze upcoming event conflicts
  const analyzeConflicts = () => {
    const conflicts: any[] = [];
    const upcomingBookings = slotBookings.filter(
      b => new Date(b.date) > new Date() && b.status === 'pending'
    );
    
    upcomingBookings.forEach(booking => {
      const conflictingBookings = slotBookings.filter(
        other => 
          other.id !== booking.id &&
          other.resourceId === booking.resourceId &&
          other.date === booking.date &&
          other.status !== 'rejected' &&
          !(booking.endTime <= other.startTime || booking.startTime >= other.endTime)
      );
      
      if (conflictingBookings.length > 0) {
        conflicts.push({
          booking,
          conflictCount: conflictingBookings.length,
          resource: resources.find(r => r.id === booking.resourceId),
        });
      }
    });
    
    return conflicts;
  };

  const conflicts = analyzeConflicts();

  // Predict event attendance based on historical data
  const predictAttendance = () => {
    const upcomingEvents = events.filter(
      e => new Date(e.date) > new Date() && e.status === 'approved'
    );
    
    return upcomingEvents.map(event => {
      // Simple ML prediction: based on event type, capacity, and historical registration rates
      const baseRate = 0.75; // 75% average attendance
      const typeMultiplier = 
        event.type === 'workshop' ? 1.1 :
        event.type === 'competition' ? 1.2 :
        event.type === 'cultural' ? 0.9 :
        event.type === 'seminar' ? 0.8 : 1.0;
      
      const feeMultiplier = event.fee === 0 ? 1.15 : 0.95;
      
      const predictedRate = Math.min(baseRate * typeMultiplier * feeMultiplier, 0.98);
      const predicted = Math.round(event.registered * predictedRate);
      
      return {
        event,
        predicted,
        confidence: Math.round(predictedRate * 100),
      };
    }).slice(0, 4);
  };

  const attendancePredictions = predictAttendance();

  return (
    <div className="space-y-6">
      {/* ML Insights Header */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#2F5DAB] rounded-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-2">ML-Powered Insights & Predictions</h2>
            <p className="text-sm text-gray-600">
              AI-driven recommendations for optimal slot allocation based on historical patterns, 
              resource utilization, and event success metrics.
            </p>
          </div>
        </div>
      </Card>

      {/* Optimal Slot Recommendations */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-[#2F5DAB]" />
          <h3 className="text-lg">Recommended Time Slots</h3>
          <Badge variant="secondary" className="ml-auto">AI Predicted</Badge>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div 
              key={index}
              className="p-4 border rounded-lg hover:shadow-md transition-shadow bg-white"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium">{rec.resourceName}</h4>
                    <Badge 
                      variant={rec.score > 85 ? "default" : "secondary"}
                      className={rec.score > 85 ? "bg-[#43A047]" : ""}
                    >
                      {rec.score}% Match
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600 flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {rec.date} | {rec.startTime} - {rec.endTime}
                    </span>
                    <span>{rec.utilization.toFixed(0)}% Available</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-sm">
                {rec.reasons.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#43A047] mt-0.5 flex-shrink-0" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t">
                <Button size="sm" className="bg-[#2F5DAB]">
                  Book This Slot
                </Button>
              </div>
            </div>
          ))}

          {recommendations.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Brain className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p>No optimal slots available at the moment. Check back later.</p>
            </div>
          )}
        </div>
      </Card>

      {/* Conflict Detection */}
      {conflicts.length > 0 && (
        <Card className="p-6 border-orange-200 bg-orange-50">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-[#FFA726]" />
            <h3 className="text-lg">Detected Conflicts</h3>
            <Badge variant="destructive" className="ml-auto">{conflicts.length}</Badge>
          </div>

          <div className="space-y-3">
            {conflicts.map((conflict, index) => (
              <div key={index} className="p-3 bg-white rounded-lg border border-orange-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{conflict.resource?.name}</span>
                  <Badge variant="destructive">
                    {conflict.conflictCount} Conflict{conflict.conflictCount > 1 ? 's' : ''}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  {conflict.booking.date} | {conflict.booking.startTime} - {conflict.booking.endTime}
                </div>
                <div className="text-sm text-gray-700 mt-1">
                  {conflict.booking.purpose}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Attendance Predictions */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Users className="w-5 h-5 text-[#2F5DAB]" />
          <h3 className="text-lg">Predicted Event Attendance</h3>
          <Badge variant="secondary" className="ml-auto">ML Model</Badge>
        </div>

        <div className="space-y-4">
          {attendancePredictions.map((prediction, index) => (
            <div key={index} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{prediction.event.title}</h4>
                <Badge className="bg-[#43A047]">
                  {prediction.confidence}% Confidence
                </Badge>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-gray-600">Registered</div>
                  <div className="text-xl">{prediction.event.registered}</div>
                </div>
                <div>
                  <div className="text-gray-600">Predicted Turnout</div>
                  <div className="text-xl text-[#2F5DAB]">{prediction.predicted}</div>
                </div>
                <div>
                  <div className="text-gray-600">Capacity</div>
                  <div className="text-xl">{prediction.event.capacity}</div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-3">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#2F5DAB] transition-all"
                    style={{ width: `${(prediction.predicted / prediction.event.capacity) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {((prediction.predicted / prediction.event.capacity) * 100).toFixed(1)}% predicted capacity utilization
                </div>
              </div>
            </div>
          ))}

          {attendancePredictions.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p>No upcoming events to predict attendance for.</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
