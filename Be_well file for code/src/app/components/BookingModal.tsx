import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Clock, Dumbbell, Users, Check } from "lucide-react";

interface ClassInfo {
  name: string;
  coach: string;
  time: string;
  duration: string;
  capacity: number;
  intensity: string;
  image: string;
}

interface BookingModalProps {
  classInfo: ClassInfo;
  onClose: () => void;
  onConfirm: (date: string, time: string) => void;
}

const TIMES = ["07:00", "09:00", "11:00", "14:00", "17:00", "19:00"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const DAY_NAMES = ["Su","Mo","Tu","We","Th","Fr","Sa"];

export function BookingModal({ classInfo, onClose, onConfirm }: BookingModalProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
    setSelectedDate(null);
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
    setSelectedDate(null);
  };

  const isDatePast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    const todayCopy = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return d < todayCopy;
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;
    setConfirmed(true);
    setTimeout(() => {
      const dateStr = `${MONTH_NAMES[viewMonth]} ${selectedDate}, ${viewYear}`;
      onConfirm(dateStr, selectedTime);
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden z-10"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e1e1e1] transition z-10"
          >
            <X size={15} className="text-[#62748e]" />
          </button>

          {/* Class info header */}
          <div
            className="relative h-28 overflow-hidden"
            style={{
              backgroundImage: `url(${classInfo.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
            <div className="absolute bottom-4 left-5">
              <p className="text-white" style={{ fontSize: 20, fontWeight: 700 }}>
                {classInfo.name}
              </p>
              <p className="text-white/70" style={{ fontSize: 13 }}>
                with {classInfo.coach}
              </p>
            </div>
            <div className="absolute top-4 right-14">
              <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full" style={{ fontSize: 12 }}>
                {classInfo.intensity}
              </span>
            </div>
          </div>

          {/* Class meta */}
          <div className="flex gap-4 px-5 py-3 border-b border-black/5">
            <div className="flex items-center gap-1.5 text-[#62748e]">
              <Clock size={13} strokeWidth={2} />
              <span style={{ fontSize: 13 }}>{classInfo.time}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#62748e]">
              <Dumbbell size={13} strokeWidth={2} />
              <span style={{ fontSize: 13 }}>{classInfo.duration}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#62748e]">
              <Users size={13} strokeWidth={2} />
              <span style={{ fontSize: 13 }}>{classInfo.capacity} spots</span>
            </div>
          </div>

          <div className="p-5">
            {!confirmed ? (
              <>
                {/* Calendar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <p style={{ fontSize: 14, fontWeight: 600, color: "#45556c" }}>
                      {MONTH_NAMES[viewMonth]} {viewYear}
                    </p>
                    <div className="flex gap-1">
                      <button
                        onClick={handlePrevMonth}
                        className="w-7 h-7 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e1e1e1] transition"
                      >
                        <ChevronLeft size={13} className="text-[#62748e]" />
                      </button>
                      <button
                        onClick={handleNextMonth}
                        className="w-7 h-7 rounded-full bg-[#f1f1f1] flex items-center justify-center hover:bg-[#e1e1e1] transition"
                      >
                        <ChevronRight size={13} className="text-[#62748e]" />
                      </button>
                    </div>
                  </div>

                  {/* Day headers */}
                  <div className="grid grid-cols-7 mb-1">
                    {DAY_NAMES.map((d) => (
                      <div
                        key={d}
                        className="text-center text-[#90a1b9]"
                        style={{ fontSize: 11, fontWeight: 600 }}
                      >
                        {d}
                      </div>
                    ))}
                  </div>

                  {/* Days grid */}
                  <div className="grid grid-cols-7 gap-y-1">
                    {Array.from({ length: firstDay }).map((_, i) => (
                      <div key={`empty-${i}`} />
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const past = isDatePast(day);
                      const selected = selectedDate === day;
                      const isToday =
                        day === today.getDate() &&
                        viewMonth === today.getMonth() &&
                        viewYear === today.getFullYear();
                      return (
                        <button
                          key={day}
                          disabled={past}
                          onClick={() => setSelectedDate(day)}
                          className={`h-8 w-8 mx-auto rounded-full flex items-center justify-center transition ${
                            selected
                              ? "bg-[#2DBDB6] text-white"
                              : isToday
                              ? "border-2 border-[#2DBDB6] text-[#2DBDB6]"
                              : past
                              ? "text-[#d8d8d8] cursor-not-allowed"
                              : "text-[#45556c] hover:bg-[#f1f1f1]"
                          }`}
                          style={{ fontSize: 13 }}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time slots */}
                {selectedDate && (
                  <div className="mb-4">
                    <p
                      className="text-[#62748e] mb-2"
                      style={{ fontSize: 13, fontWeight: 600 }}
                    >
                      Select Time
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {TIMES.map((t) => (
                        <button
                          key={t}
                          onClick={() => setSelectedTime(t)}
                          className={`py-2 rounded-xl border-2 transition ${
                            selectedTime === t
                              ? "border-[#2DBDB6] bg-[#2DBDB6]/10 text-[#2DBDB6]"
                              : "border-[#e1e1e1] text-[#62748e] hover:border-[#2DBDB6]/30"
                          }`}
                          style={{ fontSize: 13, fontWeight: 500 }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={handleConfirm}
                  disabled={!selectedDate || !selectedTime}
                  className="w-full py-3 rounded-2xl bg-[#2DBDB6] text-white disabled:opacity-40 hover:bg-[#28a8a1] transition"
                  style={{ fontSize: 15, fontWeight: 600 }}
                >
                  Confirm Booking
                </button>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 bg-[#2DBDB6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={28} className="text-[#2DBDB6]" />
                </div>
                <p style={{ fontSize: 18, fontWeight: 700, color: "#45556c" }}>
                  Booking Confirmed!
                </p>
                <p className="text-[#90a1b9] mt-1" style={{ fontSize: 13 }}>
                  {MONTH_NAMES[viewMonth]} {selectedDate} at {selectedTime}
                </p>
                <p className="text-[#2DBDB6] mt-3" style={{ fontSize: 13, fontWeight: 500 }}>
                  Reminder sent to your email +20 Bcoins upon attendance
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
