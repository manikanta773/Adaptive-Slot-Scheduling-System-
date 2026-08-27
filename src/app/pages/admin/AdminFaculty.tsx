import { useState } from 'react';
import { Plus, Upload, Search, Edit, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';

export default function AdminFaculty() {
  const [searchTerm, setSearchTerm] = useState('');
  const { faculty } = useData();

  const filteredFaculty = faculty.filter(facultyMember =>
    facultyMember.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    facultyMember.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    facultyMember.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      principal: 'bg-purple-100 text-purple-700',
      hod: 'bg-blue-100 text-blue-700',
      faculty: 'bg-green-100 text-green-700',
    };
    return colors[role] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Faculty</h1>
          <p className="text-gray-600">Manage faculty members and roles</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </Button>
          <Button className="bg-[#2F5DAB] hover:bg-[#1e3a70]">
            <Plus className="w-4 h-4 mr-2" />
            Add Faculty
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by name, email, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      {/* Faculty Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Department</th>
                <th className="text-left p-4">Designation</th>
                <th className="text-left p-4">Role</th>
                <th className="text-left p-4">Phone</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFaculty.map((faculty) => (
                <tr key={faculty.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{faculty.name}</td>
                  <td className="p-4 text-gray-600">{faculty.email}</td>
                  <td className="p-4">{faculty.department}</td>
                  <td className="p-4">{faculty.designation}</td>
                  <td className="p-4">
                    <Badge className={getRoleBadgeColor(faculty.role)} variant="secondary">
                      {faculty.role.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="p-4 text-gray-600">{faculty.phone}</td>
                  <td className="p-4">
                    <Badge className={faculty.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'} variant="secondary">
                      {faculty.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="text-2xl mb-1">{faculty.length}</div>
          <div className="text-sm text-gray-600">Total Faculty</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-purple-600 mb-1">
            {faculty.filter(f => f.role === 'principal').length}
          </div>
          <div className="text-sm text-gray-600">Principal</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-blue-600 mb-1">
            {faculty.filter(f => f.role === 'hod').length}
          </div>
          <div className="text-sm text-gray-600">HODs</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-green-600 mb-1">
            {faculty.filter(f => f.role === 'faculty').length}
          </div>
          <div className="text-sm text-gray-600">Faculty</div>
        </Card>
      </div>
    </div>
  );
}
