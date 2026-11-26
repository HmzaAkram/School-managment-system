"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { api, getStoredUser } from "@/lib/api";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  BookOpen,
  CheckSquare,
  CreditCard,
  BellRing,
  Calendar,
  ClipboardList,
  Wallet,
  Calculator,
  Library,
  Bus,
  BarChart3,
  Settings,
  Sparkles,
  MessageCircle,
} from "lucide-react";

const navItems = [
  { label: 'Overview',       href: '/admin-dashboard',            icon: <LayoutDashboard size={18} /> },
  { label: 'Students',       href: '/admin-dashboard/students',   icon: <Users size={18} /> },
  { label: 'HR / Staff',     href: '/admin-dashboard/teachers',   icon: <Briefcase size={18} /> },
  { label: 'Classes',        href: '/admin-dashboard/classes',    icon: <BookOpen size={18} /> },
  { label: 'Attendance',     href: '/admin-dashboard/attendance', icon: <CheckSquare size={18} /> },
  { label: 'Timetable',      href: '/admin-dashboard/timetable',  icon: <Calendar size={18} /> },
  { label: 'Examinations',   href: '/admin-dashboard/examinations', icon: <ClipboardList size={18} /> },
  { label: 'Fees',           href: '/admin-dashboard/fees',       icon: <CreditCard size={18} /> },
  { label: 'Parent Alerts',  href: '/admin-dashboard/parent-alerts', icon: <MessageCircle size={18} /> },
  { label: 'Notices',        href: '/admin-dashboard/notices',    icon: <BellRing size={18} /> },
  { label: 'Reports',        href: '/admin-dashboard/reports',    icon: <BarChart3 size={18} /> },
  { label: 'AI Assistant',   href: '/admin-dashboard/ai-assistant', icon: <Sparkles size={18} /> },
  { label: 'Settings',       href: '/admin-dashboard/settings',   icon: <Settings size={18} /> },
];

export default function DashboardLayoutClient({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [userName, setUserName] = useState('School Admin');
  const [school, setSchool] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = getStoredUser();
    if (!token || !user || user.role !== 'school_admin') {
      router.push('/login');
    } else {
      setUserName(user.name || 'School Admin');
      setSchool(user.school || null);
      setIsAuthorized(true);

      api.get('/me').then((res: any) => {
        if (res?.user?.school) {
          setSchool(res.user.school);
          const updated = { ...user, ...res.user };
          localStorage.setItem('user', JSON.stringify(updated));
        }
      }).catch(() => {});
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    router.push('/login');
  };

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FE]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-slate-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <DashboardLayout
      role="admin"
      userName={userName}
      userInitials={userName.slice(0, 2).toUpperCase()}
      navItems={navItems}
      onLogout={handleLogout}
      school={school}
    >
      {children}
    </DashboardLayout>
  );
}
