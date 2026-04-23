import { Outlet, NavLink, useNavigate } from "react-router";
import { useState } from "react";
import {
  LayoutGrid,
  Activity,
  Clock,
  Settings,
  Bell,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
  LogOut,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  User,
  Globe,
  Moon,
  Sun,
  Send,
  Check,
  Trash2,
  Edit3,
  Shield,
} from "lucide-react";
import { BcoinIcon } from "./BcoinIcon";
import { motion, AnimatePresence } from "motion/react";

const NAV_ITEMS = [
  { to: "/", icon: LayoutGrid, label: "Dashboard", exact: true },
  { to: "/activities", icon: Activity, label: "Activities", exact: false },
  { to: "/history", icon: Clock, label: "History", exact: false },
  { to: "/settings", icon: Settings, label: "Settings", exact: false },
];

const NOTIFICATIONS = [
  {
    id: 1,
    type: "reminder",
    icon: Bell,
    iconColor: "#2DBDB6",
    title: "Class Reminder",
    message: "Morning Yoga starts in 30 minutes!",
    time: "6:30 AM",
    read: false,
  },
  {
    id: 2,
    type: "suggestion",
    icon: Info,
    iconColor: "#62748e",
    title: "Suggested for You",
    message: "Based on your activity, try Evening Pilates today.",
    time: "Yesterday",
    read: false,
  },
  {
    id: 3,
    type: "bcoin",
    icon: CheckCircle2,
    iconColor: "#22c55e",
    title: "Bcoins Earned",
    message: "You earned +20 Bcoins for attending Morning Yoga.",
    time: "Mon",
    read: true,
  },
  {
    id: 4,
    type: "alert",
    icon: AlertCircle,
    iconColor: "#f97316",
    title: "Late Attendance",
    message: "You were marked late for HIIT Blast. +15 Bcoins awarded.",
    time: "Sun",
    read: true,
  },
];

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "th", label: "Thai", flag: "🇹🇭" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "zh", label: "Chinese", flag: "🇨🇳" },
];

const CLASS_TYPES = [
  "Yoga", "HIIT", "Boxing", "Pilates", "Meditation",
  "Strength Training", "Dance", "Cycling",
];

export function Layout() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [showProfile, setShowProfile] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [settingsView, setSettingsView] = useState<"home" | "profile" | "preferences" | "notifications" | "account">("home");

  // Suggest a Class modal
  const [showSuggestModal, setShowSuggestModal] = useState(false);
  const [suggestType, setSuggestType] = useState("");
  const [suggestNote, setSuggestNote] = useState("");
  const [suggestSent, setSuggestSent] = useState(false);

  // Settings state
  const [settingsLanguage, setSettingsLanguage] = useState("en");
  const [settingsDarkMode, setSettingsDarkMode] = useState(false);
  const [settingsNotifications, setSettingsNotifications] = useState({
    classReminder: true,
    bcoinUpdates: true,
    suggestions: true,
    newsletter: false,
  });
  const [settingsEditProfile, setSettingsEditProfile] = useState(false);

  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getProfile = () => {
    try {
      const stored = localStorage.getItem("bewell_profile");
      return stored ? JSON.parse(stored) : { name: "Vivi", gender: "female", age: 25, weight: 55, height: 165, bmi: 21.5, tdee: 1772 };
    } catch {
      return { name: "Vivi", gender: "female", age: 25, weight: 55, height: 165, bmi: 21.5, tdee: 1772 };
    }
  };

  const profile = getProfile();

  const [profileForm, setProfileForm] = useState({
    name: profile.name || "Vivi",
    weight: profile.weight || 55,
    height: profile.height || 165,
    age: profile.age || 25,
  });

  const handleSaveProfile = () => {
    const h = profileForm.height / 100;
    const bmi = Math.round((profileForm.weight / (h * h)) * 10) / 10;
    const updated = { ...profile, ...profileForm, bmi };
    localStorage.setItem("bewell_profile", JSON.stringify(updated));
    setSettingsEditProfile(false);
  };

  const handleReset = () => {
    if (window.confirm("Reset onboarding? You will be taken back to the setup screen.")) {
      localStorage.removeItem("bewell_onboarded");
      localStorage.removeItem("bewell_profile");
      window.location.reload();
    }
  };

  const handleSuggest = () => {
    if (!suggestType) return;
    setSuggestSent(true);
    setTimeout(() => {
      setSuggestSent(false);
      setSuggestType("");
      setSuggestNote("");
      setShowSuggestModal(false);
    }, 2500);
  };

  const openSettings = () => {
    setShowProfile(false);
    setSettingsView("home");
    setSettingsEditProfile(false);
    setProfileForm({ name: profile.name || "Vivi", weight: profile.weight || 55, height: profile.height || 165, age: profile.age || 25 });
    setShowSettingsModal(true);
  };

  const bcoins = 355;

  const roleColor = profile?.role === "coach" ? "#7FBBD5" : profile?.role === "admin" ? "#F4C4EB" : "#FDC42D";
  const roleTextColor = profile?.role === "coach" ? "#1a4a6b" : profile?.role === "admin" ? "#7d2f6e" : "#7a5c00";

  return (
    <div className="flex flex-col min-h-screen bg-[#f4f4f4] overflow-x-hidden">
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 bg-[#f4f4f4]">
        {/* Logo */}
        <button onClick={() => navigate("/")} className="flex items-center gap-0.5">
          <span style={{ fontSize: 26, fontWeight: 700, color: "#45556c", fontFamily: "Inter, sans-serif", letterSpacing: "-0.5px" }}>
            be<span style={{ color: "#2DBDB6" }}>:</span>well
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Bcoins */}
          <div className="flex items-center gap-2 bg-white border border-black/10 rounded-full px-3 py-1.5 shadow-sm">
            <div className="bg-[#d8d8d8] w-8 h-8 rounded-full flex items-center justify-center">
              <BcoinIcon size={18} color="#62748E" />
            </div>
            <span style={{ fontSize: 20, fontWeight: 600, color: "#62748e", fontFamily: "Inter, sans-serif", letterSpacing: "-0.3px" }}>
              {bcoins}
            </span>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative w-9 h-9 bg-[#d8d8d8] rounded-full flex items-center justify-center hover:bg-[#c8c8c8] transition"
            >
              <Bell size={17} strokeWidth={1.8} className="text-[#62748e]" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white flex items-center justify-center" style={{ fontSize: 9, fontWeight: 700 }}>
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setShowNotifications(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-12 z-40 w-80 bg-white rounded-3xl shadow-xl border border-black/8 overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-5 py-4 border-b border-black/5">
                      <span style={{ fontSize: 15, fontWeight: 600, color: "#45556c" }}>Notifications</span>
                      {unreadCount > 0 && (
                        <button onClick={markAllRead} className="text-[#2DBDB6] hover:underline" style={{ fontSize: 12 }}>
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((n) => {
                        const Icon = n.icon;
                        return (
                          <div key={n.id} className={`flex gap-3 px-5 py-3.5 border-b border-black/5 ${!n.read ? "bg-[#f8fffe]" : ""}`}>
                            <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ backgroundColor: n.iconColor + "20" }}>
                              <Icon size={15} style={{ color: n.iconColor }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <p style={{ fontSize: 13, fontWeight: 600, color: "#45556c" }}>{n.title}</p>
                                <span style={{ fontSize: 11, color: "#90a1b9", flexShrink: 0 }}>{n.time}</span>
                              </div>
                              <p style={{ fontSize: 12, color: "#62748e", lineHeight: 1.4 }}>{n.message}</p>
                            </div>
                            {!n.read && <div className="w-2 h-2 bg-[#2DBDB6] rounded-full mt-1.5 flex-shrink-0" />}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Avatar */}
          <div className="relative">
            <div
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2DBDB6] to-[#45556c] flex items-center justify-center text-white cursor-pointer hover:opacity-90 transition shadow-sm"
            >
              <span style={{ fontSize: 16, fontWeight: 700 }}>
                {profile?.name ? profile.name.charAt(0).toUpperCase() : "V"}
              </span>
            </div>

            <AnimatePresence>
              {showProfile && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setShowProfile(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-14 z-40 w-72 bg-white rounded-3xl shadow-xl border border-black/8 overflow-hidden"
                  >
                    {/* Profile Header */}
                    <div className="border-b border-black/6 px-5 pt-5 pb-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#2DBDB6] to-[#45556c] flex items-center justify-center text-white flex-shrink-0 shadow-sm">
                          <span style={{ fontSize: 22, fontWeight: 700 }}>
                            {profile?.name ? profile.name.charAt(0).toUpperCase() : "V"}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }} className="truncate">{profile?.name || "Vivi"}</p>
                          <p style={{ fontSize: 12, color: "#90a1b9" }} className="truncate">{profile?.email || "vivi@bewell.app"}</p>
                          <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full capitalize" style={{ fontSize: 11, fontWeight: 600, backgroundColor: roleColor, color: roleTextColor }}>
                            {profile?.role || "member"}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {[{ label: "BMI", value: profile?.bmi ?? 21.5 }, { label: "TDEE", value: profile?.tdee ?? 1772 }, { label: "Bcoins", value: 355 }].map(({ label, value }) => (
                          <div key={label} className="flex-1 bg-[#f4f4f4] rounded-2xl px-3 py-2 text-center">
                            <p style={{ fontSize: 11, color: "#90a1b9" }}>{label}</p>
                            <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }}>{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                      {[
                        { icon: User, label: "View Profile", action: () => { navigate("/settings"); setShowProfile(false); } },
                        { icon: Clock, label: "My History", action: () => { navigate("/history"); setShowProfile(false); } },
                        { icon: HelpCircle, label: "Help & Support", action: () => setShowProfile(false) },
                      ].map(({ icon: Icon, label, action }) => (
                        <button key={label} onClick={action} className="w-full flex items-center gap-3 px-5 py-3 hover:bg-[#f8f8f8] transition group">
                          <div className="w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center flex-shrink-0 group-hover:bg-[#e8e8e8] transition">
                            <Icon size={15} className="text-[#62748e]" />
                          </div>
                          <span style={{ fontSize: 14, color: "#45556c", fontWeight: 500 }} className="flex-1 text-left">{label}</span>
                          <ChevronRight size={14} className="text-[#c0ccd8]" />
                        </button>
                      ))}
                    </div>

                    {/* Logout */}
                    <div className="border-t border-black/6 px-4 pb-4 pt-2">
                      <button onClick={() => { navigate("/"); setShowProfile(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-red-50 transition group">
                        <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition">
                          <LogOut size={15} className="text-red-400" />
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 500, color: "#ef4444" }}>Log Out</span>
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Body: sidebar + content */}
      <div className="flex flex-1 pt-20 min-w-0">
        {/* Left Sidebar Navigation */}
        <aside className="fixed left-0 top-20 bottom-0 w-20 flex flex-col items-center pt-6 z-30 flex-shrink-0">
          {/* Main nav pill */}
          <div className="bg-[#e1e1e1]/60 rounded-[40px] py-5 px-2.5 flex flex-col gap-4">
            {NAV_ITEMS.map(({ to, icon: Icon, label, exact }) => (
              <NavLink
                key={to}
                to={to}
                end={exact}
                className={({ isActive }) =>
                  `relative w-10 h-10 rounded-full flex items-center justify-center transition group ${isActive ? "bg-white shadow-sm" : "hover:bg-white/60"}`
                }
                title={label}
              >
                {({ isActive }) => (
                  <>
                    <Icon size={18} strokeWidth={1.8} className={isActive ? "text-[#2DBDB6]" : "text-[#62748e]"} />
                    <span className="absolute left-14 bg-[#45556c] text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none z-50" style={{ fontSize: 11 }}>
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Suggest a Class — separated at bottom */}
          <div className="mt-auto mb-6">
            <button
              onClick={() => { setSuggestSent(false); setSuggestType(""); setSuggestNote(""); setShowSuggestModal(true); }}
              className="relative w-10 h-10 rounded-full bg-[#e1e1e1]/60 flex items-center justify-center hover:bg-white/80 transition group"
              title="Suggest a Class"
            >
              <Send size={17} strokeWidth={1.8} className="text-[#62748e]" />
              <span className="absolute left-14 bg-[#45556c] text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none z-50" style={{ fontSize: 11 }}>
                Suggest a Class
              </span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-20 min-w-0 max-w-full overflow-x-hidden rounded-b-[0px] rounded-tl-[40px] rounded-tr-[0px] bg-[#0000000d] pl-[20px] pr-[0px] pt-[0px] pb-[32px]">
          <Outlet />
        </main>
      </div>

      {/* ===== Settings Modal ===== */}
      <AnimatePresence>
        {showSettingsModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
              onClick={() => setShowSettingsModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <div
                className="pointer-events-auto w-full max-w-sm mx-4 bg-white rounded-[32px] shadow-2xl border border-black/8 overflow-hidden flex flex-col"
                style={{ maxHeight: "88vh" }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* ── HOME VIEW ── */}
                <AnimatePresence mode="wait">
                  {settingsView === "home" && (
                    <motion.div
                      key="home"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col"
                    >
                      {/* Close button */}
                      <div className="flex justify-end px-5 pt-5 pb-0">
                        <button onClick={() => setShowSettingsModal(false)} className="w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e8e8e8] transition">
                          <X size={15} className="text-[#62748e]" />
                        </button>
                      </div>

                      {/* Profile header */}
                      <div className="px-6 pt-3 pb-5">
                        <div className="flex items-center gap-4 mb-5">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2DBDB6] to-[#45556c] flex items-center justify-center text-white flex-shrink-0 shadow-sm" style={{ fontSize: 24, fontWeight: 700 }}>
                            {(profile?.name || "V").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p style={{ fontSize: 20, fontWeight: 700, color: "#45556c" }}>{profile?.name || "Vivi"}</p>
                            <p style={{ fontSize: 13, color: "#90a1b9" }}>{profile?.email || "vivi@bewell.app"}</p>
                            <span className="inline-block mt-1.5 px-3 py-1 rounded-full capitalize" style={{ fontSize: 12, fontWeight: 600, backgroundColor: roleColor, color: roleTextColor }}>
                              {profile?.role || "Member"}
                            </span>
                          </div>
                        </div>

                        {/* Stats row */}
                        <div className="flex gap-2">
                          {[{ label: "BMI", value: profile?.bmi ?? 21.5 }, { label: "TDEE", value: profile?.tdee ?? 1772 }, { label: "Bcoins", value: 355 }].map(({ label, value }) => (
                            <div key={label} className="flex-1 bg-[#f4f4f4] rounded-2xl px-2 py-3 text-center">
                              <p style={{ fontSize: 11, color: "#90a1b9" }}>{label}</p>
                              <p style={{ fontSize: 18, fontWeight: 700, color: "#45556c" }}>{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="h-px bg-black/5 mx-0" />

                      {/* Settings menu rows */}
                      <div className="py-2">
                        {[
                          { icon: User, label: "Profile", sub: "Edit name, weight, height", view: "profile" as const },
                          { icon: Globe, label: "Preferences", sub: "Language & display mode", view: "preferences" as const },
                          { icon: Bell, label: "Notifications", sub: "Alerts & reminders", view: "notifications" as const },
                          { icon: Shield, label: "Account", sub: "Reset or log out", view: "account" as const },
                        ].map(({ icon: Icon, label, sub, view }) => (
                          <button
                            key={label}
                            onClick={() => setSettingsView(view)}
                            className="w-full flex items-center gap-4 px-6 py-3.5 hover:bg-[#f8f8f8] transition group"
                          >
                            <div className="w-9 h-9 rounded-full bg-[#f1f1f1] flex items-center justify-center flex-shrink-0 group-hover:bg-[#e8e8e8] transition">
                              <Icon size={16} className="text-[#62748e]" />
                            </div>
                            <div className="flex-1 text-left">
                              <p style={{ fontSize: 15, fontWeight: 500, color: "#45556c" }}>{label}</p>
                              <p style={{ fontSize: 12, color: "#90a1b9" }}>{sub}</p>
                            </div>
                            <ChevronRight size={15} className="text-[#c0ccd8]" />
                          </button>
                        ))}
                      </div>

                      {/* Divider */}
                      <div className="h-px bg-black/5" />

                      {/* Log Out */}
                      <div className="px-4 py-3">
                        <button
                          onClick={() => { setShowSettingsModal(false); navigate("/"); }}
                          className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-red-50 transition group"
                        >
                          <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition">
                            <LogOut size={16} className="text-red-400" />
                          </div>
                          <span style={{ fontSize: 15, fontWeight: 500, color: "#ef4444" }}>Log Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ── PROFILE SUB-VIEW ── */}
                  {settingsView === "profile" && (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col overflow-y-auto"
                      style={{ maxHeight: "88vh" }}
                    >
                      {/* Sub-view header */}
                      <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-black/5 flex-shrink-0">
                        <button onClick={() => { setSettingsView("home"); setSettingsEditProfile(false); }} className="w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e8e8e8] transition">
                          <ChevronLeft size={15} className="text-[#62748e]" />
                        </button>
                        <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }}>Profile</p>
                        <button onClick={() => setSettingsEditProfile(!settingsEditProfile)} className="ml-auto flex items-center gap-1 text-[#2DBDB6]" style={{ fontSize: 13 }}>
                          <Edit3 size={13} />
                          {settingsEditProfile ? "Cancel" : "Edit"}
                        </button>
                      </div>

                      <div className="px-6 py-5 space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#2DBDB6] to-[#45556c] flex items-center justify-center text-white flex-shrink-0" style={{ fontSize: 20, fontWeight: 700 }}>
                            {(profileForm.name || "V").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }}>{profileForm.name}</p>
                            <p style={{ fontSize: 13, color: "#90a1b9" }}>{profile.gender || "female"} · {profileForm.age} yrs</p>
                          </div>
                        </div>

                        {settingsEditProfile ? (
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { label: "Name", key: "name", type: "text" },
                              { label: "Age", key: "age", type: "number" },
                              { label: "Weight (kg)", key: "weight", type: "number" },
                              { label: "Height (cm)", key: "height", type: "number" },
                            ].map(({ label, key, type }) => (
                              <div key={key}>
                                <label className="block text-[#62748e] mb-1.5" style={{ fontSize: 12 }}>{label}</label>
                                <input
                                  type={type}
                                  value={profileForm[key as keyof typeof profileForm]}
                                  onChange={(e) => setProfileForm((f) => ({ ...f, [key]: type === "number" ? parseFloat(e.target.value) || 0 : e.target.value }))}
                                  className="w-full bg-[#f1f1f1] rounded-xl px-3 py-2 text-[#45556c] outline-none focus:ring-2 focus:ring-[#2DBDB6]/20"
                                  style={{ fontSize: 14 }}
                                />
                              </div>
                            ))}
                            <div className="col-span-2">
                              <button onClick={handleSaveProfile} className="w-full py-3 bg-[#2DBDB6] text-white rounded-2xl hover:bg-[#28a8a1] transition" style={{ fontSize: 14, fontWeight: 600 }}>
                                Save Changes
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { label: "BMI", value: profile.bmi ?? 21.5, sub: "Healthy Weight" },
                              { label: "TDEE", value: `${profile.tdee ?? 1772}`, sub: "kcal/day" },
                              { label: "Weight", value: `${profileForm.weight} kg`, sub: "" },
                              { label: "Height", value: `${profileForm.height} cm`, sub: "" },
                            ].map(({ label, value, sub }) => (
                              <div key={label} className="bg-[#f1f1f1] rounded-2xl px-4 py-3">
                                <p style={{ fontSize: 12, color: "#90a1b9" }}>{label}</p>
                                <p style={{ fontSize: 18, fontWeight: 700, color: "#45556c" }}>{value}</p>
                                {sub && <p style={{ fontSize: 12, color: "#62748e" }}>{sub}</p>}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* ── PREFERENCES SUB-VIEW ── */}
                  {settingsView === "preferences" && (
                    <motion.div
                      key="preferences"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col overflow-y-auto"
                      style={{ maxHeight: "88vh" }}
                    >
                      <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-black/5 flex-shrink-0">
                        <button onClick={() => setSettingsView("home")} className="w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e8e8e8] transition">
                          <ChevronLeft size={15} className="text-[#62748e]" />
                        </button>
                        <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }}>Preferences</p>
                      </div>
                      <div className="px-6 py-5 space-y-6">
                        {/* Language */}
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 600, color: "#45556c" }} className="mb-3">Language</p>
                          <div className="grid grid-cols-2 gap-2">
                            {LANGUAGES.map((lang) => (
                              <button
                                key={lang.code}
                                onClick={() => setSettingsLanguage(lang.code)}
                                className={`flex items-center gap-2 p-3 rounded-2xl border-2 transition ${settingsLanguage === lang.code ? "border-[#2DBDB6] bg-[#2DBDB6]/10" : "border-[#e1e1e1] hover:border-[#2DBDB6]/30"}`}
                              >
                                <span style={{ fontSize: 18 }}>{lang.flag}</span>
                                <span className={settingsLanguage === lang.code ? "text-[#2DBDB6]" : "text-[#62748e]"} style={{ fontSize: 13, fontWeight: 500 }}>{lang.label}</span>
                                {settingsLanguage === lang.code && <Check size={13} className="text-[#2DBDB6] ml-auto" />}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Display Mode */}
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 600, color: "#45556c" }} className="mb-3">Display Mode</p>
                          <div className="grid grid-cols-2 gap-2">
                            {[{ label: "Light", value: false, icon: Sun }, { label: "Dark", value: true, icon: Moon }].map(({ label, value, icon: Icon }) => (
                              <button
                                key={label}
                                onClick={() => setSettingsDarkMode(value)}
                                className={`flex items-center gap-2 p-3 rounded-2xl border-2 transition ${settingsDarkMode === value ? "border-[#2DBDB6] bg-[#2DBDB6]/10" : "border-[#e1e1e1] hover:border-[#2DBDB6]/30"}`}
                              >
                                <Icon size={16} className={settingsDarkMode === value ? "text-[#2DBDB6]" : "text-[#62748e]"} />
                                <span className={settingsDarkMode === value ? "text-[#2DBDB6]" : "text-[#62748e]"} style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
                              </button>
                            ))}
                          </div>
                          <p style={{ fontSize: 11, color: "#90a1b9" }} className="mt-2">Dark mode coming soon</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ── NOTIFICATIONS SUB-VIEW ── */}
                  {settingsView === "notifications" && (
                    <motion.div
                      key="notifications"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col"
                    >
                      <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-black/5 flex-shrink-0">
                        <button onClick={() => setSettingsView("home")} className="w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e8e8e8] transition">
                          <ChevronLeft size={15} className="text-[#62748e]" />
                        </button>
                        <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }}>Notifications</p>
                      </div>
                      <div className="px-6 py-2">
                        {[
                          { key: "classReminder", label: "Class Reminders", sub: "30 min before class starts" },
                          { key: "bcoinUpdates", label: "Bcoin Updates", sub: "When you earn or lose Bcoins" },
                          { key: "suggestions", label: "AI Suggestions", sub: "Personalized class recommendations" },
                          { key: "newsletter", label: "Newsletter", sub: "Monthly wellness tips" },
                        ].map(({ key, label, sub }) => (
                          <div key={key} className="flex items-center justify-between py-4 border-b border-black/5 last:border-0">
                            <div>
                              <p style={{ fontSize: 14, fontWeight: 500, color: "#45556c" }}>{label}</p>
                              <p style={{ fontSize: 12, color: "#90a1b9" }}>{sub}</p>
                            </div>
                            <button
                              onClick={() => setSettingsNotifications((n) => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                              className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${settingsNotifications[key as keyof typeof settingsNotifications] ? "bg-[#2DBDB6]" : "bg-[#d8d8d8]"}`}
                            >
                              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${settingsNotifications[key as keyof typeof settingsNotifications] ? "translate-x-6" : "translate-x-1"}`} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* ── ACCOUNT SUB-VIEW ── */}
                  {settingsView === "account" && (
                    <motion.div
                      key="account"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col"
                    >
                      <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-black/5 flex-shrink-0">
                        <button onClick={() => setSettingsView("home")} className="w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e8e8e8] transition">
                          <ChevronLeft size={15} className="text-[#62748e]" />
                        </button>
                        <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }}>Account</p>
                      </div>
                      <div className="px-4 py-4 space-y-3">
                        <button onClick={handleReset} className="w-full flex items-center justify-between p-4 bg-[#f1f1f1] rounded-2xl hover:bg-[#eaeaea] transition">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#2DBDB6]/10 flex items-center justify-center flex-shrink-0">
                              <Trash2 size={15} className="text-[#2DBDB6]" />
                            </div>
                            <div className="text-left">
                              <p style={{ fontSize: 14, fontWeight: 500, color: "#45556c" }}>Reset Onboarding</p>
                              <p style={{ fontSize: 12, color: "#90a1b9" }}>Re-do setup and recalculate BMI/TDEE</p>
                            </div>
                          </div>
                          <ChevronRight size={16} className="text-[#90a1b9]" />
                        </button>
                        <button onClick={() => { setShowSettingsModal(false); navigate("/"); }} className="w-full flex items-center justify-between p-4 bg-red-50 rounded-2xl hover:bg-red-100 transition">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                              <LogOut size={15} className="text-red-400" />
                            </div>
                            <div className="text-left">
                              <p style={{ fontSize: 14, fontWeight: 500, color: "#ef4444" }}>Log Out</p>
                              <p style={{ fontSize: 12, color: "#fca5a5" }}>Sign out of your account</p>
                            </div>
                          </div>
                          <ChevronRight size={16} className="text-red-300" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ===== Suggest a Class Modal ===== */}
      <AnimatePresence>
        {showSuggestModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
              onClick={() => setShowSuggestModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <div
                className="pointer-events-auto w-full max-w-sm mx-4 bg-white rounded-[32px] shadow-2xl border border-black/8 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-black/5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#2DBDB6]/10 flex items-center justify-center">
                      <Send size={16} className="text-[#2DBDB6]" />
                    </div>
                    <div>
                      <p style={{ fontSize: 16, fontWeight: 700, color: "#45556c" }}>Suggest a Class</p>
                      <p style={{ fontSize: 12, color: "#90a1b9" }}>Request a class for Admin to review</p>
                    </div>
                  </div>
                  <button onClick={() => setShowSuggestModal(false)} className="w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e8e8e8] transition">
                    <X size={14} className="text-[#62748e]" />
                  </button>
                </div>

                <div className="px-6 py-5">
                  {!suggestSent ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[#62748e] mb-2" style={{ fontSize: 13 }}>Class Type</label>
                        <div className="flex flex-wrap gap-2">
                          {CLASS_TYPES.map((t) => (
                            <button
                              key={t}
                              onClick={() => setSuggestType(t)}
                              className={`px-3 py-1.5 rounded-full border-2 transition ${suggestType === t ? "border-[#2DBDB6] bg-[#2DBDB6]/10 text-[#2DBDB6]" : "border-[#e1e1e1] text-[#62748e] hover:border-[#2DBDB6]/30"}`}
                              style={{ fontSize: 13 }}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-[#62748e] mb-2" style={{ fontSize: 13 }}>Additional Notes</label>
                        <textarea
                          value={suggestNote}
                          onChange={(e) => setSuggestNote(e.target.value)}
                          placeholder="Why would you like this class? Best time, etc..."
                          className="w-full bg-[#f1f1f1] rounded-2xl px-4 py-3 text-[#45556c] outline-none resize-none"
                          style={{ fontSize: 14 }}
                          rows={3}
                        />
                      </div>
                      <button
                        onClick={handleSuggest}
                        disabled={!suggestType}
                        className="w-full py-3 bg-[#2DBDB6] text-white rounded-2xl disabled:opacity-40 hover:bg-[#28a8a1] transition"
                        style={{ fontSize: 14, fontWeight: 600 }}
                      >
                        Send Request to Admin
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <div className="w-14 h-14 bg-[#2DBDB6]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Check size={22} className="text-[#2DBDB6]" />
                      </div>
                      <p style={{ fontSize: 15, fontWeight: 600, color: "#45556c" }}>Request Sent!</p>
                      <p style={{ fontSize: 13, color: "#90a1b9" }}>Admin will review your suggestion</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}