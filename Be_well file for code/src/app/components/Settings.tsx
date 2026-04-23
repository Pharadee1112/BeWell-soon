import { useState } from "react";
import { motion } from "motion/react";
import {
  Globe, Moon, Sun, ChevronRight, User, Bell,
  Shield, LogOut, Send, Check, Trash2, Edit3,
} from "lucide-react";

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

export function Settings() {
  const [language, setLanguage] = useState("en");
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    classReminder: true,
    bcoinUpdates: true,
    suggestions: true,
    newsletter: false,
  });
  const [showSuggestForm, setShowSuggestForm] = useState(false);
  const [suggestType, setSuggestType] = useState("");
  const [suggestNote, setSuggestNote] = useState("");
  const [suggestSent, setSuggestSent] = useState(false);
  const [editProfile, setEditProfile] = useState(false);

  const profile = (() => {
    try {
      const stored = localStorage.getItem("bewell_profile");
      return stored ? JSON.parse(stored) : { name: "Vivi", gender: "female", age: 25, weight: 55, height: 165, bmi: 21.5, tdee: 1772 };
    } catch {
      return { name: "Vivi", gender: "female", age: 25, weight: 55, height: 165, bmi: 21.5, tdee: 1772 };
    }
  })();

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
    setEditProfile(false);
  };

  const handleSuggest = () => {
    if (!suggestType) return;
    setSuggestSent(true);
    setTimeout(() => {
      setSuggestSent(false);
      setShowSuggestForm(false);
      setSuggestType("");
      setSuggestNote("");
    }, 2500);
  };

  const handleReset = () => {
    if (window.confirm("Reset onboarding? You will be taken back to the setup screen.")) {
      localStorage.removeItem("bewell_onboarded");
      localStorage.removeItem("bewell_profile");
      window.location.reload();
    }
  };

  return (
    <div className="space-y-5 max-w-2xl px-[0px] py-[20px]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8"
      >
        <h1 className="text-[#45556c]" style={{ fontSize: 26, fontWeight: 700 }}>
          Settings
        </h1>
        <p className="text-[#90a1b9]" style={{ fontSize: 14 }}>
          Manage your profile and preferences
        </p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <User size={18} className="text-[#2DBDB6]" />
            <h2 className="text-[#45556c]" style={{ fontSize: 16, fontWeight: 700 }}>
              My Profile
            </h2>
          </div>
          <button
            onClick={() => setEditProfile(!editProfile)}
            className="flex items-center gap-1.5 text-[#2DBDB6]"
            style={{ fontSize: 13 }}
          >
            <Edit3 size={14} />
            {editProfile ? "Cancel" : "Edit"}
          </button>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2DBDB6] to-[#45556c] flex items-center justify-center text-white" style={{ fontSize: 22, fontWeight: 700 }}>
            {(profileForm.name || "V").charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-[#45556c]" style={{ fontSize: 16, fontWeight: 700 }}>
              {profileForm.name}
            </p>
            <p className="text-[#90a1b9]" style={{ fontSize: 13 }}>
              {profile.gender || "female"} · {profile.age || 25} years
            </p>
            <span className="inline-block bg-[#d8d8d8] text-[#45556c] px-2.5 py-0.5 rounded-full mt-1" style={{ fontSize: 11, fontWeight: 500 }}>
              member
            </span>
          </div>
        </div>

        {/* Profile form / display */}
        {editProfile ? (
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Name", key: "name", type: "text" },
              { label: "Age", key: "age", type: "number" },
              { label: "Weight (kg)", key: "weight", type: "number" },
              { label: "Height (cm)", key: "height", type: "number" },
            ].map(({ label, key, type }) => (
              <div key={key}>
                <label className="block text-[#62748e] mb-1.5" style={{ fontSize: 13 }}>
                  {label}
                </label>
                <input
                  type={type}
                  value={profileForm[key as keyof typeof profileForm]}
                  onChange={(e) =>
                    setProfileForm((f) => ({
                      ...f,
                      [key]: type === "number" ? parseFloat(e.target.value) || 0 : e.target.value,
                    }))
                  }
                  className="w-full bg-[#f1f1f1] rounded-xl px-3 py-2.5 text-[#45556c] outline-none focus:ring-2 focus:ring-[#2DBDB6]/20"
                  style={{ fontSize: 14 }}
                />
              </div>
            ))}
            <div className="col-span-2">
              <button
                onClick={handleSaveProfile}
                className="w-full py-3 bg-[#2DBDB6] text-white rounded-2xl hover:bg-[#28a8a1] transition"
                style={{ fontSize: 14, fontWeight: 600 }}
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "BMI", value: profile.bmi ?? 21.5, sub: "Healthy Weight" },
              { label: "TDEE", value: profile.tdee ?? 1772, sub: "kcal/day" },
              { label: "Weight", value: `${profileForm.weight} kg`, sub: "" },
              { label: "Height", value: `${profileForm.height} cm`, sub: "" },
            ].map(({ label, value, sub }) => (
              <div key={label} className="bg-[#f1f1f1] rounded-2xl px-4 py-3">
                <p className="text-[#90a1b9]" style={{ fontSize: 12 }}>{label}</p>
                <p className="text-[#45556c]" style={{ fontSize: 20, fontWeight: 700 }}>
                  {value}
                </p>
                {sub && <p className="text-[#62748e]" style={{ fontSize: 12 }}>{sub}</p>}
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Language */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8"
      >
        <div className="flex items-center gap-3 mb-5">
          <Globe size={18} className="text-[#2DBDB6]" />
          <h2 className="text-[#45556c]" style={{ fontSize: 16, fontWeight: 700 }}>
            Language
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition ${
                language === lang.code
                  ? "border-[#2DBDB6] bg-[#2DBDB6]/10"
                  : "border-[#e1e1e1] hover:border-[#2DBDB6]/30"
              }`}
            >
              <span style={{ fontSize: 20 }}>{lang.flag}</span>
              <span
                className={language === lang.code ? "text-[#2DBDB6]" : "text-[#62748e]"}
                style={{ fontSize: 14, fontWeight: 500 }}
              >
                {lang.label}
              </span>
              {language === lang.code && (
                <Check size={14} className="text-[#2DBDB6] ml-auto" />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Display Mode */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8"
      >
        <div className="flex items-center gap-3 mb-5">
          {darkMode ? <Moon size={18} className="text-[#2DBDB6]" /> : <Sun size={18} className="text-[#2DBDB6]" />}
          <h2 className="text-[#45556c]" style={{ fontSize: 16, fontWeight: 700 }}>
            Display Mode
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Light", value: false, icon: Sun },
            { label: "Dark", value: true, icon: Moon },
          ].map(({ label, value, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setDarkMode(value)}
              className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition ${
                darkMode === value
                  ? "border-[#2DBDB6] bg-[#2DBDB6]/10"
                  : "border-[#e1e1e1] hover:border-[#2DBDB6]/30"
              }`}
            >
              <Icon size={18} className={darkMode === value ? "text-[#2DBDB6]" : "text-[#62748e]"} />
              <span
                className={darkMode === value ? "text-[#2DBDB6]" : "text-[#62748e]"}
                style={{ fontSize: 14, fontWeight: 500 }}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
        <p className="text-[#90a1b9] mt-3" style={{ fontSize: 12 }}>
          Dark mode coming soon · Currently in preview
        </p>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8"
      >
        <div className="flex items-center gap-3 mb-5">
          <Bell size={18} className="text-[#2DBDB6]" />
          <h2 className="text-[#45556c]" style={{ fontSize: 16, fontWeight: 700 }}>
            Notifications
          </h2>
        </div>
        <div className="space-y-4">
          {[
            { key: "classReminder", label: "Class Reminders", sub: "30 min before class starts" },
            { key: "bcoinUpdates", label: "Bcoin Updates", sub: "When you earn or lose Bcoins" },
            { key: "suggestions", label: "AI Suggestions", sub: "Personalized class recommendations" },
            { key: "newsletter", label: "Newsletter", sub: "Monthly wellness tips" },
          ].map(({ key, label, sub }) => (
            <div key={key} className="flex items-center justify-between py-2 border-b border-black/5 last:border-0">
              <div>
                <p className="text-[#45556c]" style={{ fontSize: 14, fontWeight: 500 }}>{label}</p>
                <p className="text-[#90a1b9]" style={{ fontSize: 12 }}>{sub}</p>
              </div>
              <button
                onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  notifications[key as keyof typeof notifications]
                    ? "bg-[#2DBDB6]"
                    : "bg-[#d8d8d8]"
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    notifications[key as keyof typeof notifications]
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Suggest a Class */}
      

      {/* Account Actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8"
      >
        <div className="flex items-center gap-3 mb-5">
          <Shield size={18} className="text-[#2DBDB6]" />
          <h2 className="text-[#45556c]" style={{ fontSize: 16, fontWeight: 700 }}>
            Account
          </h2>
        </div>
        <div className="space-y-2">
          <button
            onClick={handleReset}
            className="w-full flex items-center justify-between p-4 bg-[#f1f1f1] rounded-2xl hover:bg-[#eaeaea] transition"
          >
            <div className="flex items-center gap-3">
              <RotateCCW />
              <div className="text-left">
                <p className="text-[#45556c]" style={{ fontSize: 14, fontWeight: 500 }}>
                  Reset Onboarding
                </p>
                <p className="text-[#90a1b9]" style={{ fontSize: 12 }}>
                  Re-do setup and recalculate BMI/TDEE
                </p>
              </div>
            </div>
            <ChevronRight size={16} className="text-[#90a1b9]" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function RotateCCW() {
  return (
    <div className="w-8 h-8 rounded-full bg-[#2DBDB6]/10 flex items-center justify-center flex-shrink-0">
      <Trash2 size={14} className="text-[#2DBDB6]" />
    </div>
  );
}
