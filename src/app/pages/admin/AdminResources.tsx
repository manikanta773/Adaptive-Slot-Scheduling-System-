import { useState } from 'react';
import { Plus, Search, Edit, Trash2, MapPin, Users, UserCheck, UsersRound, Database, Mail, Phone, Building } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { useData } from '../../contexts/DataContext';
import { toast } from 'sonner';

export default function AdminResources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [studentSearch, setStudentSearch] = useState('');
  const [facultySearch, setFacultySearch] = useState('');
  const [clubLeadSearch, setClubLeadSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showResourceDialog, setShowResourceDialog] = useState(false);
  const [showStudentDialog, setShowStudentDialog] = useState(false);
  const [showFacultyDialog, setShowFacultyDialog] = useState(false);
  const [showClubLeadDialog, setShowClubLeadDialog] = useState(false);
  const [editingResource, setEditingResource] = useState<any>(null);
  
  const { resources, students, faculty, clubLeads, slotBookings } = useData();

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || resource.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || resource.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(studentSearch.toLowerCase()) ||
    student.email.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const filteredFaculty = faculty.filter(fac =>
    fac.name.toLowerCase().includes(facultySearch.toLowerCase()) ||
    fac.employeeId.toLowerCase().includes(facultySearch.toLowerCase()) ||
    fac.email.toLowerCase().includes(facultySearch.toLowerCase())
  );

  const filteredClubLeads = clubLeads.filter(lead =>
    lead.name.toLowerCase().includes(clubLeadSearch.toLowerCase()) ||
    lead.clubName.toLowerCase().includes(clubLeadSearch.toLowerCase()) ||
    lead.email.toLowerCase().includes(clubLeadSearch.toLowerCase())
  );

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      lab: 'bg-blue-100 text-blue-700',
      auditorium: 'bg-purple-100 text-purple-700',
      room: 'bg-green-100 text-green-700',
      ground: 'bg-orange-100 text-orange-700',
      equipment: 'bg-pink-100 text-pink-700',
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: 'bg-green-500',
      occupied: 'bg-yellow-500',
      maintenance: 'bg-red-500',
    };
    return colors[status] || 'bg-gray-500';
  };

  // Calculate total approved slots
  const totalApprovedSlots = slotBookings.filter(b => b.status === 'approved').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Resources Management</h1>
          <p className="text-gray-600">Manage facilities, students, faculty, and club leads</p>
        </div>
        <Button 
          className="bg-[#2F5DAB] hover:bg-[#1e3a70]"
          onClick={() => setShowResourceDialog(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New
        </Button>
      </div>

      {/* Overall College Statistics */}
      <Card className="p-6 bg-gradient-to-br from-[#2F5DAB]/5 to-[#2F5DAB]/10 border-[#2F5DAB]/20">
        <h2 className="text-xl mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#2F5DAB]" />
          Overall College Statistics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600">{students.length}</div>
                <div className="text-sm text-gray-600">Students</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">Total enrolled students in college</div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <UserCheck className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-purple-600">{faculty.length}</div>
                <div className="text-sm text-gray-600">Faculty</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">Total faculty members</div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <UsersRound className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green-600">{clubLeads.length}</div>
                <div className="text-sm text-gray-600">Club Leads</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">Active club lead coordinators</div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-[#2F5DAB]/10 rounded-lg">
                <Database className="w-6 h-6 text-[#2F5DAB]" />
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-[#2F5DAB]">{resources.length}</div>
                <div className="text-sm text-gray-600">Resources</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">Total institutional resources</div>
          </div>
        </div>

        {/* Additional metrics row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#2F5DAB] mb-1">
              {resources.reduce((sum, r) => sum + r.capacity, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Seating Capacity</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#43A047] mb-1">
              {totalApprovedSlots}
            </div>
            <div className="text-sm text-gray-600">Approved Event Slots</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {Math.round((resources.filter(r => r.status === 'available').length / resources.length) * 100)}%
            </div>
            <div className="text-sm text-gray-600">Resources Available</div>
          </div>
        </div>
      </Card>

      {/* Tabbed Interface for Different Resource Types */}
      <Tabs defaultValue="facilities" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-gray-100">
          <TabsTrigger value="facilities" className="data-[state=active]:bg-[#2F5DAB] data-[state=active]:text-white">
            <Database className="w-4 h-4 mr-2" />
            Facilities
          </TabsTrigger>
          <TabsTrigger value="students" className="data-[state=active]:bg-[#2F5DAB] data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" />
            Students
          </TabsTrigger>
          <TabsTrigger value="faculty" className="data-[state=active]:bg-[#2F5DAB] data-[state=active]:text-white">
            <UserCheck className="w-4 h-4 mr-2" />
            Faculty
          </TabsTrigger>
          <TabsTrigger value="clubleads" className="data-[state=active]:bg-[#2F5DAB] data-[state=active]:text-white">
            <UsersRound className="w-4 h-4 mr-2" />
            Club Leads
          </TabsTrigger>
        </TabsList>

        {/* Facilities Tab */}
        <TabsContent value="facilities" className="space-y-6 mt-6">
          {/* Search and Filters */}
          <Card className="p-4">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={typeFilter === 'all' ? 'default' : 'outline'}
                  className={typeFilter === 'all' ? 'bg-[#2F5DAB]' : ''}
                  onClick={() => setTypeFilter('all')}
                >
                  All Types
                </Button>
                <Button 
                  variant={typeFilter === 'lab' ? 'default' : 'outline'}
                  className={typeFilter === 'lab' ? 'bg-blue-600' : ''}
                  onClick={() => setTypeFilter('lab')}
                >
                  Lab
                </Button>
                <Button 
                  variant={typeFilter === 'auditorium' ? 'default' : 'outline'}
                  className={typeFilter === 'auditorium' ? 'bg-purple-600' : ''}
                  onClick={() => setTypeFilter('auditorium')}
                >
                  Auditorium
                </Button>
                <Button 
                  variant={typeFilter === 'room' ? 'default' : 'outline'}
                  className={typeFilter === 'room' ? 'bg-green-600' : ''}
                  onClick={() => setTypeFilter('room')}
                >
                  Room
                </Button>
                <Button 
                  variant={typeFilter === 'ground' ? 'default' : 'outline'}
                  className={typeFilter === 'ground' ? 'bg-orange-600' : ''}
                  onClick={() => setTypeFilter('ground')}
                >
                  Ground
                </Button>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  className={statusFilter === 'all' ? 'bg-[#2F5DAB]' : ''}
                  onClick={() => setStatusFilter('all')}
                >
                  All Status
                </Button>
                <Button 
                  variant={statusFilter === 'available' ? 'default' : 'outline'}
                  className={statusFilter === 'available' ? 'bg-[#43A047]' : ''}
                  onClick={() => setStatusFilter('available')}
                >
                  Available
                </Button>
                <Button 
                  variant={statusFilter === 'occupied' ? 'default' : 'outline'}
                  className={statusFilter === 'occupied' ? 'bg-[#FFA726]' : ''}
                  onClick={() => setStatusFilter('occupied')}
                >
                  Occupied
                </Button>
                <Button 
                  variant={statusFilter === 'maintenance' ? 'default' : 'outline'}
                  className={statusFilter === 'maintenance' ? 'bg-[#E53935]' : ''}
                  onClick={() => setStatusFilter('maintenance')}
                >
                  Maintenance
                </Button>
              </div>
            </div>
            
            {/* Active Filters Display */}
            {(typeFilter !== 'all' || statusFilter !== 'all') && (
              <div className="flex items-center gap-2 mt-3 pt-3 border-t">
                <span className="text-sm text-gray-600">Active filters:</span>
                {typeFilter !== 'all' && (
                  <Badge 
                    variant="secondary" 
                    className="cursor-pointer hover:bg-gray-300"
                    onClick={() => setTypeFilter('all')}
                  >
                    Type: {typeFilter} ×
                  </Badge>
                )}
                {statusFilter !== 'all' && (
                  <Badge 
                    variant="secondary"
                    className="cursor-pointer hover:bg-gray-300"
                    onClick={() => setStatusFilter('all')}
                  >
                    Status: {statusFilter} ×
                  </Badge>
                )}
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => {
                    setTypeFilter('all');
                    setStatusFilter('all');
                    setSearchTerm('');
                  }}
                  className="text-xs"
                >
                  Clear all
                </Button>
              </div>
            )}
          </Card>

          {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.length > 0 ? (
          filteredResources.map((resource) => (
          <Card key={resource.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg mb-1">{resource.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  {resource.location}
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => toast.info(`Edit ${resource.name}`)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-red-600 hover:text-red-700"
                  onClick={() => toast.error(`Delete ${resource.name}?`)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge className={getTypeColor(resource.type)} variant="secondary">
                  {resource.type}
                </Badge>
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(resource.status)}`}></div>
                  <span className="text-sm capitalize">{resource.status}</span>
                </div>
              </div>

              <div className="text-sm">
                <span className="text-gray-600">Capacity:</span> <span className="font-medium">{resource.capacity}</span>
              </div>

              <div>
                <div className="text-sm text-gray-600 mb-2">Facilities:</div>
                <div className="flex flex-wrap gap-1">
                  {resource.facilities.map((facility, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {facility}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))
        ) : (
          <div className="col-span-full">
            <Card className="p-12 text-center">
              <Database className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg mb-2">No resources found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || typeFilter !== 'all' || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : 'No resources available'}
              </p>
              {(searchTerm || typeFilter !== 'all' || statusFilter !== 'all') && (
                <Button 
                  variant="outline"
                  onClick={() => {
                    setTypeFilter('all');
                    setStatusFilter('all');
                    setSearchTerm('');
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </Card>
          </div>
        )}
      </div>

          {/* Summary Stats */}
          <Card className="p-6">
            <h3 className="text-lg mb-4">Resource Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center">
                <div className="text-2xl mb-1">{resources.length}</div>
                <div className="text-sm text-gray-600">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-green-600 mb-1">
                  {resources.filter(r => r.status === 'available').length}
                </div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-yellow-600 mb-1">
                  {resources.filter(r => r.status === 'occupied').length}
                </div>
                <div className="text-sm text-gray-600">Occupied</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-red-600 mb-1">
                  {resources.filter(r => r.status === 'maintenance').length}
                </div>
                <div className="text-sm text-gray-600">Maintenance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">
                  {resources.reduce((sum, r) => sum + r.capacity, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Capacity</div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Students Tab */}
        <TabsContent value="students" className="space-y-6 mt-6">
          <Card className="p-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search students by name, roll number, or email..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button className="bg-[#2F5DAB] hover:bg-[#1e3a70]">
                <Plus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.map((student) => (
              <Card key={student.id} className="p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{student.name}</h3>
                      <p className="text-sm text-gray-600">{student.rollNumber}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{student.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{student.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Building className="w-4 h-4" />
                    <span>{student.department} - Year {student.year}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <Card className="p-12 text-center">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg mb-2">No students found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </Card>
          )}
        </TabsContent>

        {/* Faculty Tab */}
        <TabsContent value="faculty" className="space-y-6 mt-6">
          <Card className="p-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search faculty by name, employee ID, or email..."
                  value={facultySearch}
                  onChange={(e) => setFacultySearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button className="bg-[#2F5DAB] hover:bg-[#1e3a70]">
                <Plus className="w-4 h-4 mr-2" />
                Add Faculty
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFaculty.map((fac) => (
              <Card key={fac.id} className="p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <UserCheck className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{fac.name}</h3>
                      <p className="text-sm text-gray-600">{fac.employeeId}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{fac.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{fac.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Building className="w-4 h-4" />
                    <span>{fac.department}</span>
                  </div>
                  <div className="mt-2">
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                      {fac.designation}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredFaculty.length === 0 && (
            <Card className="p-12 text-center">
              <UserCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg mb-2">No faculty found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </Card>
          )}
        </TabsContent>

        {/* Club Leads Tab */}
        <TabsContent value="clubleads" className="space-y-6 mt-6">
          <Card className="p-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search club leads by name, club, or email..."
                  value={clubLeadSearch}
                  onChange={(e) => setClubLeadSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button className="bg-[#2F5DAB] hover:bg-[#1e3a70]">
                <Plus className="w-4 h-4 mr-2" />
                Add Club Lead
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredClubLeads.map((lead) => (
              <Card key={lead.id} className="p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <UsersRound className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{lead.name}</h3>
                      <p className="text-sm text-gray-600">{lead.leadId}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{lead.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{lead.phone}</span>
                  </div>
                  <div className="mt-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {lead.clubName}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredClubLeads.length === 0 && (
            <Card className="p-12 text-center">
              <UsersRound className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg mb-2">No club leads found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Resource Dialog */}
      <Dialog open={showResourceDialog} onOpenChange={setShowResourceDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Resource</DialogTitle>
            <DialogDescription>
              Add a new resource to the college facilities.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="resource-name" className="text-right">
                Name
              </Label>
              <Input id="resource-name" placeholder="Resource Name" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="resource-type" className="text-right">
                Type
              </Label>
              <Select>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lab">Lab</SelectItem>
                  <SelectItem value="auditorium">Auditorium</SelectItem>
                  <SelectItem value="room">Room</SelectItem>
                  <SelectItem value="ground">Ground</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="resource-location" className="text-right">
                Location
              </Label>
              <Input id="resource-location" placeholder="Location" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="resource-capacity" className="text-right">
                Capacity
              </Label>
              <Input id="resource-capacity" type="number" placeholder="Capacity" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="resource-status" className="text-right">
                Status
              </Label>
              <Select>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button 
              type="button" 
              variant="outline"
              onClick={() => setShowResourceDialog(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-[#2F5DAB] hover:bg-[#1e3a70]"
              onClick={() => {
                toast.success('Resource added successfully');
                setShowResourceDialog(false);
              }}
            >
              Add Resource
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Student Dialog */}
      <Dialog open={showStudentDialog} onOpenChange={setShowStudentDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
            <DialogDescription>
              Add a new student to the college.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Student Name" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="rollNumber">Roll Number</Label>
              <Input id="rollNumber" placeholder="Roll Number" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email">Email</Label>
              <Input id="email" placeholder="Email" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="Phone" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="department">Department</Label>
              <Input id="department" placeholder="Department" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="year">Year</Label>
              <Input id="year" placeholder="Year" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" className="bg-gray-100 hover:bg-gray-200" onClick={() => setShowStudentDialog(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Student</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Faculty Dialog */}
      <Dialog open={showFacultyDialog} onOpenChange={setShowFacultyDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Faculty</DialogTitle>
            <DialogDescription>
              Add a new faculty member to the college.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Faculty Name" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="employeeId">Employee ID</Label>
              <Input id="employeeId" placeholder="Employee ID" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email">Email</Label>
              <Input id="email" placeholder="Email" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="Phone" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="department">Department</Label>
              <Input id="department" placeholder="Department" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="designation">Designation</Label>
              <Input id="designation" placeholder="Designation" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" className="bg-gray-100 hover:bg-gray-200" onClick={() => setShowFacultyDialog(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Faculty</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Club Lead Dialog */}
      <Dialog open={showClubLeadDialog} onOpenChange={setShowClubLeadDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Club Lead</DialogTitle>
            <DialogDescription>
              Add a new club lead to the college.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Club Lead Name" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="leadId">Lead ID</Label>
              <Input id="leadId" placeholder="Lead ID" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email">Email</Label>
              <Input id="email" placeholder="Email" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="Phone" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="clubName">Club Name</Label>
              <Input id="clubName" placeholder="Club Name" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" className="bg-gray-100 hover:bg-gray-200" onClick={() => setShowClubLeadDialog(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Club Lead</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}