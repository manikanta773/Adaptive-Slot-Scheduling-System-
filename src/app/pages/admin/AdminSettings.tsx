import { Save } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { Switch } from '../../components/ui/switch';
import { toast } from 'sonner';

export default function AdminSettings() {
  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  const handleReset = () => {
    toast.info('Settings reset to defaults');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl mb-2">Settings</h1>
        <p className="text-gray-600">Configure system preferences and defaults</p>
      </div>

      {/* General Settings */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">General Settings</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="institution">Institution Name</Label>
            <Input id="institution" defaultValue="Adaptive Slot Scheduling System" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="timezone">Time Zone</Label>
            <Input id="timezone" defaultValue="Asia/Kolkata (GMT+5:30)" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="academic-year">Academic Year</Label>
            <Input id="academic-year" defaultValue="2025-2026" className="mt-1" />
          </div>
        </div>
      </Card>

      {/* Email Settings */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">Email Settings</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="smtp-server">SMTP Server</Label>
            <Input id="smtp-server" placeholder="smtp.example.com" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="email-from">From Email</Label>
            <Input id="email-from" type="email" placeholder="noreply@asss.edu" className="mt-1" />
          </div>
        </div>
      </Card>

      {/* Features */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">Feature Toggles</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Enable QR Code Payments</div>
              <div className="text-sm text-gray-600">Allow students to pay event fees via QR codes</div>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Auto-Approve Free Events</div>
              <div className="text-sm text-gray-600">Automatically approve events with no registration fee</div>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Digital Certificates</div>
              <div className="text-sm text-gray-600">Enable automated certificate generation</div>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Email Notifications</div>
              <div className="text-sm text-gray-600">Send email notifications for events and approvals</div>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button className="bg-[#2F5DAB] hover:bg-[#1e3a70]" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
        <Button variant="outline" onClick={handleReset}>Reset to Defaults</Button>
      </div>
    </div>
  );
}