import { BookOpen, Users, ArrowLeftRight, CheckCircle, Clock, AlertCircle } from "lucide-react";

export function Dashboard() {
  const stats = [
    { label: "Total Books", value: "2,547", icon: BookOpen, color: "blue" },
    { label: "Issued Books", value: "342", icon: ArrowLeftRight, color: "purple" },
    { label: "Available Books", value: "2,205", icon: CheckCircle, color: "green" },
    { label: "Total Members", value: "1,234", icon: Users, color: "orange" },
  ];

  const recentActivity = [
    { id: 1, type: "issued", book: "The Great Gatsby", member: "John Smith", date: "2 hours ago", time: "10:30 AM" },
    { id: 2, type: "returned", book: "1984", member: "Sarah Johnson", date: "3 hours ago", time: "09:15 AM" },
    { id: 3, type: "issued", book: "To Kill a Mockingbird", member: "Mike Davis", date: "5 hours ago", time: "08:45 AM" },
    { id: 4, type: "returned", book: "Pride and Prejudice", member: "Emma Wilson", date: "1 day ago", time: "04:20 PM" },
    { id: 5, type: "issued", book: "The Catcher in the Rye", member: "David Brown", date: "1 day ago", time: "11:30 AM" },
  ];

  const overdueBooks = [
    { id: 1, book: "Harry Potter", member: "Alice Cooper", dueDate: "2026-04-08", fine: "$5.00" },
    { id: 2, book: "Lord of the Rings", member: "Bob Martin", dueDate: "2026-04-06", fine: "$9.00" },
    { id: 3, book: "The Hobbit", member: "Carol White", dueDate: "2026-04-05", fine: "$12.00" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">Welcome back! Here's your library overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: "bg-blue-50 text-blue-600",
            purple: "bg-purple-50 text-purple-600",
            green: "bg-green-50 text-green-600",
            orange: "bg-orange-50 text-orange-600",
          };

          return (
            <div key={stat.label} className="bg-white p-6 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-semibold text-slate-900 mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[stat.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-slate-200">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.type === "issued" ? "bg-blue-50" : "bg-green-50"
                  }`}>
                    {activity.type === "issued" ? (
                      <ArrowLeftRight className="w-5 h-5 text-blue-600" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{activity.book}</p>
                    <p className="text-sm text-slate-600">{activity.member}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-900 font-medium">{activity.type === "issued" ? "Issued" : "Returned"}</p>
                  <p className="text-xs text-slate-500">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overdue Books */}
        <div className="bg-white rounded-xl border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-semibold text-slate-900">Overdue Books</h2>
            </div>
          </div>
          <div className="divide-y divide-slate-200">
            {overdueBooks.map((item) => (
              <div key={item.id} className="p-6">
                <p className="font-medium text-slate-900">{item.book}</p>
                <p className="text-sm text-slate-600 mt-1">{item.member}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    <span>Due: {item.dueDate}</span>
                  </div>
                  <span className="text-sm font-semibold text-red-600">{item.fine}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
