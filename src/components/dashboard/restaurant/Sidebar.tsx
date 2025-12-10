import React, { useEffect, useRef, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Heart,
  Calendar,
  HelpCircle,
  Settings,
  LogOut,
  Star,
  CreditCard,
  Bell,
  Globe,
  Moon,
  Sun,
} from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  onClick?: () => void;
};

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  /**
   * Optional: ref to the element that should receive focus again after closing (e.g. the menu button).
   * If not provided, component will try to restore the previously focused element.
   */
  returnFocusRef?: React.RefObject<HTMLElement>;
  user?: {
    name?: string;
    email?: string;
    avatarUrl?: string;
  };
  onNavigate?: (id: string) => void;
};

const backdrop = { hidden: { opacity: 0 }, visible: { opacity: 0.45 } };
const panelVariants = {
  hidden: { x: "-100%" },
  visible: { x: 0 },
  exit: { x: "-100%" },
};

const listVariants = {
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
  hidden: {},
};
const itemVariants = {
  hidden: { opacity: 0, x: 12 },
  visible: { opacity: 1, x: 0 },
};

function useFocusTrap(
    isOpen: boolean,
    containerRef: React.RefObject<HTMLElement | null>,
    returnFocusRef?: React.RefObject<HTMLElement | null>
    ) {
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    const container = containerRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    // find focusable elements
    const focusableSelector =
      'a[href], area[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(container.querySelectorAll<HTMLElement>(focusableSelector));

    // focus first element or panel
    (focusable[0] ?? container).focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        (container as HTMLElement).dispatchEvent(new CustomEvent("sidebar-close", { bubbles: true }));
        return;
      }

      if (e.key === "Tab") {
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      // restore focus
      if (returnFocusRef?.current) {
        returnFocusRef.current.focus();
      } else if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, containerRef, returnFocusRef]);
}

function NavButton({ item }: { item: NavItem }) {
  return (
    <motion.button
      variants={itemVariants}
      onClick={item.onClick}
      className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-lg 
                 hover:bg-slate-50 transition focus:outline-none focus-visible:ring-2 
                 focus-visible:ring-rose-400"
    >
      {/* أيقونة الزر */}
      {item.icon && (
        <div
          className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center
                     text-slate-600 shadow-sm group-hover:bg-slate-200 transition"
        >
          {item.icon}
        </div>
      )}

      {/* النصوص */}
      <div className="flex-1">
        <div className="font-medium text-slate-900">{item.label}</div>
        {item.hint && <div className="text-xs text-slate-500">{item.hint}</div>}
      </div>

      {/* السهم المتقدم */}
      <motion.div
        initial={{ x: 0, opacity: 0.4 }}
        whileHover={{ x: 4, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="text-slate-400"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
      </motion.div>
    </motion.button>
  );
}


export default function Sidebar({
  isOpen,
  onClose,
  returnFocusRef,
  user,
  onNavigate,
}: SidebarProps) {
  const panelRef = useRef<HTMLElement | null>(null);

  // handle focus trap and restore
  useFocusTrap(isOpen, panelRef, returnFocusRef);

  // listen for custom close event from trap
  useEffect(() => {
    function onSidebarClose() {
      onClose();
    }
    const el = panelRef.current;
    if (!el) return;
    el.addEventListener("sidebar-close", onSidebarClose as EventListener);
    return () => el.removeEventListener("sidebar-close", onSidebarClose as EventListener);
  }, [onClose]);

  const navItems: NavItem[] = [
    {
      id: "reservations",
      label: "My Reservations",
      hint: "Check or modify bookings",
      icon: <Calendar className="w-5 h-5" />,
      onClick: () => onNavigate?.("reservations"),
    },
    {
      id: "favorites",
      label: "Favorites",
      hint: "Your saved dishes & places",
      icon: <Heart className="w-5 h-5" />,
      onClick: () => onNavigate?.("favorites"),
    },
    {
      id: "loyalty",
      label: "Loyalty & Rewards",
      hint: "Points, tiers & perks",
      icon: <Star className="w-5 h-5" />,
      onClick: () => onNavigate?.("loyalty"),
    },
    {
      id: "payments",
      label: "Payments",
      hint: "Saved cards & invoices",
      icon: <CreditCard className="w-5 h-5" />,
      onClick: () => onNavigate?.("payments"),
    },
    {
      id: "notifications",
      label: "Notifications",
      hint: "Order & promo alerts",
      icon: <Bell className="w-5 h-5" />,
      onClick: () => onNavigate?.("notifications"),
    },
    {
      id: "help",
      label: "Help & Support",
      hint: "FAQs, chat & contact",
      icon: <HelpCircle className="w-5 h-5" />,
      onClick: () => onNavigate?.("help"),
    },
    {
      id: "settings",
      label: "Settings",
      hint: "Profile & preferences",
      icon: <Settings className="w-5 h-5" />,
      onClick: () => onNavigate?.("settings"),
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          

          {/* Sidebar Panel */}
          <motion.aside
            ref={panelRef as any}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed left-0 top-0 h-full w-full sm:w-[420px] z-50 bg-gradient-to-b from-white/95 to-white shadow-2xl overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
          >
            {/* Header */}
            <div className="sticky top-0 z-50 backdrop-blur-md bg-white/60 border-b px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-400 to-orange-300 flex items-center justify-center text-white shadow">
                  {user?.avatarUrl ? (
                    <img src={user.avatarUrl} alt={`${user.name ?? "User"} avatar`} className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <User className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{user?.name ?? "Guest User"}</div>
                  <div className="text-xs text-slate-500">{user?.email ?? "guest@example.com"}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                

                <motion.button
                    onClick={onClose}
                    aria-label="Close menu"
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative group w-10 h-10 flex items-center justify-center rounded-full 
                                bg-white/0 hover:bg-rose-50 transition-all duration-300"
                    >
                    {/* دائرة وميض خفيفة */}  
                    <div
                        className="absolute inset-0 rounded-full scale-0 group-hover:scale-100 
                                bg-rose-400/10 blur-md transition-all duration-500"
                    ></div>

                    {/* أيقونة × مرسومة يدويًا – خفيفة وناعمة جداً */}  
                    <svg
                        className="relative w-5 h-5 stroke-rose-600 group-hover:stroke-rose-700 
                                transition-colors duration-300"
                        viewBox="0 0 24 24"
                        fill="none"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    >
                        <motion.line
                        x1="7" y1="7" x2="17" y2="17"
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: 1, pathLength: 1 }}
                        transition={{ duration: 0.25 }}
                        />
                        <motion.line
                        x1="17" y1="7" x2="7" y2="17"
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: 1, pathLength: 1 }}
                        transition={{ duration: 0.25, delay: 0.05 }}
                        />
                    </svg>
                </motion.button>



              </div>
            </div>

            {/* Search / quick actions */}
            <div className="px-4 py-4 border-b">
              
            </div>

            {/* Navigation items (animated list) */}
            <nav className="p-4">
              <motion.div variants={listVariants} initial="hidden" animate="visible" className="space-y-2">
                {navItems.map((n) => (
                  <NavButton
                    key={n.id}
                    item={{
                      ...n,
                      onClick: () => {
                        n.onClick?.();
                        // close after navigation to mimic native behavior
                        onClose();
                      },
                    }}
                  />
                ))}
              </motion.div>

              {/* Divider */}
              <div className="my-4 border-t border-dashed border-slate-100" />

              {/* Advanced section */}
              <div className="space-y-3">
                <motion.button
                  variants={itemVariants}
                  onClick={() => {
                    onNavigate?.("subscriptions");
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-slate-50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-300 to-blue-400 flex items-center justify-center text-white shadow">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">Language & Region</div>
                    <div className="text-xs text-slate-500">English · United States</div>
                  </div>
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  onClick={() => {
                    onNavigate?.("billing");
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-slate-50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-amber-300 to-yellow-400 flex items-center justify-center text-white shadow">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">Billing</div>
                    <div className="text-xs text-slate-500">Manage payments & invoices</div>
                  </div>
                </motion.button>
              </div>
            </nav>

            {/* Footer actions */}
            <div className="mt-6 px-4 pb-8">
              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={() => {
                    onNavigate?.("account");
                    onClose();
                  }}
                  className="flex-1 px-4 py-3 rounded-lg bg-white border border-slate-100 hover:bg-slate-50 transition"
                >
                  Account
                </button>

                <button
                  onClick={() => {
                    onNavigate?.("logout");
                    onClose();
                  }}
                  className="flex-1 px-4 py-3 rounded-lg bg-rose-50 text-rose-600 font-semibold hover:bg-rose-100 transition"
                >
                  <div className="flex items-center justify-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </div>
                </button>
              </div>

              
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}