export interface NavLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface NavbarProps {
  user?: User | null;

  // ← إضافة المطلوب هنا
  theme?: "light" | "dark";
  toggleTheme?: () => void;
}
