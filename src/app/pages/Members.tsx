import { useState } from "react";
import { Plus, Search, Mail, Phone, BookOpen, User } from "lucide-react";

export function Members() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const members = [
    { id: 1, name: "John Smith", email: "john.smith@email.com", phone: "+1 234-567-8901", type: "Student", joined: "2025-01-15", booksIssued: 2 },
    { id: 2, name: "Sarah Johnson", email: "sarah.j@email.com", phone: "+1 234-567-8902", type: "Faculty", joined: "2024-09-20", booksIssued: 1 },
    { id: 3, name: "Mike Davis", email: "mike.davis@email.com", phone: "+1 234-567-8903", type: "Student", joined: "2025-02-10", booksIssued: 3 },
    { id: 4, name: "Emma Wilson", email: "emma.w@email.com", phone: "+1 234-567-8904", type: "Student", joined: "2024-11-05", booksIssued: 0 },
    { id: 5, name: "David Brown", email: "david.b@email.com", phone: "+1 234-567-8905", type: "Faculty", joined: "2024-08-12", booksIssued: 2 },
    { id: 6, name: "Alice Cooper", email: "alice.c@email.com", phone: "+1 234-567-8906", type: "Student", joined: "2025-03-01", booksIssued: 1 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Member Management</h1>
          <p className="text-slate-600 mt-1">Manage library members and their accounts</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Member
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>All Types</option>
            <option>Student</option>
            <option>Faculty</option>
            <option>Staff</option>
          </select>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member) => (
          <div key={member.id} className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs ${
                member.type === "Faculty" ? "bg-purple-50 text-purple-700" : "bg-blue-50 text-blue-700"
              }`}>
                {member.type}
              </span>
            </div>

            <h3 className="font-semibold text-slate-900 mb-2">{member.name}</h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4" />
                <span className="truncate">{member.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4" />
                <span>{member.phone}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <BookOpen className="w-4 h-4" />
                <span>{member.booksIssued} books issued</span>
              </div>
              <button
                onClick={() => setSelectedMember(member)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Add New Member</h2>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Member Type</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Select type</option>
                    <option>Student</option>
                    <option>Faculty</option>
                    <option>Staff</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 234-567-8900"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Student/Employee ID</label>
                  <input
                    type="text"
                    placeholder="Enter ID"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Department</label>
                  <input
                    type="text"
                    placeholder="Enter department"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
                <textarea
                  rows={3}
                  placeholder="Enter full address"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-2 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Add Member
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Member Details Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedMember(null)}>
          <div className="bg-white rounded-xl p-8 max-w-3xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{selectedMember.name}</h2>
                  <p className="text-slate-600">{selectedMember.email}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                selectedMember.type === "Faculty" ? "bg-purple-50 text-purple-700" : "bg-blue-50 text-blue-700"
              }`}>
                {selectedMember.type}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Phone</p>
                <p className="font-medium text-slate-900">{selectedMember.phone}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Member Since</p>
                <p className="font-medium text-slate-900">{selectedMember.joined}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Books Currently Issued</p>
                <p className="font-medium text-slate-900">{selectedMember.booksIssued}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Books Borrowed</p>
                <p className="font-medium text-slate-900">24</p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="font-semibold text-slate-900 mb-4">Borrowing History</h3>
              <div className="space-y-3">
                {[
                  { book: "The Great Gatsby", issued: "2026-04-01", returned: "2026-04-08", status: "Returned" },
                  { book: "1984", issued: "2026-03-15", returned: "2026-03-29", status: "Returned" },
                  { book: "To Kill a Mockingbird", issued: "2026-04-09", returned: null, status: "Active" },
                ].map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900">{record.book}</p>
                      <p className="text-sm text-slate-600">Issued: {record.issued}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      record.status === "Active" ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"
                    }`}>
                      {record.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <button
                onClick={() => setSelectedMember(null)}
                className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
