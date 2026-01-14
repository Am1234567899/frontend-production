import {
  Layers,
  BookOpen,
  GraduationCap,
  Users,
  Settings,
  FileText,
  ShoppingCart,
  Home,
  Calendar,
  Bell,
  Mail,
  Folder,
  Award,
  Briefcase,
  Building,
  ClipboardList,
  LayoutGrid,
} from 'lucide-react';

const iconMap = {
  classroom: BookOpen,
  grade: GraduationCap,
  students: Users,
  teachers: GraduationCap,
  settings: Settings,
  reports: FileText,
  orders: ShoppingCart,
  dashboard: Home,
  calendar: Calendar,
  notifications: Bell,
  messages: Mail,
  files: Folder,
  awards: Award,
  departments: Building,
  attendance: ClipboardList,
  courses: Briefcase,
  section: LayoutGrid,
};

const SidebarIcons = ({ module_slug, className = "w-5 h-5" }) => {
  const Icon = iconMap[module_slug?.toLowerCase()] || Layers;
  return <Icon className={className} />;
};

export default SidebarIcons;
