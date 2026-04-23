import { useState } from "react";
import { motion } from "motion/react";
import { Star, Clock, Zap, Dumbbell } from "lucide-react";
import { BcoinIcon } from "./BcoinIcon";

const YOGA_IMG = "https://images.unsplash.com/photo-1651077920873-ac1be1b82290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbW9ybmluZyUyMHN0dWRpbyUyMGNsYXNzfGVufDF8fHx8MTc3Njg0NTUxN3ww&ixlib=rb-4.1.0&q=80&w=1080";
const HIIT_IMG = "https://images.unsplash.com/photo-1662386392754-c0fe8e9dc7af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxISUlUJTIwd29ya291dCUyMGd5bSUyMHRyYWluaW5nfGVufDF8fHx8MTc3Njg0NTUxOHww&ixlib=rb-4.1.0&q=80&w=1080";
const BOXING_IMG = "https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBmaXRuZXNzJTIwdHJhaW5pbmclMjBjbGFzc3xlbnwxfHx8fDE3NzY4NDU1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080";
const PILATES_IMG = "https://images.unsplash.com/photo-1767611094402-2b28863b834f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwc3RyZXRjaGluZyUyMHN0dWRpb3xlbnwxfHx8fDE3NzY4NDU1MTl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const MEDITATION_IMG = "https://images.unsplash.com/photo-1768430826748-e5c1c9faf643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwYnJlYXRod29yayUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Njg0NTUyM3ww&ixlib=rb-4.1.0&q=80&w=1080";

type AttendanceType = "attended" | "late" | "no-show";

interface HistoryItem {
  id: number;
  name: string;
  coach: string;
  date: string;
  time: string;
  duration: string;
  status: AttendanceType;
  bcoins: number;
  rating: number | null;
  review: string;
  image: string;
  intensity: string;
  intensityColor: string;
}

const HISTORY_DATA: HistoryItem[] = [
  { id: 1, name: "Morning Yoga", coach: "Coach Areen", date: "Tue, Apr 22", time: "07:00", duration: "60 mins", status: "attended", bcoins: 20, rating: 5, review: "Amazing session! Very relaxing.", image: YOGA_IMG, intensity: "Low", intensityColor: "#2DBDB6" },
  { id: 2, name: "HIIT Blast", coach: "Coach Mark", date: "Mon, Apr 21", time: "09:00", duration: "45 mins", status: "attended", bcoins: 20, rating: 4, review: "Intense but worth it!", image: HIIT_IMG, intensity: "High", intensityColor: "#ef4444" },
  { id: 3, name: "Boxing Fundamentals", coach: "Coach Dana", date: "Sat, Apr 19", time: "11:00", duration: "60 mins", status: "late", bcoins: 15, rating: 3, review: "Got there late, missed warm-up.", image: BOXING_IMG, intensity: "Medium", intensityColor: "#f97316" },
  { id: 4, name: "Core Pilates", coach: "Coach Sita", date: "Fri, Apr 18", time: "14:00", duration: "50 mins", status: "attended", bcoins: 20, rating: 5, review: "Best pilates class ever!", image: PILATES_IMG, intensity: "Low", intensityColor: "#2DBDB6" },
  { id: 5, name: "Evening Meditation", coach: "Coach Nana", date: "Thu, Apr 17", time: "18:00", duration: "30 mins", status: "no-show", bcoins: 0, rating: null, review: "", image: MEDITATION_IMG, intensity: "Low", intensityColor: "#2DBDB6" },
  { id: 6, name: "Morning Yoga", coach: "Coach Areen", date: "Tue, Apr 15", time: "07:00", duration: "60 mins", status: "attended", bcoins: 20, rating: 4, review: "Great start to the week.", image: YOGA_IMG, intensity: "Low", intensityColor: "#2DBDB6" },
  { id: 7, name: "HIIT Blast", coach: "Coach Mark", date: "Mon, Apr 14", time: "09:00", duration: "45 mins", status: "attended", bcoins: 20, rating: 5, review: "Absolutely crushed it!", image: HIIT_IMG, intensity: "High", intensityColor: "#ef4444" },
];

const STATUS_CONFIG: Record<AttendanceType, { label: string; color: string; bg: string }> = {
  attended: { label: "Attended", color: "#22c55e", bg: "#22c55e20" },
  late: { label: "Late", color: "#f97316", bg: "#f9731620" },
  "no-show": { label: "No-show", color: "#ef4444", bg: "#ef444420" },
};

function StarRating({
  value,
  onChange,
}: {
  value: number | null;
  onChange?: (v: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          onClick={() => onChange?.(s)}
          className={onChange ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            size={16}
            className={
              value !== null && s <= value
                ? "fill-amber-400 text-amber-400"
                : "text-[#d8d8d8]"
            }
          />
        </button>
      ))}
    </div>
  );
}

export function History() {
  const [history, setHistory] = useState(HISTORY_DATA);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editRating, setEditRating] = useState(0);
  const [editReview, setEditReview] = useState("");
  const [filter, setFilter] = useState<"all" | AttendanceType>("all");

  const totalBcoins = history.reduce((s, h) => s + h.bcoins, 0);
  const attendedCount = history.filter((h) => h.status === "attended").length;
  const lateCount = history.filter((h) => h.status === "late").length;
  const noShowCount = history.filter((h) => h.status === "no-show").length;

  const filteredHistory =
    filter === "all" ? history : history.filter((h) => h.status === filter);

  const startEdit = (item: HistoryItem) => {
    setEditingId(item.id);
    setEditRating(item.rating ?? 0);
    setEditReview(item.review);
  };

  const saveEdit = (id: number) => {
    setHistory((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, rating: editRating, review: editReview } : h
      )
    );
    setEditingId(null);
  };

  return (
    <div className="space-y-5 w-full max-w-full px-[0px] py-[20px]">
      {/* Header + Summary */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8 ml-[0px] mr-[20px] mt-[0px] mb-[20px]"
      >
        <h1 className="text-[#45556c] mb-1" style={{ fontSize: 26, fontWeight: 700 }}>
          History
        </h1>
        <p className="text-[#90a1b9] mb-6" style={{ fontSize: 14 }}>
          Your class attendance and Bcoin earnings
        </p>

        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Total Classes", value: history.length, icon: Dumbbell, color: "#62748e" },
            { label: "Attended", value: attendedCount, icon: Star, color: "#22c55e" },
            { label: "Late", value: lateCount, icon: Clock, color: "#f97316" },
            { label: "Total Bcoins", value: totalBcoins, icon: Zap, color: "#2DBDB6" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-[#f1f1f1] rounded-2xl p-4 text-center">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2"
                style={{ backgroundColor: color + "20" }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <p className="text-[#45556c]" style={{ fontSize: 22, fontWeight: 700 }}>
                {value}
              </p>
              <p className="text-[#62748e]" style={{ fontSize: 12 }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Filter + List */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#fefefe] rounded-[32px] p-7 border border-black/8 ml-[0px] mr-[20px] my-[0px]"
      >
        {/* Filter tabs */}
        <div className="flex gap-2 mb-5">
          {(["all", "attended", "late", "no-show"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full transition capitalize ${
                filter === f
                  ? "bg-[#2DBDB6] text-white"
                  : "bg-[#f1f1f1] text-[#62748e] hover:bg-[#e5e5e5]"
              }`}
              style={{ fontSize: 13, fontWeight: 500 }}
            >
              {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* History items */}
        <div className="space-y-4">
          {filteredHistory.map((item) => {
            const status = STATUS_CONFIG[item.status];
            const isEditing = editingId === item.id;

            return (
              <motion.div
                key={item.id}
                layout
                className="bg-[#f1f1f1] rounded-2xl overflow-hidden"
              >
                <div className="flex gap-4 p-4">
                  {/* Image */}
                  <div
                    className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0"
                    style={{
                      backgroundImage: `url(${item.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[#45556c]" style={{ fontSize: 15, fontWeight: 700 }}>
                          {item.name}
                        </p>
                        <p className="text-[#90a1b9]" style={{ fontSize: 12 }}>
                          {item.coach} · {item.date} · {item.time}
                        </p>
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-full flex-shrink-0"
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: status.color,
                          backgroundColor: status.bg,
                        }}
                      >
                        {status.label}
                      </span>
                    </div>

                    {/* Bcoins */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <BcoinIcon size={14} color={item.bcoins > 0 ? "#2DBDB6" : "#d8d8d8"} />
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: item.bcoins > 0 ? "#2DBDB6" : "#90a1b9",
                        }}
                      >
                        {item.bcoins > 0 ? `+${item.bcoins} Bcoins` : "No Bcoins"}
                      </span>
                    </div>

                    {/* Rating */}
                    {item.status !== "no-show" && (
                      <div className="flex items-center gap-2 mt-2">
                        <StarRating value={item.rating} />
                        {!isEditing && (
                          <button
                            onClick={() => startEdit(item)}
                            className="text-[#2DBDB6]"
                            style={{ fontSize: 12 }}
                          >
                            {item.rating ? "Edit review" : "Add review"}
                          </button>
                        )}
                      </div>
                    )}
                    {item.review && !isEditing && (
                      <p className="text-[#62748e] mt-1 italic" style={{ fontSize: 12 }}>
                        "{item.review}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Edit form */}
                {isEditing && (
                  <div className="px-4 pb-4 pt-0">
                    <div className="bg-white rounded-xl p-3">
                      <p className="text-[#62748e] mb-2" style={{ fontSize: 13, fontWeight: 600 }}>
                        Your Rating
                      </p>
                      <StarRating value={editRating} onChange={setEditRating} />
                      <textarea
                        value={editReview}
                        onChange={(e) => setEditReview(e.target.value)}
                        placeholder="Share your thoughts..."
                        className="w-full mt-3 bg-[#f1f1f1] rounded-xl px-3 py-2 text-[#45556c] outline-none resize-none"
                        style={{ fontSize: 13 }}
                        rows={2}
                      />
                      <div className="flex gap-2 mt-2 justify-end">
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 bg-[#f1f1f1] text-[#62748e] rounded-lg"
                          style={{ fontSize: 13 }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => saveEdit(item.id)}
                          className="px-3 py-1.5 bg-[#2DBDB6] text-white rounded-lg"
                          style={{ fontSize: 13, fontWeight: 600 }}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}