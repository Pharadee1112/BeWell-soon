import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile } from "../App";
import {
  ChevronRight,
  ChevronLeft,
  User,
  Dumbbell,
  Heart,
  Check,
} from "lucide-react";

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const ACTIVITIES = [
  "Yoga", "HIIT", "Boxing", "Weight Training", "Pilates",
  "Running", "Swimming", "Cycling", "Dance", "Meditation",
  "Stretching", "CrossFit",
];

const EXERCISE_FREQUENCIES = [
  { label: "Never", value: "never" },
  { label: "1 time/week", value: "1x" },
  { label: "2–3 times/week", value: "2-3x" },
  { label: "4–5 times/week", value: "4-5x" },
  { label: "Daily", value: "daily" },
];

function calculateBMI(weight: number, height: number): number {
  const h = height / 100;
  return Math.round((weight / (h * h)) * 10) / 10;
}

function calculateTDEE(
  weight: number,
  height: number,
  age: number,
  gender: string,
  frequency: string
): number {
  let bmr = 0;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  const activityMap: Record<string, number> = {
    never: 1.2,
    "1x": 1.375,
    "2-3x": 1.55,
    "4-5x": 1.725,
    daily: 1.9,
  };
  const multiplier = activityMap[frequency] ?? 1.2;
  return Math.round(bmr * multiplier);
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    gender: "female",
    age: 25,
    weight: 55,
    height: 165,
    exerciseFrequency: "2-3x",
    preferredActivities: [] as string[],
  });

  const totalSteps = 4;

  const update = (key: string, value: unknown) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggleActivity = (act: string) => {
    setForm((f) => ({
      ...f,
      preferredActivities: f.preferredActivities.includes(act)
        ? f.preferredActivities.filter((a) => a !== act)
        : [...f.preferredActivities, act],
    }));
  };

  const handleFinish = () => {
    const bmi = calculateBMI(form.weight, form.height);
    const tdee = calculateTDEE(
      form.weight,
      form.height,
      form.age,
      form.gender,
      form.exerciseFrequency
    );
    onComplete({ ...form, bmi, tdee });
  };

  const canProceed = () => {
    if (step === 0) return form.name.trim().length > 0;
    if (step === 1) return form.weight > 0 && form.height > 0 && form.age > 0;
    if (step === 2) return form.exerciseFrequency !== "";
    if (step === 3) return form.preferredActivities.length > 0;
    return true;
  };

  const steps = [
    { icon: User, title: "Let's get to know you", subtitle: "Tell us a little about yourself" },
    { icon: Heart, title: "Your body metrics", subtitle: "We'll calculate your BMI & TDEE" },
    { icon: Dumbbell, title: "Exercise habits", subtitle: "How often do you work out?" },
    { icon: Dumbbell, title: "Preferred activities", subtitle: "Select all that you enjoy" },
  ];

  const bmiPreview =
    form.weight > 0 && form.height > 0
      ? calculateBMI(form.weight, form.height)
      : null;

  const bmiCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-500" };
    if (bmi < 25) return { label: "Healthy Weight", color: "text-[#2DBDB6]" };
    if (bmi < 30) return { label: "Overweight", color: "text-orange-400" };
    return { label: "Obese", color: "text-red-500" };
  };

  return (
    <div className="min-h-screen bg-[#f4f4f4] flex items-center justify-center p-6">
      {/* Logo */}
      <div className="absolute top-6 left-8">
        <span className="text-[#45556c] tracking-tight" style={{ fontSize: 28, fontWeight: 600, fontFamily: "Inter, sans-serif" }}>
          be<span className="text-[#2DBDB6]">:</span>well
        </span>
      </div>

      <div className="w-full max-w-lg">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step
                  ? "w-8 bg-[#2DBDB6]"
                  : i < step
                  ? "w-2 bg-[#2DBDB6]/50"
                  : "w-2 bg-[#d8d8d8]"
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="bg-[#fefefe] rounded-[32px] p-8 shadow-sm border border-black/5"
          >
            {/* Step header */}
            <div className="mb-8">
              <p className="text-[#45556c] mb-1" style={{ fontSize: 24, fontWeight: 600 }}>
                {steps[step].title}
              </p>
              <p className="text-[#90a1b9]" style={{ fontSize: 14 }}>
                {steps[step].subtitle}
              </p>
            </div>

            {/* Step 0: Basic Info */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-[#62748e] mb-2" style={{ fontSize: 14 }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Vivi"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="w-full bg-[#f1f1f1] rounded-2xl px-4 py-3 text-[#45556c] outline-none focus:ring-2 focus:ring-[#2DBDB6]/30 transition"
                    style={{ fontSize: 15 }}
                  />
                </div>
                <div>
                  <label className="block text-[#62748e] mb-2" style={{ fontSize: 14 }}>
                    Gender
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {["female", "male"].map((g) => (
                      <button
                        key={g}
                        onClick={() => update("gender", g)}
                        className={`py-3 rounded-2xl border-2 transition capitalize ${
                          form.gender === g
                            ? "border-[#2DBDB6] bg-[#2DBDB6]/10 text-[#2DBDB6]"
                            : "border-[#e1e1e1] text-[#62748e] hover:border-[#2DBDB6]/30"
                        }`}
                        style={{ fontSize: 15, fontWeight: 500 }}
                      >
                        {g === "female" ? "♀ Female" : "♂ Male"}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[#62748e] mb-2" style={{ fontSize: 14 }}>
                    Age
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => update("age", Math.max(16, form.age - 1))}
                      className="w-10 h-10 rounded-full bg-[#f1f1f1] text-[#62748e] flex items-center justify-center hover:bg-[#2DBDB6]/10 transition"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center text-[#45556c]" style={{ fontSize: 28, fontWeight: 600 }}>
                      {form.age}
                    </span>
                    <button
                      onClick={() => update("age", Math.min(80, form.age + 1))}
                      className="w-10 h-10 rounded-full bg-[#f1f1f1] text-[#62748e] flex items-center justify-center hover:bg-[#2DBDB6]/10 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Body Metrics */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-[#62748e] mb-2" style={{ fontSize: 14 }}>
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min={30}
                    max={200}
                    value={form.weight}
                    onChange={(e) => update("weight", parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#f1f1f1] rounded-2xl px-4 py-3 text-[#45556c] outline-none focus:ring-2 focus:ring-[#2DBDB6]/30 transition"
                    style={{ fontSize: 15 }}
                  />
                </div>
                <div>
                  <label className="block text-[#62748e] mb-2" style={{ fontSize: 14 }}>
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    min={100}
                    max={250}
                    value={form.height}
                    onChange={(e) => update("height", parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#f1f1f1] rounded-2xl px-4 py-3 text-[#45556c] outline-none focus:ring-2 focus:ring-[#2DBDB6]/30 transition"
                    style={{ fontSize: 15 }}
                  />
                </div>
                {bmiPreview !== null && (
                  <div className="bg-[#f1f1f1] rounded-2xl p-4 flex justify-between items-center">
                    <div>
                      <p className="text-[#90a1b9]" style={{ fontSize: 12 }}>Estimated BMI</p>
                      <p className="text-[#45556c]" style={{ fontSize: 28, fontWeight: 600 }}>{bmiPreview}</p>
                      <p className={bmiCategory(bmiPreview).color} style={{ fontSize: 13 }}>
                        {bmiCategory(bmiPreview).label}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-[#2DBDB6]/10 flex items-center justify-center">
                      <Heart className="text-[#2DBDB6]" size={24} />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Exercise Frequency */}
            {step === 2 && (
              <div className="space-y-3">
                {EXERCISE_FREQUENCIES.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => update("exerciseFrequency", f.value)}
                    className={`w-full py-3.5 px-5 rounded-2xl border-2 text-left transition flex items-center justify-between ${
                      form.exerciseFrequency === f.value
                        ? "border-[#2DBDB6] bg-[#2DBDB6]/10"
                        : "border-[#e1e1e1] hover:border-[#2DBDB6]/30"
                    }`}
                  >
                    <span
                      className={
                        form.exerciseFrequency === f.value
                          ? "text-[#2DBDB6]"
                          : "text-[#62748e]"
                      }
                      style={{ fontSize: 15, fontWeight: 500 }}
                    >
                      {f.label}
                    </span>
                    {form.exerciseFrequency === f.value && (
                      <div className="w-5 h-5 rounded-full bg-[#2DBDB6] flex items-center justify-center">
                        <Check size={12} className="text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Step 3: Preferred Activities */}
            {step === 3 && (
              <div className="flex flex-wrap gap-2">
                {ACTIVITIES.map((act) => {
                  const selected = form.preferredActivities.includes(act);
                  return (
                    <button
                      key={act}
                      onClick={() => toggleActivity(act)}
                      className={`px-4 py-2 rounded-full border-2 transition ${
                        selected
                          ? "border-[#2DBDB6] bg-[#2DBDB6]/10 text-[#2DBDB6]"
                          : "border-[#e1e1e1] text-[#62748e] hover:border-[#2DBDB6]/30"
                      }`}
                      style={{ fontSize: 14, fontWeight: 500 }}
                    >
                      {act}
                    </button>
                  );
                })}
                {form.preferredActivities.length > 0 && (
                  <p className="w-full text-[#90a1b9] mt-2" style={{ fontSize: 12 }}>
                    {form.preferredActivities.length} selected
                  </p>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep((s) => s - 1)}
                disabled={step === 0}
                className="flex items-center gap-1 text-[#90a1b9] hover:text-[#62748e] disabled:opacity-0 transition"
                style={{ fontSize: 14 }}
              >
                <ChevronLeft size={16} />
                Back
              </button>

              {step < totalSteps - 1 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canProceed()}
                  className="flex items-center gap-2 bg-[#2DBDB6] text-white px-6 py-2.5 rounded-full disabled:opacity-40 hover:bg-[#28a8a1] transition"
                  style={{ fontSize: 14, fontWeight: 500 }}
                >
                  Continue
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  disabled={!canProceed()}
                  className="flex items-center gap-2 bg-[#2DBDB6] text-white px-6 py-2.5 rounded-full disabled:opacity-40 hover:bg-[#28a8a1] transition"
                  style={{ fontSize: 14, fontWeight: 500 }}
                >
                  Get Started
                  <Check size={16} />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
