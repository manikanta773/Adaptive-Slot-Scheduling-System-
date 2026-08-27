import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router';
import { Button } from './ui/button';
import { Home, AlertCircle } from 'lucide-react';

export default function RouteErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  let errorMessage: string;
  let errorStatus: string;

  if (isRouteErrorResponse(error)) {
    errorStatus = `${error.status}`;
    errorMessage = error.statusText || 'Page Not Found';
  } else if (error instanceof Error) {
    errorStatus = 'Error';
    errorMessage = error.message;
  } else {
    errorStatus = 'Unknown Error';
    errorMessage = 'An unexpected error occurred';
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-[#F8F9FD]">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-[#E53935]/10 flex items-center justify-center">
            <AlertCircle className="w-12 h-12 text-[#E53935]" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-6xl font-bold text-[#2F5DAB]">{errorStatus}</h1>
          <h2 className="text-2xl font-bold text-[#212121]">{errorMessage}</h2>
          <p className="text-gray-600 max-w-md">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <Button 
          onClick={() => navigate("/")}
          className="bg-[#2F5DAB] hover:bg-[#1e3a6b]"
        >
          <Home className="w-4 h-4 mr-2" />
          Go to Home
        </Button>
      </div>
    </div>
  );
}
