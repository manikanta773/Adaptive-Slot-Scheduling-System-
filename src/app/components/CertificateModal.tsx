import { Download, Award } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  eventName: string;
  date: string;
  certificateId: string;
}

export function CertificateModal({
  isOpen,
  onClose,
  studentName,
  eventName,
  date,
  certificateId,
}: CertificateModalProps) {
  const handleDownload = () => {
    toast.success("Certificate downloaded successfully!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#FFA726]" />
            Certificate of Participation
          </DialogTitle>
          <DialogDescription>Preview and download your certificate</DialogDescription>
        </DialogHeader>
        
        <div className="relative bg-gradient-to-br from-white to-[#EBF2FC] border-4 border-[#2F5DAB] rounded-xl p-8 my-4">
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-[#FFA726] rounded-tl-lg"></div>
          <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-[#FFA726] rounded-tr-lg"></div>
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-[#FFA726] rounded-bl-lg"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-[#FFA726] rounded-br-lg"></div>

          <div className="text-center space-y-6 py-8">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#2F5DAB] to-[#1e3a6b] rounded-full flex items-center justify-center">
              <Award className="w-12 h-12 text-white" />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#2F5DAB] mb-2">
                Certificate of Participation
              </h2>
              <p className="text-sm text-muted-foreground">
                This is to certify that
              </p>
            </div>

            <div className="py-4 border-b-2 border-[#2F5DAB]/20">
              <p className="text-4xl font-bold text-foreground">
                {studentName}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                has successfully participated in
              </p>
              <p className="text-2xl font-semibold text-[#2F5DAB]">
                {eventName}
              </p>
            </div>

            <div className="flex justify-center gap-12 pt-6">
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Date</p>
                <p className="font-semibold">{date}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Certificate ID</p>
                <p className="font-mono text-sm font-semibold">{certificateId}</p>
              </div>
            </div>

            <div className="flex justify-around pt-8">
              <div className="text-center">
                <div className="border-t-2 border-[#2F5DAB] w-40 mb-2"></div>
                <p className="text-sm font-semibold">Event Coordinator</p>
              </div>
              <div className="text-center">
                <div className="border-t-2 border-[#2F5DAB] w-40 mb-2"></div>
                <p className="text-sm font-semibold">Principal</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Close
          </Button>
          <Button onClick={handleDownload} className="flex-1 gap-2">
            <Download className="w-4 h-4" />
            Download Certificate
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
