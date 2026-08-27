import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { X, CheckCircle2, Copy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventName: string;
  amount: number;
  onPaymentComplete?: () => void;
}

export function PaymentModal({
  isOpen,
  onClose,
  eventName,
  amount,
  onPaymentComplete,
}: PaymentModalProps) {
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "completed">("pending");
  const upiId = "institution@upi";
  const upiLink = `upi://pay?pa=${upiId}&pn=Campus&am=${amount}&cu=INR&tn=Payment for ${eventName}`;

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId);
    toast.success("UPI ID copied to clipboard");
  };

  const handlePaymentConfirm = () => {
    setPaymentStatus("completed");
    setTimeout(() => {
      toast.success("Payment successful!");
      onPaymentComplete?.();
      onClose();
      setPaymentStatus("pending");
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        {paymentStatus === "pending" ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-center">Pay via UPI</DialogTitle>
              <DialogDescription className="text-center">Scan QR code or copy UPI ID to complete payment</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col items-center space-y-6 py-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">{eventName}</p>
                <p className="text-3xl font-bold text-[#2F5DAB] mt-2">₹{amount}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border-2 border-[#2F5DAB]/20">
                <QRCodeSVG value={upiLink} size={200} level="H" />
              </div>

              <div className="w-full space-y-3">
                <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <div>
                    <p className="text-xs text-muted-foreground">UPI ID</p>
                    <p className="font-mono text-sm font-semibold">{upiId}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCopyUPI}
                    className="shrink-0"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>

                <div className="text-xs text-muted-foreground text-center">
                  Scan QR code or copy UPI ID to make payment
                </div>
              </div>

              <div className="flex gap-2 w-full">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handlePaymentConfirm} className="flex-1">
                  I've Paid
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center space-y-4 py-8">
            <div className="w-16 h-16 bg-[#43A047]/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-[#43A047]" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg">Payment Successful!</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Your registration is confirmed
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
