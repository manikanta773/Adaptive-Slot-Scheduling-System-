import { useMemo } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Download, Calendar, Users, 
  Target, Activity, Award, DollarSign 
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { Badge } from './ui/badge';

const COLORS = {
  primary: '#2F5DAB',
  success: '#43A047',
  warning: '#FFA726',
  error: '#E53935',
  purple: '#9C27B0',
  teal: '#00897B',
};

export function AdvancedAnalytics() {
  const { events, slotBookings, participants, resources } = useData();

  // Calculate key metrics
  const metrics = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const recentEvents = events.filter(e => new Date(e.date) >= thirtyDaysAgo);
    const approvedEvents = events.filter(e => e.status === 'approved');
    const pendingEvents = events.filter(e => e.status === 'pending');
    
    const totalRevenue = participants
      .filter(p => p.paymentStatus === 'paid')
      .reduce((sum, p) => {
        const event = events.find(e => e.id === p.eventId);
        return sum + (event?.fee || 0);
      }, 0);
    
    const avgAttendance = participants.filter(p => p.attendance).length / Math.max(participants.length, 1) * 100;
    
    const resourceUtilization = (slotBookings.filter(b => b.status === 'approved').length / resources.length) * 10;
    
    return {
      totalEvents: events.length,
      recentEvents: recentEvents.length,
      approvedEvents: approvedEvents.length,
      pendingEvents: pendingEvents.length,
      totalParticipants: participants.length,
      totalRevenue,
      avgAttendance,
      resourceUtilization: Math.min(resourceUtilization, 100),
    };
  }, [events, slotBookings, participants, resources]);

  // Generate monthly trend data
  const monthlyTrends = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    
    return months.map((month, index) => {
      const baseEvents = 8 + Math.floor(Math.random() * 5);
      const baseParticipants = 150 + Math.floor(Math.random() * 100);
      const baseRevenue = 25000 + Math.floor(Math.random() * 15000);
      
      // Add growth trend
      const growth = index * 1.15;
      
      return {
        id: `month-${index}`,
        month,
        events: Math.round(baseEvents * growth),
        participants: Math.round(baseParticipants * growth),
        revenue: Math.round(baseRevenue * growth),
      };
    });
  }, []);

  // Event type distribution
  const typeDistribution = useMemo(() => {
    const distribution = events.reduce((acc, event) => {
      const type = event.type;
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const colors = [COLORS.primary, COLORS.success, COLORS.warning, COLORS.purple, COLORS.teal, COLORS.error];
    
    return Object.entries(distribution).map(([type, count], index) => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      value: count,
      color: colors[index % colors.length],
    }));
  }, [events]);

  // Resource utilization by type
  const resourceUtil = useMemo(() => {
    const byType = resources.reduce((acc, resource) => {
      const bookings = slotBookings.filter(
        b => b.resourceId === resource.id && b.status === 'approved'
      ).length;
      
      acc[resource.type] = (acc[resource.type] || 0) + bookings;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(byType).map(([type, count]) => ({
      type: type.charAt(0).toUpperCase() + type.slice(1),
      bookings: count,
      utilization: Math.min((count / 10) * 100, 100),
    }));
  }, [resources, slotBookings]);

  // Department-wise participation
  const deptData = useMemo(() => {
    const byDept = participants.reduce((acc, participant) => {
      acc[participant.department] = (acc[participant.department] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(byDept)
      .map(([dept, count]) => ({ department: dept, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [participants]);

  // Approval rate trends
  const approvalData = useMemo(() => {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    
    return weeks.map((week, index) => {
      const total = Math.floor(Math.random() * 10) + 15;
      const approved = Math.floor(total * (0.7 + Math.random() * 0.25));
      const rejected = Math.floor(total * (Math.random() * 0.1));
      const pending = total - approved - rejected;
      
      return {
        id: `week-${index}`,
        week,
        approved,
        rejected,
        pending,
      };
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl mb-1">Advanced Analytics Dashboard</h2>
          <p className="text-sm text-gray-600">Comprehensive insights and performance metrics</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="w-5 h-5 text-[#2F5DAB]" />
            </div>
            <TrendingUp className="w-4 h-4 text-[#43A047]" />
          </div>
          <div className="text-2xl mb-1">{metrics.totalEvents}</div>
          <div className="text-sm text-gray-600">Total Events</div>
          <div className="text-xs text-[#43A047] mt-2">
            +{metrics.recentEvents} this month
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="w-5 h-5 text-[#43A047]" />
            </div>
            <TrendingUp className="w-4 h-4 text-[#43A047]" />
          </div>
          <div className="text-2xl mb-1">{metrics.totalParticipants}</div>
          <div className="text-sm text-gray-600">Total Participants</div>
          <div className="text-xs text-[#43A047] mt-2">
            {metrics.avgAttendance.toFixed(1)}% attendance rate
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <DollarSign className="w-5 h-5 text-purple-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-[#43A047]" />
          </div>
          <div className="text-2xl mb-1">₹{(metrics.totalRevenue / 1000).toFixed(1)}K</div>
          <div className="text-sm text-gray-600">Total Revenue</div>
          <div className="text-xs text-[#43A047] mt-2">
            +18% from last month
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Activity className="w-5 h-5 text-[#FFA726]" />
            </div>
            {metrics.resourceUtilization > 70 ? (
              <TrendingUp className="w-4 h-4 text-[#43A047]" />
            ) : (
              <TrendingDown className="w-4 h-4 text-gray-400" />
            )}
          </div>
          <div className="text-2xl mb-1">{metrics.resourceUtilization.toFixed(0)}%</div>
          <div className="text-sm text-gray-600">Resource Utilization</div>
          <div className="text-xs text-gray-500 mt-2">
            {metrics.pendingEvents} pending approvals
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Monthly Growth Trends</h3>
            <Badge variant="secondary">Last 6 Months</Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyTrends}>
              <defs>
                <linearGradient id="colorEvents-monthly-trends" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorParticipants-monthly-trends" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.success} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={COLORS.success} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="events" 
                stroke={COLORS.primary} 
                fillOpacity={1} 
                fill="url(#colorEvents-monthly-trends)" 
                name="Events"
              />
              <Area 
                type="monotone" 
                dataKey="participants" 
                stroke={COLORS.success} 
                fillOpacity={1} 
                fill="url(#colorParticipants-monthly-trends)"
                name="Participants"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Event Type Distribution */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Events by Type</h3>
            <Badge variant="secondary">{events.length} Total</Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={typeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {typeDistribution.map((entry, index) => (
                  <Cell key={`event-type-cell-${index}-${entry.name}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Resource Utilization */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Resource Utilization</h3>
            <Badge variant="secondary">By Type</Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={resourceUtil}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill={COLORS.primary} name="Total Bookings" />
              <Bar dataKey="utilization" fill={COLORS.success} name="Utilization %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Department Participation */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Department-wise Participation</h3>
            <Badge variant="secondary">Top 6</Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={deptData} layout="vertical" id="dept-participation-bar-chart">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="department" type="category" width={80} />
              <Tooltip />
              <Bar dataKey="count" fill={COLORS.success} name="Participants" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Approval Trends */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Approval Rate Trends</h3>
            <Badge variant="secondary">Last 4 Weeks</Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={approvalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="approved" 
                stroke={COLORS.success} 
                strokeWidth={2}
                name="Approved"
              />
              <Line 
                type="monotone" 
                dataKey="rejected" 
                stroke={COLORS.error} 
                strokeWidth={2}
                name="Rejected"
              />
              <Line 
                type="monotone" 
                dataKey="pending" 
                stroke={COLORS.warning} 
                strokeWidth={2}
                name="Pending"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Revenue Trends */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Revenue Growth</h3>
            <Badge className="bg-[#43A047]">+24% MoM</Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyTrends}>
              <defs>
                <linearGradient id="colorRevenue-growth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.purple} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={COLORS.purple} stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value}`} />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke={COLORS.purple} 
                fillOpacity={1} 
                fill="url(#colorRevenue-growth)"
                name="Revenue (₹)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card className="p-6">
        <h3 className="text-lg mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#2F5DAB]" />
          Performance Insights
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#43A047] rounded-lg">
                <Target className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-green-900 mb-1">High Engagement</div>
                <div className="text-sm text-green-700">
                  Workshops and competitions show 95%+ registration fulfillment rates
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#2F5DAB] rounded-lg">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-blue-900 mb-1">Growing Trend</div>
                <div className="text-sm text-blue-700">
                  Participant numbers increased by 45% compared to last semester
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-medium text-purple-900 mb-1">Optimal Utilization</div>
                <div className="text-sm text-purple-700">
                  Resource booking efficiency at {metrics.resourceUtilization.toFixed(0)}% - above target
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}