import { useState } from "react";
import { Calendar, Search, BookOpen, User, Clock } from "lucide-react";

export function IssueReturn() {
  const [activeTab, setActiveTab] = useState<"issue" | "return">("issue");

  const activeIssues = [
    { id: 1, book: "To Kill a Mockingbird", member: "John Smith", issueDate: "2026-04-09", dueDate: "2026-04-23", status: "Active" },
    { id: 2, book: "The Catcher in the Rye", member: "David Brown", issueDate: "2026-04-10", dueDate: "2026-04-24", status: "Active" },
    { id: 3, book: "1984", member: "Mike Davis", issueDate: "2026-04-08", dueDate: "2026-04-22", status: "Active" },
    { id: 4, book: "Harry Potter", member: "Alice Cooper", issueDate: "2026-04-05", dueDate: "2026-04-19", status: "Overdue" },
    { id: 5, book: "Lord of the Rings", member: "Bob Martin", issueDate: "2026-04-03", dueDate: "2026-04-17", status: "Overdue" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Issue & Return Books</h1>
        <p className="text-slate-600 mt-1">Manage book transactions</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("issue")}
          className={`px-6 py-3 font-medium transition-colors relative ${
            activeTab === "issue"
              ? "text-blue-600"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Issue Book
          {activeTab === "issue" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("return")}
          className={`px-6 py-3 font-medium transition-colors relative ${
            activeTab === "return"
              ? "text-blue-600"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Return Book
          {activeTab === "return" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issue/Return Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h2 className="font-semibold text-slate-900 mb-6">
              {activeTab === "issue" ? "Issue New Book" : "Return Book"}
            </h2>

            <div className="space-y-4">
              {activeTab === "issue" ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Member ID / Name</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search member..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Book Title / ISBN</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search book..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Issue Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="date"
                        defaultValue="2026-04-11"
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Due Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="date"
                        defaultValue="2026-04-25"
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Issue Book
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Book ID / Title</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search issued book..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Return Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="date"
                        defaultValue="2026-04-11"
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Book Condition</label>
                    <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Damaged</option>
                      <option>Lost</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Notes (Optional)</label>
                    <textarea
                      rows={3}
                      placeholder="Add any notes..."
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    Process Return
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Active Issues List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-slate-200">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Currently Issued Books</h2>
              <div className="flex items-center gap-2">
                <select className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Overdue</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {activeIssues.map((issue) => (
                <div key={issue.id} className="p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 mb-1">{issue.book}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                          <User className="w-4 h-4" />
                          <span>{issue.member}</span>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div>
                            <span className="text-slate-500">Issued:</span>
                            <span className="text-slate-900 ml-2">{issue.issueDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-slate-500" />
                            <span className="text-slate-500">Due:</span>
                            <span className={issue.status === "Overdue" ? "text-red-600 font-medium" : "text-slate-900"}>
                              {issue.dueDate}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        issue.status === "Overdue"
                          ? "bg-red-50 text-red-700"
                          : "bg-green-50 text-green-700"
                      }`}>
                        {issue.status}
                      </span>
                      <button className="px-4 py-2 text-sm border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                        Return
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
