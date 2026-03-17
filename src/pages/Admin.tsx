import React, { useState } from 'react';
import { Users, DollarSign, CreditCard, Calendar, TrendingUp, Mail, UserCheck } from 'lucide-react';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Admin <span className="text-red-600">Dashboard</span>
          </h1>
          <p className="text-gray-400">Manage your gym operations</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-800 mb-8">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'members', label: 'Members' },
              { id: 'trainers', label: 'Trainers' },
              { id: 'programs', label: 'Programs' },
              { id: 'payments', label: 'Payments' },
              { id: 'messages', label: 'Messages' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-red-600 text-red-600'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'members' && <MembersTab />}
        {activeTab === 'trainers' && <TrainersTab />}
        {activeTab === 'programs' && <ProgramsTab />}
        {activeTab === 'payments' && <PaymentsTab />}
        {activeTab === 'messages' && <MessagesTab />}
      </div>
    </div>
  );
};

const DashboardTab: React.FC = () => {
  const stats = [
    {
      icon: Users,
      label: 'Total Members',
      value: '1,234',
      change: '+12%',
      positive: true
    },
    {
      icon: DollarSign,
      label: 'Monthly Revenue',
      value: '₹4.5L',
      change: '+8%',
      positive: true
    },
    {
      icon: CreditCard,
      label: 'Active Plans',
      value: '892',
      change: '+5%',
      positive: true
    },
    {
      icon: Calendar,
      label: 'Trainer Bookings',
      value: '156',
      change: '-3%',
      positive: false
    }
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-red-600 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-red-600" />
              </div>
              <span
                className={`text-sm font-bold ${
                  stat.positive ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {[
            {
              action: 'New member registration',
              user: 'John Doe',
              time: '2 minutes ago',
              icon: UserCheck
            },
            {
              action: 'Payment received',
              user: 'Sarah Williams',
              time: '15 minutes ago',
              icon: DollarSign
            },
            {
              action: 'Trainer session booked',
              user: 'Mike Johnson',
              time: '1 hour ago',
              icon: Calendar
            },
            {
              action: 'New contact message',
              user: 'Emma Davis',
              time: '2 hours ago',
              icon: Mail
            }
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center space-x-4 p-4 bg-black rounded-lg border border-gray-800"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-red-600/20 rounded-full flex items-center justify-center">
                <activity.icon className="h-5 w-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">{activity.action}</p>
                <p className="text-gray-400 text-sm">{activity.user}</p>
              </div>
              <span className="text-gray-500 text-sm">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Chart Placeholder */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center">
          <TrendingUp className="mr-2 h-6 w-6 text-red-600" />
          Revenue Overview
        </h3>
        <div className="h-64 flex items-center justify-center bg-black rounded-lg border border-gray-800">
          <p className="text-gray-500">Chart visualization would go here</p>
        </div>
      </div>
    </div>
  );
};

const MembersTab: React.FC = () => {
  const members = [
    { id: 1, name: 'John Doe', email: 'john@example.com', plan: 'Pro', status: 'Active', joined: '2024-01-15' },
    { id: 2, name: 'Sarah Williams', email: 'sarah@example.com', plan: 'Elite', status: 'Active', joined: '2024-02-10' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', plan: 'Basic', status: 'Active', joined: '2024-02-20' },
    { id: 4, name: 'Emma Davis', email: 'emma@example.com', plan: 'Pro', status: 'Expired', joined: '2023-12-01' }
  ];

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
      <div className="p-6 border-b border-gray-800">
        <h3 className="text-xl font-bold text-white">Members Management</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-black">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Plan
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Joined
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {members.map((member) => (
              <tr key={member.id} className="hover:bg-black transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-white font-medium">
                  {member.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                  {member.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1 bg-red-600/20 text-red-600 rounded-full text-sm font-medium">
                    {member.plan}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      member.status === 'Active'
                        ? 'bg-green-600/20 text-green-600'
                        : 'bg-gray-700 text-gray-400'
                    }`}
                  >
                    {member.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                  {member.joined}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-red-600 hover:text-red-500 text-sm font-medium">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const TrainersTab: React.FC = () => (
  <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
    <h3 className="text-xl font-bold text-white mb-6">Trainers Management</h3>
    <p className="text-gray-400">Trainer management interface would be displayed here.</p>
  </div>
);

const ProgramsTab: React.FC = () => (
  <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
    <h3 className="text-xl font-bold text-white mb-6">Programs Management</h3>
    <p className="text-gray-400">Programs management interface would be displayed here.</p>
  </div>
);

const PaymentsTab: React.FC = () => (
  <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
    <h3 className="text-xl font-bold text-white mb-6">Payments & Transactions</h3>
    <p className="text-gray-400">Payment history and transactions would be displayed here.</p>
  </div>
);

const MessagesTab: React.FC = () => (
  <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
    <h3 className="text-xl font-bold text-white mb-6">Contact Messages</h3>
    <p className="text-gray-400">Contact form messages would be displayed here.</p>
  </div>
);

export default Admin;
