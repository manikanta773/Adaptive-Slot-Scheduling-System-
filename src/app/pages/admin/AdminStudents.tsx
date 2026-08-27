import { useState } from 'react';
import { Plus, Upload, Search, Edit, Trash2, Download } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';

export default function AdminStudents() {
  const [searchTerm, setSearchTerm] = useState('');
  const { students } = useData();

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Students</h1>
          <p className="text-gray-600">Manage student records and data</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </Button>
          <Button className="bg-[#2F5DAB] hover:bg-[#1e3a70]">
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Search and Actions */}
      <Card className="p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by name, roll number, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </Card>

      {/* Students Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4">Roll Number</th>
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Department</th>
                <th className="text-left p-4">Year</th>
                <th className="text-left p-4">Phone</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{student.rollNumber}</td>
                  <td className="p-4">{student.name}</td>
                  <td className="p-4 text-gray-600">{student.email}</td>
                  <td className="p-4">{student.department}</td>
                  <td className="p-4">{student.year}</td>
                  <td className="p-4 text-gray-600">{student.phone}</td>
                  <td className="p-4">
                    <Badge className={student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'} variant="secondary">
                      {student.status}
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
          <div className="text-2xl mb-1">{students.length}</div>
          <div className="text-sm text-gray-600">Total Students</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-green-600 mb-1">
            {students.filter(s => s.status === 'active').length}
          </div>
          <div className="text-sm text-gray-600">Active</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl mb-1">
            {new Set(students.map(s => s.department)).size}
          </div>
          <div className="text-sm text-gray-600">Departments</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl mb-1">
            {new Set(students.map(s => s.year)).size}
          </div>
          <div className="text-sm text-gray-600">Year Groups</div>
        </Card>
      </div>
    </div>
  );
}
