import { Save, User, Mail, Phone, BookOpen, Calendar } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';

export default function StudentProfile() {
  const { user } = useAuth();

  const handleSave = () => {
    toast.success('Profile updated successfully');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl mb-2">My Profile</h1>
        <p className="text-gray-600">Manage your personal information</p>
      </div>

      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-3xl">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <h2 className="text-2xl mb-1">{user?.name}</h2>
            <div className="text-gray-600">{user?.email}</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                Student
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                Active
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Personal Information */}
      <Card className="p-6">
        <h3 className="text-xl mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="name" defaultValue={user?.name} className="pl-10" />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email Address</Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="email" type="email" defaultValue={user?.email} className="pl-10" disabled />
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative mt-1">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="phone" defaultValue="+91 9876543210" className="pl-10" />
            </div>
          </div>

          <div>
            <Label htmlFor="roll">Roll Number</Label>
            <Input id="roll" defaultValue="EC21001" className="mt-1" disabled />
          </div>
        </div>
      </Card>

      {/* Academic Information */}
      <Card className="p-6">
        <h3 className="text-xl mb-4">Academic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="department">Department</Label>
            <div className="relative mt-1">
              <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="department" defaultValue={user?.department} className="pl-10" disabled />
            </div>
          </div>

          <div>
            <Label htmlFor="year">Current Year</Label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="year" defaultValue="3rd Year" className="pl-10" disabled />
            </div>
          </div>

          <div>
            <Label htmlFor="batch">Batch</Label>
            <Input id="batch" defaultValue="2021-2025" className="mt-1" disabled />
          </div>

          <div>
            <Label htmlFor="section">Section</Label>
            <Input id="section" defaultValue="A" className="mt-1" disabled />
          </div>
        </div>
      </Card>

      {/* Activity Stats */}
      <Card className="p-6">
        <h3 className="text-xl mb-4">Activity Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl text-purple-600 mb-1">3</div>
            <div className="text-sm text-gray-600">Events Registered</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl text-blue-600 mb-1">2</div>
            <div className="text-sm text-gray-600">Events Attended</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl text-green-600 mb-1">1</div>
            <div className="text-sm text-gray-600">Certificates Earned</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl text-orange-600 mb-1">₹200</div>
            <div className="text-sm text-gray-600">Total Spent</div>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button className="bg-[#8E24AA] hover:bg-[#7b1fa2]" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
        <Button variant="outline">Cancel</Button>
      </div>
    </div>
  );
}
