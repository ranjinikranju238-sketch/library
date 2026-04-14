import { AlertCircle, DollarSign, Clock, User, CheckCircle } from "lucide-react";

export function Fines() {
  const overdueRecords = [
    { id: 1, member: "Alice Cooper", book: "Harry Potter", dueDate: "2026-04-08", daysOverdue: 3, fine: 5.00, status: "Unpaid" },
    { id: 2, member: "Bob Martin", book: "Lord of the Rings", dueDate: "2026-04-06", daysOverdue: 5, fine: 9.00, status: "Unpaid" },
    { id: 3, member: "Carol White", book: "The Hobbit", dueDate: "2026-04-05", daysOverdue: 6, fine: 12.00, status: "Unpaid" },
    { id: 4, member: "Dan Miller", book: "Brave New World", dueDate: "2026-04-10", daysOverdue: 1, fine: 2.00, status: "Unpaid" },
  ];

  const paidRecords = [
    { id: 5, member: "Eve Davis", book: "Animal Farm", dueDate: "2026-04-01", fine: 8.00, paidDate: "2026-04-09", status: "Paid" },
    { id: 6, member: "Frank Wilson", book: "Fahrenheit 451", dueDate: "2026-03-28", fine: 15.00, paidDate: "2026-04-08", status: "Paid" },
  ];

  const totalUnpaid = overdueRecords.reduce((sum, record) => sum + record.fine, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Fines & Notifications</h1>
        <p className="text-slate-600 mt-1">Track overdue books and manage fines</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Overdue</p>
              <p className="text-3xl font-semibold text-slate-900 mt-2">{overdueRecords.length}</p>
            </div>
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm">Unpaid Fines</p>
              <p className="text-3xl font-semibold text-slate-900 mt-2">${totalUnpaid.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm">Paid This Month</p>
              <p className="text-3xl font-semibold text-slate-900 mt-2">${(paidRecords.reduce((sum, r) => sum + r.fine, 0)).toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium text-red-900">Overdue Alert</p>
          <p className="text-sm text-red-700 mt-1">
            You have {overdueRecords.length} books overdue. Please remind members to return their books or pay fines.
          </p>
        </div>
      </div>

      {/* Unpaid Fines */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Unpaid Fines</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Member</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Book</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Due Date</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Days Overdue</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Fine Amount</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {overdueRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="font-medium text-slate-900">{record.member}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{record.book}</td>
                  <td className="px-6 py-4 text-slate-600">{record.dueDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-red-600">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">{record.daysOverdue} days</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-slate-900">${record.fine.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Send Reminder
                      </button>
                      <button className="px-4 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                        Mark Paid
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recently Paid */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Recently Paid Fines</h2>
        </div>

        <div className="divide-y divide-slate-200">
          {paidRecords.map((record) => (
            <div key={record.id} className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{record.member}</p>
                  <p className="text-sm text-slate-600">{record.book}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-900">${record.fine.toFixed(2)}</p>
                <p className="text-sm text-slate-600">Paid on {record.paidDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
