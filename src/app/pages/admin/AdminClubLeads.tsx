import { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useData } from '../../contexts/DataContext';

export default function AdminClubLeads() {
  const [searchTerm, setSearchTerm] = useState('');
  const { clubLeads } = useData();

  const filteredClubLeads = clubLeads.filter(lead =>
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.clubName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Club Leads</h1>
          <p className="text-gray-600">Manage student club leaders</p>
        </div>
        <Button className="bg-[#2F5DAB] hover:bg-[#1e3a70]">
          <Plus className="w-4 h-4 mr-2" />
          Add Club Lead
        </Button>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by name, club, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      {/* Club Leads Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4">Student ID</th>
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Club Name</th>
                <th className="text-left p-4">Department</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Phone</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClubLeads.map((lead) => (
                <tr key={lead.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{lead.studentId}</td>
                  <td className="p-4">{lead.name}</td>
                  <td className="p-4">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                      {lead.clubName}
                    </Badge>
                  </td>
                  <td className="p-4">{lead.department}</td>
                  <td className="p-4 text-gray-600">{lead.email}</td>
                  <td className="p-4 text-gray-600">{lead.phone}</td>
                  <td className="p-4">
                    <Badge className={lead.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'} variant="secondary">
                      {lead.status}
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="text-2xl mb-1">{clubLeads.length}</div>
          <div className="text-sm text-gray-600">Total Club Leads</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-green-600 mb-1">
            {clubLeads.filter(l => l.status === 'active').length}
          </div>
          <div className="text-sm text-gray-600">Active</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl mb-1">
            {new Set(clubLeads.map(l => l.clubName)).size}
          </div>
          <div className="text-sm text-gray-600">Total Clubs</div>
        </Card>
      </div>
    </div>
  );
}
