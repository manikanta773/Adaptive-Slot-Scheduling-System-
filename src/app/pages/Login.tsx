import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { GraduationCap, User, Lock, Mail } from 'lucide-react';
import { toast } from 'sonner';
import institutionLogo from '../../assets/3f598f55a62c15d4d9da718fc09609815226c736.png';

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'faculty' | 'club-lead' | 'student' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const roles = [
    { id: 'admin', label: 'Admin', description: 'System & Data Management', color: 'bg-blue-600', demo: 'admin@asss.edu' },
    { id: 'faculty', label: 'Faculty / Principal', description: 'Approvals & Oversight', color: 'bg-green-600', demo: 'principal@asss.edu' },
    { id: 'club-lead', label: 'Club Lead', description: 'Event Management', color: 'bg-orange-600', demo: 'club@asss.edu' },
    { id: 'student', label: 'Student', description: 'Event Participation', color: 'bg-purple-600', demo: 'student@asss.edu' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedRole) {
      toast.error('Please select a role');
      return;
    }

    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    // Mock credentials
    const validCredentials = {
      'admin@asss.edu': { role: 'admin', path: '/admin' },
      'principal@asss.edu': { role: 'faculty', path: '/faculty' },
      'club@asss.edu': { role: 'club-lead', path: '/club-lead' },
      'student@asss.edu': { role: 'student', path: '/student' },
    };

    const credentials = validCredentials[email as keyof typeof validCredentials];
    
    if (credentials && credentials.role === selectedRole && password === 'password') {
      login(email, password, selectedRole);
      toast.success(`Welcome! Redirecting to ${selectedRole} portal...`);
      setTimeout(() => navigate(credentials.path), 500);
    } else {
      toast.error('Invalid credentials or role mismatch');
    }
  };

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Panel - Branding */}
            <div className="bg-gradient-to-br from-[#2F5DAB] to-[#1e3a70] p-12 text-white flex flex-col justify-center">
              <div className="mb-8">
                <img 
                  src={institutionLogo} 
                  alt="MLRIT-ASSS" 
                  className="h-20 mb-6 object-contain bg-white rounded-lg p-2"
                />
                <h1 className="text-4xl mb-2">MLRIT-ASSS</h1>
                <p className="text-xl text-blue-100">Adaptive Slot Scheduling System</p>
                <p className="text-sm text-blue-200 mt-2">MLR Institute of Technology</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h3 className="text-sm text-blue-200 mb-2">Demo Credentials</h3>
                  <div className="text-xs space-y-1 text-blue-100">
                    <p>Email: any role email below</p>
                    <p>Password: password</p>
                  </div>
                </div>
                
                <div className="text-sm text-blue-100">
                  <p className="mb-2">✓ Multi-role access control</p>
                  <p className="mb-2">✓ Real-time scheduling & approvals</p>
                  <p className="mb-2">✓ QR payment integration</p>
                  <p>✓ Digital certificates & analytics</p>
                </div>
              </div>
            </div>

            {/* Right Panel - Login Form */}
            <div className="p-12">
              <div className="mb-8">
                <h2 className="text-3xl mb-2">Welcome Back</h2>
                <p className="text-gray-600">Select your role and sign in to continue</p>
              </div>

              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => {
                      setSelectedRole(role.id as any);
                      fillDemo(role.demo);
                    }}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      selectedRole === role.id
                        ? 'border-[#2F5DAB] bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded ${role.color} mb-2 flex items-center justify-center`}>
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-sm">{role.label}</div>
                    <div className="text-xs text-gray-500">{role.description}</div>
                  </button>
                ))}
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-[#2F5DAB] hover:bg-[#1e3a70]"
                  size="lg"
                >
                  Sign In
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-gray-500">
                <p>Protected by institutional authentication</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
