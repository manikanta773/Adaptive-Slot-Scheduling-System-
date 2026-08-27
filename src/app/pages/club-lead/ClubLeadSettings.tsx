import { Save } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { Switch } from '../../components/ui/switch';
import { toast } from 'sonner';

export default function ClubLeadSettings() {
  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl mb-2">Settings</h1>
        <p className="text-gray-600">Manage your profile and preferences</p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl mb-4">Profile Information</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="John Doe" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="john.doe@example.com" className="mt-1" disabled />
          </div>
          <div>
            <Label htmlFor="club">Club Name</Label>
            <Input id="club" defaultValue="Tech Club" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="department">Department</Label>
            <Input id="department" defaultValue="Computer Science" className="mt-1" />
          </div>
        </div>
      </Card>

      <Button className="bg-[#FFA726] hover:bg-[#fb8c00]" onClick={handleSave}>
        <Save className="w-4 h-4 mr-2" />
        Save Changes
      </Button>
    </div>
  );
}