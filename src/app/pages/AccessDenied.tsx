import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { ShieldAlert, Home } from 'lucide-react';

export default function AccessDenied() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleGoToDashboard = () => {
    if (user) {
      const dashboardPaths = {
        admin: '/admin',
        faculty: '/faculty',
        'club-lead': '/club-lead',
        student: '/student',
      };
      navigate(dashboardPaths[user.role!]);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-10 h-10 text-red-600" />
          </div>
          
          <h1 className="text-3xl mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-8">
            You don't have permission to access this page. This content is restricted to specific user roles.
          </p>

          {user && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-gray-600 mb-1">Current Role:</p>
              <p className="text-lg capitalize">{user.role?.replace('-', ' ')}</p>
            </div>
          )}

          <Button 
            onClick={handleGoToDashboard}
            className="w-full bg-[#2F5DAB] hover:bg-[#1e3a70]"
            size="lg"
          >
            <Home className="w-4 h-4 mr-2" />
            Go to My Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
