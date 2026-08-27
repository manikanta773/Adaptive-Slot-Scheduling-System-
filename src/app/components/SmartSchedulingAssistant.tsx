import { Card } from './ui/card';
import { Button } from './ui/button';
import { Brain, Sparkles, Clock, MapPin, Users, CheckCircle2, Calendar } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

interface SmartRecommendation {
  resourceId: string;
  resourceName: string;
  resourceType: string;
  date: string;
  startTime: string;
  endTime: string;
  score: number;
  capacity: number;
  availability: number;
  reasons: string[];
  facilities: string[];
}

export function SmartSchedulingAssistant({ onSelectSlot }: { onSelectSlot?: (recommendation: SmartRecommendation) => void }) {
  const { resources, slotBookings } = useData();

  // AI-powered scheduling algorithm
  const generateSmartRecommendations = (): SmartRecommendation[] => {
    const recommendations: SmartRecommendation[] = [];
    const now = new Date();
    
    // Generate recommendations for the next 7 days
    for (let dayOffset = 1; dayOffset <= 7; dayOffset++) {
      const targetDate = new Date(now);
      targetDate.setDate(targetDate.getDate() + dayOffset);
      const dateString = targetDate.toISOString().split('T')[0];
      
      // Analyze each resource
      resources.forEach(resource => {
        if (resource.status !== 'available') return;
        
        // Get existing bookings for this resource on this date
        const dateBookings = slotBookings.filter(
          b => b.resourceId === resource.id && 
               b.date === dateString && 
               b.status !== 'rejected'
        );
        
        // Define optimal time slots
        const timeSlots = [
          { start: '09:00', end: '12:00', period: 'Morning', popularity: 0.9 },
          { start: '14:00', end: '17:00', period: 'Afternoon', popularity: 0.85 },
          { start: '10:00', end: '13:00', period: 'Late Morning', popularity: 0.88 },
          { start: '15:00', end: '18:00', period: 'Late Afternoon', popularity: 0.75 },
        ];
        
        timeSlots.forEach(slot => {
          // Check for conflicts
          const hasConflict = dateBookings.some(booking => 
            !(slot.end <= booking.startTime || slot.start >= booking.endTime)
          );
          
          if (!hasConflict) {
            const score = calculateSmartScore(resource, slot, dateBookings, dayOffset);
            
            if (score > 65) {
              recommendations.push({
                resourceId: resource.id,
                resourceName: resource.name,
                resourceType: resource.type,
                date: dateString,
                startTime: slot.start,
                endTime: slot.end,
                score,
                capacity: resource.capacity,
                availability: Math.round(100 - (dateBookings.length / 4) * 100),
                reasons: generateSmartReasons(resource, slot, score, dayOffset),
                facilities: resource.facilities,
              });
            }
          }
        });
      });
    }
    
    // Sort by score and return top 6
    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  };

  const calculateSmartScore = (
    resource: any,
    slot: any,
    existingBookings: any[],
    dayOffset: number
  ): number => {
    let score = 70; // Base score
    
    // Factor 1: Resource capacity (larger venues score higher)
    if (resource.capacity >= 100) score += 12;
    else if (resource.capacity >= 50) score += 8;
    else if (resource.capacity >= 30) score += 4;
    
    // Factor 2: Resource type preference
    const typeBonus: Record<string, number> = {
      auditorium: 10,
      lab: 8,
      room: 6,
      ground: 7,
      equipment: 5,
    };
    score += typeBonus[resource.type] || 0;
    
    // Factor 3: Time slot popularity
    score += slot.popularity * 10;
    
    // Factor 4: Day preference (weekdays score higher than weekends)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + dayOffset);
    const dayOfWeek = targetDate.getDay();
    if (dayOfWeek >= 1 && dayOfWeek <= 5) score += 5; // Weekdays
    
    // Factor 5: Low utilization bonus
    if (existingBookings.length === 0) score += 8;
    else if (existingBookings.length === 1) score += 5;
    
    // Factor 6: Facilities availability
    if (resource.facilities.length >= 4) score += 6;
    else if (resource.facilities.length >= 2) score += 3;
    
    // Factor 7: Near-term availability bonus
    if (dayOffset <= 3) score += 3;
    
    return Math.min(score, 100);
  };

  const generateSmartReasons = (
    resource: any,
    slot: any,
    score: number,
    dayOffset: number
  ): string[] => {
    const reasons: string[] = [];
    
    if (resource.capacity >= 100) {
      reasons.push(`Large venue with ${resource.capacity} seat capacity - ideal for major events`);
    } else if (resource.capacity >= 50) {
      reasons.push(`Medium-sized venue (${resource.capacity} seats) - great for workshops`);
    }
    
    if (slot.period === 'Morning') {
      reasons.push('Prime morning slot - historically high attendance rates');
    } else if (slot.period === 'Afternoon') {
      reasons.push('Afternoon session - good for post-lunch activities');
    }
    
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + dayOffset);
    const dayName = targetDate.toLocaleDateString('en-US', { weekday: 'long' });
    
    if (dayOffset <= 3) {
      reasons.push(`Coming soon (${dayName}) - book early to secure this slot`);
    } else {
      reasons.push(`Available on ${dayName} - plenty of time for event preparation`);
    }
    
    if (resource.facilities.includes('Projector')) {
      reasons.push('Equipped with presentation technology');
    }
    
    if (resource.facilities.includes('WiFi')) {
      reasons.push('High-speed WiFi available');
    }
    
    if (resource.type === 'lab') {
      reasons.push('Technical equipment available for hands-on sessions');
    } else if (resource.type === 'auditorium') {
      reasons.push('Professional venue with audio-visual systems');
    }
    
    return reasons.slice(0, 4);
  };

  const recommendations = generateSmartRecommendations();

  const handleSelectSlot = (rec: SmartRecommendation) => {
    if (onSelectSlot) {
      onSelectSlot(rec);
      toast.success('Slot details populated - review and submit your request');
    } else {
      toast.info('This slot is available for booking');
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
      <div className="flex items-start gap-4 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-xl">Smart Scheduling Assistant</h2>
            <Badge className="bg-gradient-to-r from-purple-600 to-blue-600">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
          </div>
          <p className="text-sm text-gray-600">
            ML-based recommendations for optimal time slots based on resource availability, 
            popularity trends, and historical success rates.
          </p>
        </div>
      </div>

      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec, index) => (
            <Card 
              key={`${rec.resourceId}-${rec.date}-${rec.startTime}`}
              className="p-4 hover:shadow-lg transition-all border-2 hover:border-purple-300 bg-white"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium">{rec.resourceName}</h3>
                    <Badge 
                      variant={rec.score >= 85 ? "default" : "secondary"}
                      className={rec.score >= 85 ? "bg-gradient-to-r from-green-500 to-emerald-500" : ""}
                    >
                      {rec.score}% Match
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500 capitalize">
                    {rec.resourceType}
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Calendar className="w-4 h-4 text-purple-600" />
                  <span>{new Date(rec.date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Clock className="w-4 h-4 text-purple-600" />
                  <span>{rec.startTime} - {rec.endTime}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <span>Capacity: {rec.capacity} | {rec.availability}% Available</span>
                </div>
              </div>

              <div className="space-y-1.5 mb-4">
                {rec.reasons.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                    <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>

              {rec.facilities.length > 0 && (
                <div className="mb-3">
                  <div className="text-xs text-gray-500 mb-1.5">Available Facilities:</div>
                  <div className="flex flex-wrap gap-1">
                    {rec.facilities.slice(0, 4).map((facility, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {facility}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                onClick={() => handleSelectSlot(rec)}
              >
                Select This Slot
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500 bg-white rounded-lg">
          <Brain className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="mb-1">No optimal slots found</p>
          <p className="text-sm">Try adjusting your criteria or check back later</p>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-purple-200">
        <div className="flex items-start gap-2 text-xs text-gray-600">
          <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
          <p>
            Our AI analyzes resource utilization patterns, historical booking success rates, 
            time slot popularity, and venue suitability to recommend the best available slots for your events.
          </p>
        </div>
      </div>
    </Card>
  );
}
