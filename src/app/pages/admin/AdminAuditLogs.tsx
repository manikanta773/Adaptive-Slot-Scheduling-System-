import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export default function AdminAuditLogs() {
  const [searchTerm, setSearchTerm] = useState('');

  const auditLogs = [
    { id: '1', timestamp: '2026-03-05 14:32:15', user: 'admin@asss.edu', action: 'CREATE', entity: 'Resource', details: 'Created Computer Lab 3', ip: '192.168.1.100' },
    { id: '2', timestamp: '2026-03-05 13:15:42', user: 'admin@asss.edu', action: 'UPDATE', entity: 'Faculty', details: 'Updated Dr. Smith designation to HOD', ip: '192.168.1.100' },
    { id: '3', timestamp: '2026-03-05 12:05:23', user: 'admin@asss.edu', action: 'DELETE', entity: 'Student', details: 'Removed inactive student STU2023045', ip: '192.168.1.100' },
    { id: '4', timestamp: '2026-03-05 11:20:18', user: 'admin@asss.edu', action: 'IMPORT', entity: 'Students', details: 'Imported 50 students from CSV', ip: '192.168.1.100' },
    { id: '5', timestamp: '2026-03-05 10:45:30', user: 'admin@asss.edu', action: 'CREATE', entity: 'Club Lead', details: 'Added Alex Kumar as Tech Club lead', ip: '192.168.1.100' },
    { id: '6', timestamp: '2026-03-04 16:30:45', user: 'admin@asss.edu', action: 'UPDATE', entity: 'Resource', details: 'Changed Main Auditorium status to maintenance', ip: '192.168.1.100' },
  ];

  const getActionColor = (action: string) => {
    const colors: Record<string, string> = {
      CREATE: 'bg-green-100 text-green-700',
      UPDATE: 'bg-blue-100 text-blue-700',
      DELETE: 'bg-red-100 text-red-700',
      IMPORT: 'bg-purple-100 text-purple-700',
    };
    return colors[action] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Audit Logs</h1>
        <p className="text-gray-600">Track all system changes and administrative actions</p>
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter by Action
          </Button>
          <Button variant="outline">Filter by Date</Button>
        </div>
      </Card>

      {/* Audit Logs Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4">Timestamp</th>
                <th className="text-left p-4">User</th>
                <th className="text-left p-4">Action</th>
                <th className="text-left p-4">Entity</th>
                <th className="text-left p-4">Details</th>
                <th className="text-left p-4">IP Address</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-sm">{log.timestamp}</td>
                  <td className="p-4 text-sm text-gray-600">{log.user}</td>
                  <td className="p-4">
                    <Badge className={getActionColor(log.action)} variant="secondary">
                      {log.action}
                    </Badge>
                  </td>
                  <td className="p-4">{log.entity}</td>
                  <td className="p-4 text-sm text-gray-600">{log.details}</td>
                  <td className="p-4 text-sm text-gray-500">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="text-2xl mb-1">{auditLogs.length}</div>
          <div className="text-sm text-gray-600">Total Logs</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-green-600 mb-1">
            {auditLogs.filter(l => l.action === 'CREATE').length}
          </div>
          <div className="text-sm text-gray-600">Created</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-blue-600 mb-1">
            {auditLogs.filter(l => l.action === 'UPDATE').length}
          </div>
          <div className="text-sm text-gray-600">Updated</div>
        </Card>
        <Card className="p-6">
          <div className="text-2xl text-red-600 mb-1">
            {auditLogs.filter(l => l.action === 'DELETE').length}
          </div>
          <div className="text-sm text-gray-600">Deleted</div>
        </Card>
      </div>
    </div>
  );
}
