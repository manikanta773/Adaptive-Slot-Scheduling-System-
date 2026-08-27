import { Save } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { Switch } from '../../components/ui/switch';
import { toast } from 'sonner';

export default function FacultySettings() {
  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account preferences</p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl mb-4">Profile Information</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" className="mt-1" disabled />
          </div>
          <div>
            <Label htmlFor="department">Department</Label>
            <Input id="department" className="mt-1" />
          </div>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button className="bg-[#43A047] hover:bg-[#2e7d32]" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
        <Button variant="outline">Reset</Button>
      </div>
    </div>
  );
}