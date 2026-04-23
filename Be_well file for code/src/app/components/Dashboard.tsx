import { useState, useRef } from "react";
import {
  Clock,
  Zap,
  Users,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import { BookingModal } from "./BookingModal";
import { BcoinIcon } from "./BcoinIcon";
import { motion } from "motion/react";
import { useNavigate } from "react-router";

// ---- Data ----
const YOGA_IMG = "https://images.unsplash.com/photo-1651077920873-ac1be1b82290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbW9ybmluZyUyMHN0dWRpbyUyMGNsYXNzfGVufDF8fHx8MTc3Njg0NTUxN3ww&ixlib=rb-4.1.0&q=80&w=1080";
const HIIT_IMG = "https://images.unsplash.com/photo-1662386392754-c0fe8e9dc7af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxISUlUJTIwd29ya291dCUyMGd5bSUyMHRyYWluaW5nfGVufDF8fHx8MTc3Njg0NTUxOHww&ixlib=rb-4.1.0&q=80&w=1080";
const BOXING_IMG = "https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBmaXRuZXNzJTIwdHJhaW5pbmclMjBjbGFzc3xlbnwxfHx8fDE3NzY4NDU1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080";
const PILATES_IMG = "https://images.unsplash.com/photo-1767611094402-2b28863b834f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwc3RyZXRjaGluZyUyMHN0dWRpb3xlbnwxfHx8fDE3NzY4NDU1MTl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const MEDITATION_IMG = "https://images.unsplash.com/photo-1768430826748-e5c1c9faf643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwYnJlYXRod29yayUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Njg0NTUyM3ww&ixlib=rb-4.1.0&q=80&w=1080";

const TODAY_CLASSES = [
  {
    id: 1,
    name: "Morning Yoga",
    coach: "Coach Areen",
    time: "07:00",
    duration: "60 mins",
    capacity: 12,
    intensity: "Low",
    intensityColor: "#2DBDB6",
    description: "A gentle flow for flexibility and mindfulness to start your day right.",
    image: YOGA_IMG,
  },
  {
    id: 2,
    name: "HIIT Blast",
    coach: "Coach Mark",
    time: "09:00",
    duration: "45 mins",
    capacity: 15,
    intensity: "High",
    intensityColor: "#ef4444",
    description: "High-intensity intervals for maximum calorie burn and cardiovascular strength.",
    image: HIIT_IMG,
  },
  {
    id: 3,
    name: "Boxing Fundamentals",
    coach: "Coach Dana",
    time: "11:00",
    duration: "60 mins",
    capacity: 10,
    intensity: "Medium",
    intensityColor: "#f97316",
    description: "Learn boxing basics including footwork, jabs, and defensive techniques.",
    image: BOXING_IMG,
  },
  {
    id: 4,
    name: "Core Pilates",
    coach: "Coach Sita",
    time: "14:00",
    duration: "50 mins",
    capacity: 8,
    intensity: "Low",
    intensityColor: "#2DBDB6",
    description: "Strengthen your core with controlled pilates movements and breathing.",
    image: PILATES_IMG,
  },
  {
    id: 5,
    name: "Evening Meditation",
    coach: "Coach Nana",
    time: "18:00",
    duration: "30 mins",
    capacity: 20,
    intensity: "Low",
    intensityColor: "#2DBDB6",
    description: "Wind down with guided meditation and breathing exercises.",
    image: MEDITATION_IMG,
  },
];

const UP_NEXT = [
  {
    id: 1,
    name: "Morning Yoga",
    time: "07:00",
    day: "Tomorrow (Thu)",
    intensity: "Low",
    image: YOGA_IMG,
    intensityColor: "#2DBDB6",
  },
  {
    id: 2,
    name: "HIIT Blast",
    time: "09:00",
    day: "Friday",
    intensity: "High",
    image: HIIT_IMG,
    intensityColor: "#ef4444",
  },
  {
    id: 3,
    name: "Core Pilates",
    time: "14:00",
    day: "Saturday",
    intensity: "Low",
    image: PILATES_IMG,
    intensityColor: "#2DBDB6",
  },
];

const BCOIN_HISTORY = [
  { id: 1, class: "Morning Yoga", amount: 20 },
  { id: 2, class: "HIIT Blast", amount: 20 },
  { id: 3, class: "Boxing Fundamentals", amount: 15 },
  { id: 4, class: "Core Pilates", amount: 20 },
  { id: 5, class: "Morning Yoga", amount: 20 },
];

// April 2026 attendance data
// 0=empty, 1=attended, 2=late, 3=no-show
type AttendanceStatus = 0 | 1 | 2 | 3;
const APRIL_ATTENDANCE: Record<number, AttendanceStatus> = {
  1: 1, 2: 1, 3: 2, 4: 1, 5: 0, 6: 0, 7: 1,
  8: 1, 9: 3, 10: 1, 11: 0, 12: 1, 13: 1, 14: 2,
  15: 1, 16: 1, 17: 0, 18: 0, 19: 1, 20: 1, 21: 1,
};

const DOT_COLORS: Record<AttendanceStatus, string | null> = {
  0: null,
  1: "#22c55e",
  2: "#f97316",
  3: "#ef4444",
};

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export function Dashboard() {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [bookingClass, setBookingClass] = useState<typeof TODAY_CLASSES[0] | null>(null);
  const [bookedClasses, setBookedClasses] = useState<Set<number>>(new Set());
  const [calMonth, setCalMonth] = useState(3); // April (0-indexed)
  const [calYear, setCalYear] = useState(2026);
  const navigate = useNavigate();

  const profile = (() => {
    try {
      const stored = localStorage.getItem("bewell_profile");
      return stored ? JSON.parse(stored) : { name: "Vivi", bmi: 21.5, tdee: 1772 };
    } catch {
      return { name: "Vivi", bmi: 21.5, tdee: 1772 };
    }
  })();

  const visibleCount = 3;
  const maxIdx = TODAY_CLASSES.length - visibleCount;

  const scrollCarousel = (direction: "prev" | "next") => {
    const newIdx = direction === "prev"
      ? Math.max(0, carouselIdx - 1)
      : Math.min(maxIdx, carouselIdx + 1);
    setCarouselIdx(newIdx);
    if (carouselRef.current) {
      const cards = carouselRef.current.children;
      const cardEl = cards[newIdx] as HTMLElement | undefined;
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      }
    }
  };

  const handlePrev = () => scrollCarousel("prev");
  const handleNext = () => scrollCarousel("next");

  const handleBookingConfirm = (classId: number) => {
    setBookedClasses((prev) => new Set(prev).add(classId));
    setTimeout(() => setBookingClass(null), 2000);
  };

  const bmiCategory = (bmi: number) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Healthy Weight";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };

  // Calendar
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const today = new Date();
  const isCurrentMonth =
    calMonth === today.getMonth() && calYear === today.getFullYear();

  const handleCalPrev = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear((y) => y - 1); }
    else setCalMonth((m) => m - 1);
  };
  const handleCalNext = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear((y) => y + 1); }
    else setCalMonth((m) => m + 1);
  };

  return (
    <div className="w-full max-w-full p-[0px] mx-[0px] my-[20px]">
      {/* Row 1: Profile Card + Bcoins Card */}
      <div className="flex gap-5 p-[0px] ml-[0px] mr-[20px] my-[0px]">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8 flex-[1.5]"
        >
          {/* Header */}
          <div className="border-b border-black/8 pb-4 mb-5">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-[#45556c]" style={{ fontSize: 28, fontWeight: 700 }}>
                Hello, {profile.name || "Vivi"}!
              </h1>
              <span
                className="px-3 py-1 rounded-full capitalize"
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  backgroundColor:
                    profile.role === "coach"
                      ? "#7FBBD5"
                      : profile.role === "admin"
                      ? "#F4C4EB"
                      : "#FDC42D",
                  color:
                    profile.role === "coach"
                      ? "#1a4a6b"
                      : profile.role === "admin"
                      ? "#7d2f6e"
                      : "#7a5c00",
                }}
              >
                {profile.role || "member"}
              </span>
            </div>
            <p className="text-[#62748e]" style={{ fontSize: 14 }}>
              Dashboard
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-4">
            <div className="bg-[#f1f1f1] rounded-2xl px-5 py-4 flex-1">
              <p className="text-[#62748e] mb-1" style={{ fontSize: 13 }}>BMI</p>
              <p className="text-[#45556c]" style={{ fontSize: 28, fontWeight: 700 }}>
                {profile.bmi ?? 21.5}
              </p>
              <p className="text-[#62748e]" style={{ fontSize: 13 }}>
                {bmiCategory(profile.bmi ?? 21.5)}
              </p>
            </div>
            <div className="bg-[#f1f1f1] rounded-2xl px-5 py-4 flex-1">
              <p className="text-[#62748e] mb-1" style={{ fontSize: 13 }}>TDEE</p>
              <p className="text-[#45556c]" style={{ fontSize: 28, fontWeight: 700 }}>
                {profile.tdee ?? 1772}
              </p>
              <p className="text-[#62748e]" style={{ fontSize: 13 }}>kcal/day</p>
            </div>
          </div>
        </motion.div>

        {/* My Bcoins Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8 flex-1"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[#45556c]" style={{ fontSize: 14, fontWeight: 600 }}>
              My Bcoins
            </span>
            <BcoinIcon size={22} color="#62748E" />
          </div>
          <p className="text-[#45556c] mb-0.5" style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1px" }}>
            355
          </p>
          <p className="text-[#45556c] mb-5" style={{ fontSize: 13 }}>
            Earned this month
          </p>
          <div className="space-y-2">
            {BCOIN_HISTORY.slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <span className="text-[#90a1b9]" style={{ fontSize: 13 }}>
                  {item.class}
                </span>
                <span className="text-[#90a1b9]" style={{ fontSize: 13, fontWeight: 500 }}>
                  +{item.amount}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Row 2: Today's Classes Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-[#fefefe] rounded-[32px] border border-black/8 p-[28px] ml-[0px] mr-[20px] my-[20px]"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[#45556c]" style={{ fontSize: 22, fontWeight: 700 }}>
            Today's Classes
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              disabled={carouselIdx === 0}
              className="w-9 h-9 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e1e1e1] disabled:opacity-30 transition"
            >
              <ChevronLeft size={16} className="text-[#62748e]" />
            </button>
            <button
              onClick={handleNext}
              disabled={carouselIdx >= maxIdx}
              className="w-9 h-9 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e1e1e1] disabled:opacity-30 transition"
            >
              <ChevronRight size={16} className="text-[#62748e]" />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div
          className="overflow-x-hidden"
          ref={carouselRef}
          style={{ scrollBehavior: "smooth" }}
        >
          <div
            className="flex gap-4 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(calc(-${carouselIdx} * ((100% + 16px) / ${visibleCount})))` }}
          >
            {TODAY_CLASSES.map((cls) => (
              <div
                key={cls.id}
                className="flex-shrink-0 rounded-2xl overflow-hidden border border-black/6"
                style={{ width: `calc((100% - ${(visibleCount - 1) * 16}px) / ${visibleCount})` }}
              >
                {/* Image section */}
                <div
                  className="relative h-32"
                  style={{
                    backgroundImage: `url(${cls.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {/* Intensity bubble */}
                  <div className="absolute top-2.5 right-2.5">
                    <span
                      className="px-2.5 py-1 rounded-full text-white backdrop-blur-sm"
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        backgroundColor: cls.intensityColor + "cc",
                      }}
                    >
                      {cls.intensity}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3">
                    <p className="text-white" style={{ fontSize: 16, fontWeight: 700 }}>
                      {cls.name}
                    </p>
                    <p className="text-white/70" style={{ fontSize: 12 }}>
                      {cls.coach}
                    </p>
                  </div>
                </div>

                {/* Info section */}
                <div className="bg-[#f1f1f1] p-3">
                  <div className="flex gap-3 mb-2">
                    <div className="flex items-center gap-1 text-[#45556c]">
                      <Clock size={12} strokeWidth={2} />
                      <span style={{ fontSize: 11 }}>{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#45556c]">
                      <Zap size={12} strokeWidth={2} />
                      <span style={{ fontSize: 11 }}>{cls.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#45556c]">
                      <Users size={12} strokeWidth={2} />
                      <span style={{ fontSize: 11 }}>{cls.capacity}</span>
                    </div>
                  </div>
                  <p className="text-[#62748e] mb-3 line-clamp-2" style={{ fontSize: 11, lineHeight: 1.5 }}>
                    {cls.description}
                  </p>
                  <button
                    onClick={() => setBookingClass(cls)}
                    className={`w-full py-2 rounded-xl transition ${
                      bookedClasses.has(cls.id)
                        ? "bg-[#2DBDB6]/20 text-[#2DBDB6]"
                        : "bg-[#d8d8d8] text-[#45556c] hover:bg-[#c8c8c8]"
                    }`}
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    {bookedClasses.has(cls.id) ? "✓ Booked" : "Book a Time"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Row 3: Up Next + Attendance Calendar */}
      <div className="flex gap-5 ml-[0px] mr-[20px] my-[20px]">
        {/* Up Next */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8 flex-1"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[#45556c]" style={{ fontSize: 18, fontWeight: 700 }}>
              Up Next
            </h2>
            <button
              onClick={() => navigate("/activities")}
              className="text-[#2DBDB6] hover:underline"
              style={{ fontSize: 13 }}
            >
              See all
            </button>
          </div>
          <div className="space-y-3">
            {UP_NEXT.map((cls) => (
              <div
                key={cls.id}
                className="flex items-center gap-3 p-3 bg-[#f1f1f1] rounded-2xl cursor-pointer hover:bg-[#eaeaea] transition"
                onClick={() => navigate("/activities")}
              >
                <div
                  className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0"
                  style={{
                    backgroundImage: `url(${cls.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="flex-1 min-w-0">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      color: cls.intensityColor,
                      backgroundColor: cls.intensityColor + "20",
                    }}
                  >
                    {cls.intensity}
                  </span>
                  <p className="text-[#45556c] mt-0.5" style={{ fontSize: 15, fontWeight: 700 }}>
                    {cls.name}
                  </p>
                  <p className="text-[#90a1b9]" style={{ fontSize: 12 }}>
                    {cls.time} · {cls.day}
                  </p>
                </div>
                <ChevronRight size={15} className="text-[#90a1b9] flex-shrink-0" />
              </div>
            ))}
          </div>

          {/* Group Chat Section */}
          <div className="pt-4 border-t border-black/5 mx-[0px] mt-[20px] mb-[0px]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#45556c] m-[0px] p-[0px]" style={{ fontSize: 13, fontWeight: 600 }}>
                  Class Group Chat
                </p>
                <p className="text-[#90a1b9] p-[0px]" style={{ fontSize: 11 }}>
                  Join your class community
                </p>
              </div>
              <button className="flex items-center gap-2 bg-[#f1f1f1] hover:bg-[#e5e5e5] px-3 py-2 rounded-xl transition">
                <MessageCircle size={15} className="text-[#2DBDB6]" />
                <span className="text-[#62748e]" style={{ fontSize: 13, fontWeight: 500 }}>
                  Join
                </span>
              </button>
            </div>
            <p className="p-[0px] text-[6px] text-[#90a1b980] mx-[0px] my-[12px]" style={{ fontSize: 6 }}>
              Link will be sent to your registered email for privacy.
            </p>
          </div>
        </motion.div>

        {/* Attendance Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8 flex-[1.4]"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[#45556c]" style={{ fontSize: 18, fontWeight: 700 }}>
              Attendance Calendar
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCalPrev}
                className="w-7 h-7 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e1e1e1] transition"
              >
                <ChevronLeft size={13} className="text-[#62748e]" />
              </button>
              <span className="text-[#62748e]" style={{ fontSize: 13 }}>
                {MONTH_NAMES[calMonth].slice(0, 3)}
              </span>
              <button
                onClick={handleCalNext}
                className="w-7 h-7 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e1e1e1] transition"
              >
                <ChevronRight size={13} className="text-[#62748e]" />
              </button>
            </div>
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 mb-2">
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map((d) => (
              <div key={d} className="text-center text-[#90a1b9]" style={{ fontSize: 12, fontWeight: 600 }}>
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-2">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const status = (isCurrentMonth ? APRIL_ATTENDANCE[day] : 0) as AttendanceStatus;
              const dotColor = DOT_COLORS[status];
              const isToday =
                day === today.getDate() &&
                calMonth === today.getMonth() &&
                calYear === today.getFullYear();

              return (
                <div key={day} className="flex flex-col items-center gap-0.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isToday ? "bg-[#2DBDB6] text-white" : "text-[#45556c]"
                    }`}
                    style={{ fontSize: 13 }}
                  >
                    {day}
                  </div>
                  {dotColor && (
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-5 mt-4 pt-4 border-t border-black/5">
            {[
              { color: "#22c55e", label: "Attended" },
              { color: "#f97316", label: "Late" },
              { color: "#ef4444", label: "No-show" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-[#62748e]" style={{ fontSize: 12 }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Row 4: Performance Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8 ml-[0px] mr-[20px] my-[0px]"
      >
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp size={18} className="text-[#2DBDB6]" />
          <h2 className="text-[#45556c]" style={{ fontSize: 18, fontWeight: 700 }}>
            Performance This Month
          </h2>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Classes Attended", value: "14", sub: "of 20 scheduled" },
            { label: "On-Time Rate", value: "86%", sub: "12 on-time" },
            { label: "Bcoins Earned", value: "355", sub: "+60 from last month" },
            { label: "Streak", value: "5 days", sub: "Personal best: 8" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#f1f1f1] rounded-2xl p-4 text-center">
              <p className="text-[#45556c]" style={{ fontSize: 24, fontWeight: 700 }}>
                {stat.value}
              </p>
              <p className="text-[#62748e]" style={{ fontSize: 12, fontWeight: 600 }}>
                {stat.label}
              </p>
              <p className="text-[#90a1b9] mt-0.5" style={{ fontSize: 11 }}>
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Booking Modal */}
      {bookingClass && (
        <BookingModal
          classInfo={bookingClass}
          onClose={() => setBookingClass(null)}
          onConfirm={(date, time) => {
            handleBookingConfirm(bookingClass.id);
          }}
        />
      )}
    </div>
  );
}