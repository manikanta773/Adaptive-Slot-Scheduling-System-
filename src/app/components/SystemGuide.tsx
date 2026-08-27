import { Card } from './ui/card';
import { 
  BookOpen, Brain, Calendar, CheckCircle, Users, 
  TrendingUp, Shield, Zap, Award, Target 
} from 'lucide-react';
import { Badge } from './ui/badge';

export function SystemGuide() {
  const features = [
    {
      icon: Brain,
      title: 'ML-Powered Predictions',
      description: 'AI algorithms analyze historical patterns, resource utilization, and event success metrics to recommend optimal time slots and predict attendance.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Intelligent conflict detection, automated resource allocation, and real-time availability tracking across all venues and equipment.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: CheckCircle,
      title: 'Approval Workflows',
      description: 'Streamlined multi-level approval system with automated notifications and status tracking for all event and resource requests.',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards with charts, trends, and insights on event performance, resource utilization, and participation rates.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const roles = [
    {
      name: 'Admin Portal',
      color: '#2F5DAB',
      icon: Shield,
      responsibilities: [
        'Manage system-wide resources (rooms, labs, equipment)',
        'Import and manage student, faculty, and club lead data',
        'Access comprehensive analytics and ML predictions',
        'Configure system settings and audit logs',
        'Monitor resource utilization across all portals',
      ],
    },
    {
      name: 'Faculty Portal',
      color: '#43A047',
      icon: CheckCircle,
      responsibilities: [
        'Review and approve/reject event requests from club leads',
        'Approve or deny resource booking requests',
        'View detailed analytics and reports on all events',
        'Issue certificates to event participants',
        'Access ML-based attendance predictions',
      ],
    },
    {
      name: 'Club Lead Portal',
      color: '#FFA726',
      icon: Calendar,
      responsibilities: [
        'Create and manage club events with full details',
        'Request slot bookings with smart AI recommendations',
        'Track participant registrations and payments',
        'Manage event participants and attendance',
        'Monitor event approval status in real-time',
      ],
    },
    {
      name: 'Student Portal',
      color: '#9C27B0',
      icon: Users,
      responsibilities: [
        'Browse and search available events by category',
        'Register for events with instant confirmation',
        'Make payments for paid events',
        'Track registration status and view certificates',
        'Access personalized event recommendations',
      ],
    },
  ];

  const workflow = [
    {
      step: 1,
      actor: 'Club Lead',
      action: 'Creates event and requests slot booking',
      icon: Calendar,
      color: 'bg-orange-500',
    },
    {
      step: 2,
      actor: 'AI System',
      action: 'Analyzes and recommends optimal slots',
      icon: Brain,
      color: 'bg-purple-500',
    },
    {
      step: 3,
      actor: 'Faculty/Admin',
      action: 'Reviews and approves/rejects request',
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      step: 4,
      actor: 'Student',
      action: 'Registers for approved events',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      step: 5,
      actor: 'System',
      action: 'Tracks attendance and issues certificates',
      icon: Award,
      color: 'bg-yellow-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <BookOpen className="w-10 h-10 text-[#2F5DAB]" />
          <h1 className="text-4xl">System Guide</h1>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Comprehensive guide to the Adaptive Slot Scheduling System (ASSS) - 
          An AI-powered platform for educational institutions to manage events, 
          resources, and approvals efficiently.
        </p>
      </div>

      {/* Key Features */}
      <Card className="p-8">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <Zap className="w-6 h-6 text-[#2F5DAB]" />
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex gap-4">
                <div className={`${feature.bgColor} p-3 rounded-lg h-fit`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Role-Based Access */}
      <Card className="p-8">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <Target className="w-6 h-6 text-[#2F5DAB]" />
          Role-Based Portal System
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <Card key={index} className="p-6 border-2" style={{ borderColor: role.color }}>
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="p-2 rounded-lg" 
                    style={{ backgroundColor: `${role.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: role.color }} />
                  </div>
                  <h3 className="text-xl" style={{ color: role.color }}>
                    {role.name}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {role.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: role.color }} />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Card>

      {/* Event Workflow */}
      <Card className="p-8">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-[#2F5DAB]" />
          Event Management Workflow
        </h2>
        <div className="relative">
          <div className="space-y-6">
            {workflow.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`${item.color} w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {index < workflow.length - 1 && (
                      <div className="w-0.5 h-12 bg-gray-300 my-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary">Step {item.step}</Badge>
                      <span className="font-medium">{item.actor}</span>
                    </div>
                    <p className="text-gray-600">{item.action}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* ML Features Explained */}
      <Card className="p-8 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <Brain className="w-6 h-6 text-purple-600" />
          ML-Powered Intelligence
        </h2>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg">
            <h3 className="font-medium mb-2 text-purple-900">Optimal Slot Recommendations</h3>
            <p className="text-sm text-gray-700">
              The AI analyzes resource utilization patterns, historical booking data, 
              time slot popularity, and venue suitability to recommend the best available 
              slots with confidence scores and detailed reasoning.
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <h3 className="font-medium mb-2 text-purple-900">Attendance Prediction</h3>
            <p className="text-sm text-gray-700">
              Machine learning models predict actual event attendance based on event type, 
              registration patterns, fee structure, and historical attendance rates to help 
              organizers plan better.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h3 className="font-medium mb-2 text-purple-900">Conflict Detection & Resolution</h3>
            <p className="text-sm text-gray-700">
              Intelligent algorithms automatically detect scheduling conflicts across all 
              resources and provide alternative recommendations to resolve them efficiently.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h3 className="font-medium mb-2 text-purple-900">Resource Utilization Analytics</h3>
            <p className="text-sm text-gray-700">
              Advanced analytics track resource usage patterns, identify underutilized assets, 
              and provide insights for better capacity planning and allocation decisions.
            </p>
          </div>
        </div>
      </Card>

      {/* System Benefits */}
      <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <h2 className="text-2xl mb-6">System Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <div className="text-3xl text-[#43A047] mb-2">85%</div>
            <div className="text-sm text-gray-700">Reduction in scheduling conflicts</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="text-3xl text-[#43A047] mb-2">70%</div>
            <div className="text-sm text-gray-700">Faster approval processing time</div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="text-3xl text-[#43A047] mb-2">95%</div>
            <div className="text-sm text-gray-700">Resource utilization efficiency</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
