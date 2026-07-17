"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  status: "Active" | "On Leave";
};

const MOCK_EMPLOYEES: Employee[] = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@nova.io", department: "Engineering", status: "Active" },
  { id: 2, name: "Priya Nair", email: "priya.nair@nova.io", department: "Design", status: "Active" },
  { id: 3, name: "Rohan Mehta", email: "rohan.mehta@nova.io", department: "Sales", status: "On Leave" },
  { id: 4, name: "Sneha Iyer", email: "sneha.iyer@nova.io", department: "Marketing", status: "Active" },
  { id: 5, name: "Karan Verma", email: "karan.verma@nova.io", department: "Engineering", status: "Active" },
  { id: 6, name: "Ananya Rao", email: "ananya.rao@nova.io", department: "HR", status: "On Leave" },
];

const STATS = [
  { label: "Total Employees", value: "128", change: "+4.2%", trend: "up" as const },
  { label: "Active Projects", value: "17", change: "+2", trend: "up" as const },
  { label: "Open Positions", value: "5", change: "-1", trend: "down" as const },
  { label: "Attrition Rate", value: "2.1%", change: "-0.3%", trend: "up" as const },
];

export default function Dashboard() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string>("");

  useEffect(() => {
    const raw = localStorage.getItem("employee-dashboard-user");
    if (!raw) {
      router.push("/login");
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      setUserEmail(parsed.email ?? "");
    } catch {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("employee-dashboard-user");
    router.push("/login");
  };

  const initials = userEmail ? userEmail.slice(0, 2).toUpperCase() : "NA";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
              N
            </div>
            <span className="text-lg font-semibold text-slate-900">
              Nova Dashboard
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end leading-tight">
              <span className="text-sm font-medium text-slate-800">
                {userEmail || "Guest"}
              </span>
              <span className="text-xs text-slate-400">Administrator</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-semibold">
              {initials}
            </div>
            <button
              onClick={handleLogout}
              className="text-sm font-medium text-slate-600 hover:text-red-600 border border-slate-200 hover:border-red-200 hover:bg-red-50 rounded-lg px-3.5 py-1.5 transition"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Overview</h1>
          <p className="text-slate-500 text-sm mt-1">
            Welcome back — here&apos;s what&apos;s happening with your team today.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-slate-200 p-5"
            >
              <p className="text-sm text-slate-500">{stat.label}</p>
              <div className="flex items-end justify-between mt-2">
                <span className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </span>
                <span
                  className={`text-xs font-semibold rounded-full px-2 py-0.5 ${
                    stat.trend === "up"
                      ? "text-emerald-700 bg-emerald-50"
                      : "text-red-700 bg-red-50"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Employee table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Team Members</h2>
            <span className="text-xs text-slate-400">
              {MOCK_EMPLOYEES.length} people
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-slate-500">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-5 py-3 font-medium">Department</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_EMPLOYEES.map((employee) => (
                  <tr key={employee.id} className="hover:bg-slate-50 transition">
                    <td className="px-5 py-3 font-medium text-slate-800">
                      {employee.name}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {employee.email}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {employee.department}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`text-xs font-semibold rounded-full px-2.5 py-1 ${
                          employee.status === "Active"
                            ? "text-emerald-700 bg-emerald-50"
                            : "text-amber-700 bg-amber-50"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
