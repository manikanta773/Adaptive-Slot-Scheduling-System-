import { Award, Download, CheckCircle, Eye } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';

export default function StudentCertificates() {
  const { events } = useData();
  const eventsWithCertificates = events.filter(e => e.certificateReady);

  const handleDownload = (eventTitle: string) => {
    toast.success(`Certificate for "${eventTitle}" downloaded`);
  };

  const handlePreview = (eventTitle: string) => {
    toast.info(`Opening preview for "${eventTitle}"`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">My Certificates</h1>
        <p className="text-gray-600">Download and view your earned certificates</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl">{eventsWithCertificates.length}</div>
              <div className="text-sm text-gray-600">Total Certificates</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl">{eventsWithCertificates.length}</div>
              <div className="text-sm text-gray-600">Ready to Download</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl">{eventsWithCertificates.length}</div>
              <div className="text-sm text-gray-600">Downloaded</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Certificates List */}
      {eventsWithCertificates.length === 0 ? (
        <Card className="p-12 text-center">
          <Award className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl mb-2">No Certificates Yet</h3>
          <p className="text-gray-500 mb-6">
            Attend events and complete them to earn certificates
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {eventsWithCertificates.map(event => (
            <Card key={event.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg">{event.title}</h3>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Ready
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Completed on {event.date} • Organized by {event.organizer}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        Certificate of Participation
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handlePreview(event.title)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    className="bg-[#8E24AA] hover:bg-[#7b1fa2]"
                    onClick={() => handleDownload(event.title)}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Certificate Info */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Award className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-medium mb-1">About Certificates</h3>
            <div className="text-sm text-gray-700 space-y-1">
              <p>• Certificates are generated automatically after event completion</p>
              <p>• Only participants with verified attendance receive certificates</p>
              <p>• All certificates are digitally signed and verified</p>
              <p>• You can download certificates multiple times</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
