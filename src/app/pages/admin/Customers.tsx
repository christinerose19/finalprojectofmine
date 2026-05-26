import { useState } from 'react';
import { Search } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  motorcycle: string;
  totalRepairs: number;
  lastVisit: string;
}

const customersData: Customer[] = [
  { id: 'C-001', name: 'John Smith', email: 'john@example.com', phone: '(555) 123-4567', motorcycle: 'XRM 125', totalRepairs: 8, lastVisit: '2026-05-18' },
  { id: 'C-002', name: 'Sarah Johnson', email: 'sarah@example.com', phone: '(555) 234-5678', motorcycle: 'Raider fi 150', totalRepairs: 5, lastVisit: '2026-05-17' },
  { id: 'C-003', name: 'Mike Williams', email: 'mike@example.com', phone: '(555) 345-6789', motorcycle: 'Rusi 150', totalRepairs: 12, lastVisit: '2026-05-16' },
  { id: 'C-004', name: 'Emma Davis', email: 'emma@example.com', phone: '(555) 456-7890', motorcycle: 'Honda Click', totalRepairs: 6, lastVisit: '2026-05-15' },
  { id: 'C-005', name: 'Tom Anderson', email: 'tom@example.com', phone: '(555) 567-8901', motorcycle: 'Raider R150 Carb', totalRepairs: 9, lastVisit: '2026-05-14' },
  { id: 'C-006', name: 'Lisa Brown', email: 'lisa@example.com', phone: '(555) 678-9012', motorcycle: 'Mio i125', totalRepairs: 4, lastVisit: '2026-05-10' },
  { id: 'C-007', name: 'David Wilson', email: 'david@example.com', phone: '(555) 789-0123', motorcycle: 'Skygo', totalRepairs: 15, lastVisit: '2026-05-08' },
];

export function Customers() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customersData.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8">
      
      {/* Title Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-display">Customers</h1>
        <p className="text-slate-500 mt-1">View and manage customer service indexing registry.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 border-l-4 border-l-blue-500 shadow-sm">
          <p className="text-slate-500 text-xs font-semibold tracking-wider uppercase font-mono">Total Customers</p>
          <p className="text-3xl font-bold text-slate-900 mt-2 font-display">{customersData.length}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 border-l-4 border-l-emerald-500 shadow-sm">
          <p className="text-slate-500 text-xs font-semibold tracking-wider uppercase font-mono">Active This Month</p>
          <p className="text-3xl font-bold text-emerald-600 mt-2 font-display">5</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 border-l-4 border-l-slate-700 shadow-sm">
          <p className="text-slate-500 text-xs font-semibold tracking-wider uppercase font-mono">Total Repairs</p>
          <p className="text-3xl font-bold text-slate-900 mt-2 font-display">
            {customersData.reduce((sum, c) => sum + c.totalRepairs, 0)}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search indexing registry by name, email, phone, or customer ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-800 transition-all text-sm"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Customer ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Phone</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Motorcycle</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Total Repairs</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Last Visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50/50 transition-all duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 font-mono">{customer.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{customer.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{customer.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-mono">{customer.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-semibold">{customer.motorcycle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-mono font-semibold">{customer.totalRepairs}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-mono">{customer.lastVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-sm font-mono">// No customer indexing matches found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
