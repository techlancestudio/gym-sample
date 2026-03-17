import React, { useState } from 'react';
import { User, Mail, Phone, CreditCard, Calendar, Edit2, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              My <span className="text-red-600">Profile</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 text-center">
                <div className="w-32 h-32 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-16 w-16 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{user.name}</h2>
                <p className="text-gray-400 mb-4">{user.email}</p>
                {user.membershipPlan && (
                  <div className="inline-block px-4 py-2 bg-red-600/20 border border-red-600 rounded-full">
                    <span className="text-red-600 font-bold">{user.membershipPlan} Member</span>
                  </div>
                )}
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2 space-y-6">
              {/* Personal Information */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">Personal Information</h3>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center space-x-2 text-red-600 hover:text-red-500"
                    >
                      <Edit2 className="h-5 w-5" />
                      <span>Edit</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleSave}
                      className="flex items-center space-x-2 text-green-600 hover:text-green-500"
                    >
                      <Save className="h-5 w-5" />
                      <span>Save</span>
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <User className="h-6 w-6 text-red-600 mt-1" />
                    <div className="flex-1">
                      <label className="block text-gray-400 text-sm mb-1">Full Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-2 bg-black border border-gray-700 rounded-md text-white focus:border-red-600 focus:outline-none"
                        />
                      ) : (
                        <p className="text-white font-medium">{user.name}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 text-red-600 mt-1" />
                    <div className="flex-1">
                      <label className="block text-gray-400 text-sm mb-1">Email</label>
                      {isEditing ? (
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-2 bg-black border border-gray-700 rounded-md text-white focus:border-red-600 focus:outline-none"
                        />
                      ) : (
                        <p className="text-white font-medium">{user.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-red-600 mt-1" />
                    <div className="flex-1">
                      <label className="block text-gray-400 text-sm mb-1">Phone</label>
                      {isEditing ? (
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-2 bg-black border border-gray-700 rounded-md text-white focus:border-red-600 focus:outline-none"
                        />
                      ) : (
                        <p className="text-white font-medium">{user.phone}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Membership Status */}
              {user.membershipPlan && (
                <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                  <h3 className="text-2xl font-bold text-white mb-6">Membership Status</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-start space-x-4">
                      <CreditCard className="h-6 w-6 text-red-600 mt-1" />
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Current Plan</p>
                        <p className="text-white font-bold text-lg">{user.membershipPlan}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Calendar className="h-6 w-6 text-red-600 mt-1" />
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Valid Until</p>
                        <p className="text-white font-bold text-lg">{user.membershipExpiry}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="py-3 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors">
                    Upgrade Plan
                  </button>
                  <button className="py-3 bg-white/5 border border-gray-700 text-white font-medium rounded-md hover:bg-white/10 transition-colors">
                    Book Trainer
                  </button>
                  <button className="py-3 bg-white/5 border border-gray-700 text-white font-medium rounded-md hover:bg-white/10 transition-colors">
                    View Classes
                  </button>
                  <button className="py-3 bg-white/5 border border-gray-700 text-white font-medium rounded-md hover:bg-white/10 transition-colors">
                    Payment History
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
