import { Award, Download, Eye, Info, CheckCircle, Clock } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';

export default function FacultyCertificates() {
  const { events } = useData();
  const eventsWithCertificates = events.filter(e => e.status === 'approved');

  const handleViewSample = (eventTitle: string) => {
    toast.info(`Viewing sample certificate for: ${eventTitle}`);
  };

  const handleDownloadAll = (eventTitle: string) => {
    toast.success(`Downloading all certificates for: ${eventTitle}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Certificates</h1>
        <p className="text-gray-600">Monitor and view certificate generation (Published by Club Leads)</p>
      </div>

      {/* Info Alert */}
      <Alert className="bg-blue-50 border-blue-200">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription>
          <div className="text-blue-900">
            <strong>Note:</strong> Certificate authorization and publishing is exclusively managed by Club Leads. 
            As faculty, you can view and download certificates for monitoring and verification purposes only.
          </div>
        </AlertDescription>
      </Alert>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-500 rounded-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-700">
                {eventsWithCertificates.filter(e => e.certificateReady).length}
              </div>
              <div className="text-sm text-gray-600">Certificates Ready</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-500 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-700">
                {eventsWithCertificates.filter(e => !e.certificateReady).length}
              </div>
              <div className="text-sm text-gray-600">Pending Authorization</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500 rounded-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-700">
                {eventsWithCertificates.reduce((sum, e) => sum + (e.registered || 0), 0)}
              </div>
              <div className="text-sm text-gray-600">Total Participants</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Certificates List */}
      <div className="space-y-4">
        {eventsWithCertificates.map(event => (
          <Card key={event.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-medium">{event.title}</h3>
                  {event.certificateReady ? (
                    <Badge className="bg-[#43A047] text-white">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Published by Club Lead
                    </Badge>
                  ) : (
                    <Badge className="bg-[#FFA726] text-white">
                      <Clock className="w-3 h-3 mr-1" />
                      Awaiting Club Lead Authorization
                    </Badge>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600 mb-3">
                  <div>
                    <span className="font-medium">Date:</span> {event.date}
                  </div>
                  <div>
                    <span className="font-medium">Participants:</span> {event.registered}
                  </div>
                  <div>
                    <span className="font-medium">Venue:</span> {event.venue}
                  </div>
                </div>

                {event.description && (
                  <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>
                )}
              </div>
              
              <div className="flex gap-2 ml-6">
                {event.certificateReady ? (
                  <>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="gap-2"
                      onClick={() => handleViewSample(event.title)}
                    >
                      <Eye className="w-4 h-4" />
                      View Sample
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-[#2F5DAB] hover:bg-[#1e3a70] gap-2"
                      onClick={() => handleDownloadAll(event.title)}
                    >
                      <Download className="w-4 h-4" />
                      Download All
                    </Button>
                  </>
                ) : (
                  <Button size="sm" variant="outline" disabled className="gap-2">
                    <Clock className="w-4 h-4" />
                    Awaiting Authorization
                  </Button>
                )}
              </div>
            </div>

            {/* Certificate Details when ready */}
            {event.certificateReady && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      <span>Certificate Template: Standard Event</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">Verified & Signed by Club Lead</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {eventsWithCertificates.length === 0 && (
        <Card className="p-12 text-center">
          <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg mb-2">No Events with Certificates</h3>
          <p className="text-gray-600">Certificates will appear here once events are approved and Club Leads publish them</p>
        </Card>
      )}

      {/* Role Information */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-purple-500 rounded-lg">
            <Info className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-purple-900 mb-2">Faculty Certificate Access</h3>
            <ul className="space-y-2 text-sm text-purple-800">
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span><strong>View Only:</strong> Faculty can monitor and view all certificates published by Club Leads</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span><strong>Download:</strong> Download certificates for verification and record-keeping purposes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span><strong>No Authorization:</strong> Certificate generation and publishing authorization is exclusively handled by Club Leads</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span><strong>Verification:</strong> Faculty can verify certificate authenticity and participant lists</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}