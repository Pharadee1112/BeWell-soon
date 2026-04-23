import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Clock, Zap, Users, X, QrCode,
  Play, RotateCcw, Wind, ChevronDown, ChevronUp, RefreshCw,
  AlertCircle, Activity, Heart, ArrowUpDown, MoveVertical,
} from "lucide-react";
import { BookingModal } from "./BookingModal";

// ─── Types ───────────────────────────────────────────────────────────────────
type Tab = "classes" | "workout" | "physio" | "breathing" | "myqr";

interface Exercise {
  id: string;
  name: string;
  duration: string;
  description: string;
  videoId: string;
  emoji: string;
}

interface WorkoutPlan {
  warmUp: Exercise[];
  main: Exercise[];
  coolDown: Exercise[];
  totalDuration: string;
  exerciseType: string;
  difficulty: string;
}

// ─── Class Images ─────────────────────────────────────────────────────────────
const YOGA_IMG = "https://images.unsplash.com/photo-1651077920873-ac1be1b82290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbW9ybmluZyUyMHN0dWRpbyUyMGNsYXNzfGVufDF8fHx8MTc3Njg0NTUxN3ww&ixlib=rb-4.1.0&q=80&w=1080";
const HIIT_IMG = "https://images.unsplash.com/photo-1662386392754-c0fe8e9dc7af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxISUlUJTIwd29ya291dCUyMGd5bSUyMHRyYWluaW5nfGVufDF8fHx8MTc3Njg0NTUxOHww&ixlib=rb-4.1.0&q=80&w=1080";
const BOXING_IMG = "https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBmaXRuZXNzJTIwdHJhaW5pbmclMjBjbGFzc3xlbnwxfHx8fDE3NzY4NDU1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080";
const PILATES_IMG = "https://images.unsplash.com/photo-1767611094402-2b28863b834f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwc3RyZXRjaGluZyUyMHN0dWRpb3xlbnwxfHx8fDE3NzY4NDU1MTl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const MEDITATION_IMG = "https://images.unsplash.com/photo-1768430826748-e5c1c9faf643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwYnJlYXRod29yayUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Njg0NTUyM3ww&ixlib=rb-4.1.0&q=80&w=1080";
const STRENGTH_IMG = "https://images.unsplash.com/photo-1623874400767-0fcdeedd0f5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWlnaHQlMjB0cmFpbmluZyUyMHN0cmVuZ3RoJTIwZ3ltfGVufDF8fHx8MTc3Njg0NTUyM3ww&ixlib=rb-4.1.0&q=80&w=1080";

const ALL_CLASSES = [
  { id: 1, name: "Morning Yoga", coach: "Coach Areen", time: "07:00", day: "Thu, Apr 24", duration: "60 mins", capacity: 12, intensity: "Low", intensityColor: "#2DBDB6", description: "A gentle flow for flexibility and mindfulness to start your day right.", image: YOGA_IMG },
  { id: 2, name: "HIIT Blast", coach: "Coach Mark", time: "09:00", day: "Thu, Apr 24", duration: "45 mins", capacity: 15, intensity: "High", intensityColor: "#ef4444", description: "High-intensity intervals for maximum calorie burn and cardiovascular strength.", image: HIIT_IMG },
  { id: 3, name: "Boxing Fundamentals", coach: "Coach Dana", time: "11:00", day: "Thu, Apr 24", duration: "60 mins", capacity: 10, intensity: "Medium", intensityColor: "#f97316", description: "Learn boxing basics including footwork, jabs, and defensive techniques.", image: BOXING_IMG },
  { id: 4, name: "Core Pilates", coach: "Coach Sita", time: "14:00", day: "Fri, Apr 25", duration: "50 mins", capacity: 8, intensity: "Low", intensityColor: "#2DBDB6", description: "Strengthen your core with controlled pilates movements.", image: PILATES_IMG },
  { id: 5, name: "Evening Meditation", coach: "Coach Nana", time: "18:00", day: "Fri, Apr 25", duration: "30 mins", capacity: 20, intensity: "Low", intensityColor: "#2DBDB6", description: "Wind down with guided meditation and breathing exercises.", image: MEDITATION_IMG },
  { id: 6, name: "Strength Training", coach: "Coach Ben", time: "07:00", day: "Sat, Apr 26", duration: "60 mins", capacity: 10, intensity: "High", intensityColor: "#ef4444", description: "Build muscle and improve functional strength with compound lifts.", image: STRENGTH_IMG },
];

// ─── Assessment Options ───────────────────────────────────────────────────────
const EXERCISE_TYPES = [
  { id: "Cardio", label: "Cardio", emoji: "🏃" },
  { id: "Strength", label: "Strength", emoji: "💪" },
  { id: "HIIT", label: "HIIT", emoji: "⚡" },
  { id: "Yoga", label: "Yoga", emoji: "🧘" },
  { id: "Pilates", label: "Pilates", emoji: "🌿" },
  { id: "Stretching", label: "Stretching", emoji: "↑" },
];

const EQUIPMENT_OPTIONS = [
  { id: "No Equipment", label: "No Equipment", emoji: "🚫" },
  { id: "Dumbbells", label: "Dumbbells", emoji: "🏋️" },
  { id: "Resistance Bands", label: "Resistance Bands", emoji: "🔗" },
  { id: "Barbell", label: "Barbell", emoji: "🏗️" },
  { id: "Kettlebell", label: "Kettlebell", emoji: "🔔" },
  { id: "Cardio Machine", label: "Cardio Machine", emoji: "🚴" },
];

const TARGET_AREAS = [
  { id: "Full Body", label: "Full Body", emoji: "🌐" },
  { id: "Upper Body", label: "Upper Body", emoji: "💪" },
  { id: "Lower Body", label: "Lower Body", emoji: "🦵" },
  { id: "Core", label: "Core", emoji: "🎯" },
  { id: "Back", label: "Back", emoji: "🦴" },
  { id: "Glutes", label: "Glutes", emoji: "🍑" },
];

const DIFFICULTY_OPTIONS = [
  { id: "Beginner", label: "Beginner", emoji: "🌱", description: "Easy pace, great for starting out" },
  { id: "Intermediate", label: "Intermediate", emoji: "🔥", description: "Moderate effort, some experience" },
  { id: "Advanced", label: "Advanced", emoji: "⚡", description: "High intensity, push your limits" },
];

const DURATION_OPTIONS = [
  { id: "15", label: "15 min" },
  { id: "25", label: "25 min" },
  { id: "45", label: "45 min" },
  { id: "60", label: "60 min" },
];

// ─── Workout Database ─────────────────────────────────────────────────────────

const WARM_UP_EXERCISES: Exercise[] = [
  {
    id: "wu1",
    name: "Jumping Jacks",
    duration: "60 sec",
    description: "Full body activation to elevate heart rate and loosen joints.",
    videoId: "dSv1SnEBgkA",
    emoji: "⭐",
  },
  {
    id: "wu2",
    name: "High Knees",
    duration: "45 sec",
    description: "Dynamic movement to warm up legs, core, and cardiovascular system.",
    videoId: "ZZZoCNMU48U",
    emoji: "🏃",
  },
  {
    id: "wu3",
    name: "Arm Circles & Shoulder Rolls",
    duration: "45 sec",
    description: "Mobilize shoulder joints and loosen the upper back before exercise.",
    videoId: "HDskkMbFn40",
    emoji: "🔄",
  },
  {
    id: "wu4",
    name: "Hip Circles",
    duration: "30 sec each side",
    description: "Open up hip flexors and improve hip joint mobility.",
    videoId: "HDskkMbFn40",
    emoji: "🌀",
  },
];

const COOL_DOWN_EXERCISES: Exercise[] = [
  {
    id: "cd1",
    name: "Standing Quad Stretch",
    duration: "30 sec each leg",
    description: "Lengthen the front of your thighs to reduce post-workout soreness.",
    videoId: "g_tea8ZNk5A",
    emoji: "🧘",
  },
  {
    id: "cd2",
    name: "Seated Hamstring Stretch",
    duration: "45 sec",
    description: "Relieve tension in the back of your legs and lower back.",
    videoId: "g_tea8ZNk5A",
    emoji: "🌿",
  },
  {
    id: "cd3",
    name: "Child's Pose",
    duration: "60 sec",
    description: "Gentle spinal decompression and full hip relaxation.",
    videoId: "v7AYKMP6rOE",
    emoji: "☮️",
  },
  {
    id: "cd4",
    name: "Deep Breathing & Body Scan",
    duration: "90 sec",
    description: "Slow diaphragmatic breathing to return heart rate to baseline.",
    videoId: "g_tea8ZNk5A",
    emoji: "💨",
  },
];

const MAIN_EXERCISES: Record<string, Record<string, Exercise[]>> = {
  Cardio: {
    Beginner: [
      { id: "c-b1", name: "March in Place", duration: "3 × 2 min", description: "Low-impact stepping to build cardiovascular endurance.", videoId: "ml6cT4AZdqI", emoji: "🚶" },
      { id: "c-b2", name: "Step Touches", duration: "3 × 90 sec", description: "Simple lateral movement with light arm swings.", videoId: "ml6cT4AZdqI", emoji: "👣" },
      { id: "c-b3", name: "Low-Impact Jumping Jacks", duration: "2 × 2 min", description: "Step out instead of jumping — great for beginners.", videoId: "dSv1SnEBgkA", emoji: "⭐" },
    ],
    Intermediate: [
      { id: "c-i1", name: "Simulated Jump Rope", duration: "4 × 2 min", description: "Simulate the rope motion for a great cardio burn.", videoId: "ml6cT4AZdqI", emoji: "🪢" },
      { id: "c-i2", name: "Butt Kicks", duration: "3 × 90 sec", description: "Dynamic hamstring activation combined with cardio.", videoId: "ml6cT4AZdqI", emoji: "🦵" },
      { id: "c-i3", name: "Lateral Shuffles", duration: "3 × 90 sec", description: "Agility and coordination drill.", videoId: "ml6cT4AZdqI", emoji: "↔️" },
      { id: "c-i4", name: "Speed Skaters", duration: "3 × 45 sec", description: "Lateral plyometric movement for cardio and leg strength.", videoId: "ml6cT4AZdqI", emoji: "⛸️" },
    ],
    Advanced: [
      { id: "c-a1", name: "Sprint Intervals", duration: "6 × 30 sec on / 30 sec off", description: "Maximum effort sprints to push cardiovascular limits.", videoId: "ml6cT4AZdqI", emoji: "💨" },
      { id: "c-a2", name: "Box Jumps", duration: "4 × 10 reps", description: "Explosive lower body power combined with serious cardio.", videoId: "TU8QYVW0gDU", emoji: "📦" },
      { id: "c-a3", name: "Burpees", duration: "4 × 15 reps", description: "Full-body explosive movement for maximum calorie burn.", videoId: "TU8QYVW0gDU", emoji: "💥" },
      { id: "c-a4", name: "Tuck Jumps", duration: "4 × 10 reps", description: "Plyometric movement for power and endurance.", videoId: "TU8QYVW0gDU", emoji: "⬆️" },
    ],
  },
  Strength: {
    Beginner: [
      { id: "s-b1", name: "Bodyweight Squats", duration: "3 × 15 reps", description: "Build leg and glute strength with proper form.", videoId: "aclHkVaku9U", emoji: "🦵" },
      { id: "s-b2", name: "Wall Push-ups", duration: "3 × 12 reps", description: "Entry-level pushing strength for chest and triceps.", videoId: "IODxDxX7oi4", emoji: "💪" },
      { id: "s-b3", name: "Glute Bridges", duration: "3 × 15 reps", description: "Activate glutes and strengthen the posterior chain.", videoId: "wPM8icPu6H8", emoji: "🍑" },
      { id: "s-b4", name: "Modified Plank (on knees)", duration: "3 × 20 sec", description: "Core stability foundation for beginners.", videoId: "Oy2DTjyTG7I", emoji: "🔲" },
    ],
    Intermediate: [
      { id: "s-i1", name: "Full Push-ups", duration: "3 × 12 reps", description: "Classic chest, shoulder, and tricep builder.", videoId: "IODxDxX7oi4", emoji: "💪" },
      { id: "s-i2", name: "Dumbbell Goblet Squat", duration: "4 × 10 reps", description: "Front-loaded squat for quads, glutes, and core.", videoId: "aclHkVaku9U", emoji: "🏋️" },
      { id: "s-i3", name: "Dumbbell Bent-Over Rows", duration: "3 × 10 reps each", description: "Strengthen upper back and biceps.", videoId: "roCP_6YNHPA", emoji: "🔄" },
      { id: "s-i4", name: "Plank Hold", duration: "3 × 45 sec", description: "Full core engagement for stability and strength.", videoId: "Oy2DTjyTG7I", emoji: "🔲" },
    ],
    Advanced: [
      { id: "s-a1", name: "Barbell Back Squat", duration: "5 × 5 reps", description: "Heavy compound movement for full lower body strength.", videoId: "aclHkVaku9U", emoji: "🏋️" },
      { id: "s-a2", name: "Conventional Deadlift", duration: "4 × 6 reps", description: "Maximum posterior chain loading and full body power.", videoId: "op9kVnSso6Q", emoji: "⬆️" },
      { id: "s-a3", name: "Weighted Pull-ups", duration: "4 × 6 reps", description: "Elite upper body pulling strength.", videoId: "roCP_6YNHPA", emoji: "🔝" },
      { id: "s-a4", name: "Kettlebell Swings", duration: "4 × 15 reps", description: "Explosive hip hinge for power and conditioning.", videoId: "sSESeQAir2M", emoji: "🔔" },
    ],
  },
  HIIT: {
    Beginner: [
      { id: "h-b1", name: "Modified Burpees (no jump)", duration: "3 × 8 reps", description: "Full-body movement at a controlled, beginner-friendly pace.", videoId: "TU8QYVW0gDU", emoji: "💥" },
      { id: "h-b2", name: "Step Jacks", duration: "3 × 45 sec", description: "Low-impact version of jumping jacks for cardio without strain.", videoId: "dSv1SnEBgkA", emoji: "⭐" },
      { id: "h-b3", name: "Slow Mountain Climbers", duration: "3 × 45 sec", description: "Core and cardio at a controlled, steady pace.", videoId: "nmwgirgXLYM", emoji: "🏔️" },
    ],
    Intermediate: [
      { id: "h-i1", name: "Burpees", duration: "4 × 10 reps", description: "Classic HIIT full-body movement with jump.", videoId: "TU8QYVW0gDU", emoji: "💥" },
      { id: "h-i2", name: "Jump Squats", duration: "4 × 12 reps", description: "Explosive lower body with plyometric component.", videoId: "aclHkVaku9U", emoji: "⬆️" },
      { id: "h-i3", name: "Fast Mountain Climbers", duration: "4 × 40 sec", description: "High-speed core and cardio drill.", videoId: "nmwgirgXLYM", emoji: "🏔️" },
      { id: "h-i4", name: "High Knees Sprint", duration: "4 × 30 sec", description: "Max effort in-place running for heart rate elevation.", videoId: "ZZZoCNMU48U", emoji: "🏃" },
    ],
    Advanced: [
      { id: "h-a1", name: "Plyometric Burpees", duration: "5 × 12 reps", description: "Explosive burpee with full jump and tuck for elite conditioning.", videoId: "TU8QYVW0gDU", emoji: "💥" },
      { id: "h-a2", name: "Box Jumps", duration: "4 × 10 reps", description: "Maximum lower body explosiveness.", videoId: "TU8QYVW0gDU", emoji: "📦" },
      { id: "h-a3", name: "Sprinter Lunges", duration: "4 × 10 each", description: "Dynamic lunge with explosive knee drive.", videoId: "nmwgirgXLYM", emoji: "🏃" },
      { id: "h-a4", name: "Devil Press", duration: "4 × 8 reps", description: "Dumbbell burpee-to-press combination — maximum intensity.", videoId: "TU8QYVW0gDU", emoji: "😈" },
    ],
  },
  Yoga: {
    Beginner: [
      { id: "y-b1", name: "Sun Salutation A", duration: "3 × flow", description: "Classic sequence to warm up the entire body synchronized with breath.", videoId: "v7AYKMP6rOE", emoji: "☀️" },
      { id: "y-b2", name: "Cat-Cow Stretch", duration: "2 min", description: "Spinal mobility and breath synchronization.", videoId: "v7AYKMP6rOE", emoji: "🐈" },
      { id: "y-b3", name: "Warrior I Pose", duration: "1 min each side", description: "Build leg strength and open hip flexors.", videoId: "v7AYKMP6rOE", emoji: "⚔️" },
      { id: "y-b4", name: "Seated Forward Fold", duration: "2 min", description: "Deep hamstring and lower back lengthening.", videoId: "v7AYKMP6rOE", emoji: "🌿" },
    ],
    Intermediate: [
      { id: "y-i1", name: "Sun Salutation B", duration: "5 × flow", description: "More dynamic version including Warrior I transitions.", videoId: "v7AYKMP6rOE", emoji: "☀️" },
      { id: "y-i2", name: "Warrior II & Triangle Pose", duration: "90 sec each side", description: "Open hips and build lateral strength.", videoId: "v7AYKMP6rOE", emoji: "⚔️" },
      { id: "y-i3", name: "Pigeon Pose", duration: "2 min each side", description: "Deep hip flexor and piriformis opener.", videoId: "v7AYKMP6rOE", emoji: "🕊️" },
      { id: "y-i4", name: "Boat Pose", duration: "3 × 30 sec", description: "Core challenge with hip flexor engagement.", videoId: "v7AYKMP6rOE", emoji: "⛵" },
    ],
    Advanced: [
      { id: "y-a1", name: "Chaturanga Flow", duration: "5 × flow", description: "Arm-balancing sequence requiring upper body strength and control.", videoId: "v7AYKMP6rOE", emoji: "💪" },
      { id: "y-a2", name: "Crow Pose (Bakasana)", duration: "3 × 30 sec", description: "Arm balance that builds core and wrist strength.", videoId: "v7AYKMP6rOE", emoji: "🦅" },
      { id: "y-a3", name: "Wheel Pose (Urdhva Dhanurasana)", duration: "3 × 20 sec", description: "Full backbend requiring shoulder and hip flexibility.", videoId: "v7AYKMP6rOE", emoji: "🔄" },
    ],
  },
  Pilates: {
    Beginner: [
      { id: "p-b1", name: "The Hundred", duration: "100 pumps", description: "Classic Pilates core warm-up focused on breath control and stability.", videoId: "qYRrfbH-bYI", emoji: "💯" },
      { id: "p-b2", name: "Single Leg Stretch", duration: "3 × 10 each", description: "Core engagement with alternating leg pulls.", videoId: "qYRrfbH-bYI", emoji: "🦵" },
      { id: "p-b3", name: "Pelvic Bridge", duration: "3 × 12 reps", description: "Glute activation and spinal articulation.", videoId: "qYRrfbH-bYI", emoji: "🌉" },
    ],
    Intermediate: [
      { id: "p-i1", name: "Double Leg Stretch", duration: "3 × 10 reps", description: "Full body extension and contraction for deep core work.", videoId: "qYRrfbH-bYI", emoji: "🔄" },
      { id: "p-i2", name: "Teaser Prep", duration: "3 × 8 reps", description: "Progressive V-balance preparation for core strength.", videoId: "qYRrfbH-bYI", emoji: "📐" },
      { id: "p-i3", name: "Side Plank", duration: "3 × 30 sec each", description: "Oblique strength and lateral stability.", videoId: "Oy2DTjyTG7I", emoji: "🔲" },
      { id: "p-i4", name: "Swan Dive", duration: "3 × 8 reps", description: "Back extension for spinal mobility and glute strength.", videoId: "qYRrfbH-bYI", emoji: "🦢" },
    ],
    Advanced: [
      { id: "p-a1", name: "Full Teaser", duration: "4 × 6 reps", description: "Complete V-balance requiring peak core strength.", videoId: "qYRrfbH-bYI", emoji: "📐" },
      { id: "p-a2", name: "Boomerang", duration: "3 × 5 reps", description: "Rolling sequence combining Roll Up and Teaser.", videoId: "qYRrfbH-bYI", emoji: "🪃" },
      { id: "p-a3", name: "Control Balance", duration: "3 × 5 reps", description: "Advanced inversion requiring full body control.", videoId: "qYRrfbH-bYI", emoji: "⚖️" },
    ],
  },
  Stretching: {
    Beginner: [
      { id: "st-b1", name: "World's Greatest Stretch", duration: "3 × 30 sec each", description: "Multi-joint mobility for thoracic spine, hips, and hamstrings.", videoId: "TUn_FWJSgGM", emoji: "🌍" },
      { id: "st-b2", name: "Butterfly Stretch", duration: "2 min", description: "Inner thigh and groin flexibility.", videoId: "TUn_FWJSgGM", emoji: "🦋" },
      { id: "st-b3", name: "Doorway Chest Opener", duration: "2 × 30 sec", description: "Relieve desk-posture tension in chest and shoulders.", videoId: "TUn_FWJSgGM", emoji: "🚪" },
    ],
    Intermediate: [
      { id: "st-i1", name: "Pigeon Pose", duration: "2 min each side", description: "Deep hip and glute opening for full range of motion.", videoId: "v7AYKMP6rOE", emoji: "🕊️" },
      { id: "st-i2", name: "Seated Spinal Twist", duration: "90 sec each", description: "Thoracic rotation and spinal decompression.", videoId: "TUn_FWJSgGM", emoji: "🔄" },
      { id: "st-i3", name: "Standing Forward Fold", duration: "2 min", description: "Full posterior chain lengthening.", videoId: "TUn_FWJSgGM", emoji: "🌿" },
      { id: "st-i4", name: "Couch Stretch", duration: "2 min each", description: "Deep hip flexor and quad opening.", videoId: "TUn_FWJSgGM", emoji: "🛋️" },
    ],
    Advanced: [
      { id: "st-a1", name: "Full Splits (Front)", duration: "2 × 2 min each", description: "Maximum hip flexor and hamstring flexibility.", videoId: "TUn_FWJSgGM", emoji: "✂️" },
      { id: "st-a2", name: "Pancake Stretch", duration: "2 × 2 min", description: "Advanced hip and adductor opening.", videoId: "TUn_FWJSgGM", emoji: "🥞" },
      { id: "st-a3", name: "Scorpion Stretch", duration: "3 × 30 sec each", description: "Deep thoracic rotation and shoulder mobility.", videoId: "TUn_FWJSgGM", emoji: "🦂" },
    ],
  },
};

// ─── Breathing ────────────────────────────────────────────────────────────────
type BreathPhase = "in" | "hold" | "out" | "rest";
const BREATH_CYCLE: { phase: BreathPhase; duration: number; label: string; instruction: string }[] = [
  { phase: "in", duration: 4, label: "Inhale", instruction: "Breathe in slowly through your nose" },
  { phase: "hold", duration: 4, label: "Hold", instruction: "Hold your breath gently" },
  { phase: "out", duration: 6, label: "Exhale", instruction: "Breathe out slowly through your mouth" },
  { phase: "rest", duration: 2, label: "Rest", instruction: "Rest before next cycle" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function ExerciseCard({ exercise, index, sectionColor }: { exercise: Exercise; index: number; sectionColor: string }) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="bg-white border border-black/6 rounded-2xl overflow-hidden">
      <div className="flex items-start gap-3 p-4">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ backgroundColor: sectionColor + "20" }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: sectionColor }}>{index + 1}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: "#45556c" }}>
                {exercise.emoji} {exercise.name}
              </p>
              <p style={{ fontSize: 12, color: "#90a1b9" }} className="mt-0.5">{exercise.duration}</p>
              <p style={{ fontSize: 12, color: "#62748e", lineHeight: 1.5 }} className="mt-1">{exercise.description}</p>
            </div>
          </div>
          <button
            onClick={() => setVideoOpen(!videoOpen)}
            className="flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded-lg transition"
            style={{
              backgroundColor: videoOpen ? sectionColor + "15" : "#f1f1f1",
              color: videoOpen ? sectionColor : "#62748e",
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            {videoOpen ? <ChevronUp size={13} /> : <Play size={13} />}
            {videoOpen ? "Hide Video" : "Watch Demo"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <div className="rounded-xl overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${exercise.videoId}?rel=0&modestbranding=1`}
                  title={exercise.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  style={{ display: "block" }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WorkoutSection({
  title,
  subtitle,
  exercises,
  color,
  emoji,
  defaultOpen = false,
}: {
  title: string;
  subtitle: string;
  exercises: Exercise[];
  color: string;
  emoji: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-black/8 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 hover:bg-black/2 transition"
        style={{ backgroundColor: color + "08" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ backgroundColor: color + "20" }}
          >
            {emoji}
          </div>
          <div className="text-left">
            <p style={{ fontSize: 15, fontWeight: 700, color: "#45556c" }}>{title}</p>
            <p style={{ fontSize: 12, color: "#90a1b9" }}>{subtitle} · {exercises.length} exercises</p>
          </div>
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: color + "15" }}
        >
          {open ? (
            <ChevronUp size={15} style={{ color }} />
          ) : (
            <ChevronDown size={15} style={{ color }} />
          )}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-2 space-y-3">
              {exercises.map((ex, i) => (
                <ExerciseCard key={ex.id} exercise={ex} index={i} sectionColor={color} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Physio Data ─────────────────────────────────────────────────────────────
type PhysioExercise = { title: string; duration: string; intensity: string; icon: React.ElementType };
const PHYSIO_AREAS: Record<string, { label: string; exercises: PhysioExercise[] }> = {
  neck: {
    label: "Neck",
    exercises: [
      { title: "Neck Rolls", duration: "5 min", intensity: "Gentle", icon: RotateCcw },
      { title: "Chin Tuck Exercise", duration: "8 min", intensity: "Gentle", icon: ArrowUpDown },
    ],
  },
  leftShoulder: {
    label: "Left Shoulder",
    exercises: [
      { title: "Shoulder Pendulum", duration: "6 min", intensity: "Gentle", icon: MoveVertical },
      { title: "Cross-Body Stretch", duration: "8 min", intensity: "Moderate", icon: RefreshCw },
    ],
  },
  rightShoulder: {
    label: "Right Shoulder",
    exercises: [
      { title: "Shoulder Pendulum", duration: "6 min", intensity: "Gentle", icon: MoveVertical },
      { title: "Cross-Body Stretch", duration: "8 min", intensity: "Moderate", icon: RefreshCw },
    ],
  },
  upperBack: {
    label: "Upper Back",
    exercises: [
      { title: "Cat-Cow Stretch", duration: "5 min", intensity: "Gentle", icon: Activity },
      { title: "Thoracic Extension", duration: "10 min", intensity: "Moderate", icon: ArrowUpDown },
    ],
  },
  lowerBack: {
    label: "Lower Back",
    exercises: [
      { title: "Child's Pose", duration: "8 min", intensity: "Gentle", icon: Heart },
      { title: "McKenzie Press-Up", duration: "10 min", intensity: "Moderate", icon: Zap },
    ],
  },
  leftHip: {
    label: "Left Hip",
    exercises: [
      { title: "Hip Flexor Stretch", duration: "8 min", intensity: "Gentle", icon: MoveVertical },
      { title: "Pigeon Pose", duration: "10 min", intensity: "Moderate", icon: RotateCcw },
    ],
  },
  rightHip: {
    label: "Right Hip",
    exercises: [
      { title: "Hip Flexor Stretch", duration: "8 min", intensity: "Gentle", icon: MoveVertical },
      { title: "Pigeon Pose", duration: "10 min", intensity: "Moderate", icon: RotateCcw },
    ],
  },
  leftKnee: {
    label: "Left Knee",
    exercises: [
      { title: "Terminal Knee Extension", duration: "10 min", intensity: "Gentle", icon: Zap },
      { title: "Quad Sets", duration: "8 min", intensity: "Gentle", icon: Activity },
    ],
  },
  rightKnee: {
    label: "Right Knee",
    exercises: [
      { title: "Terminal Knee Extension", duration: "10 min", intensity: "Gentle", icon: Zap },
      { title: "Quad Sets", duration: "8 min", intensity: "Gentle", icon: Activity },
    ],
  },
};

const PAIN_POINTS = [
  { id: "neck", cx: 100, cy: 60, r: 14 },
  { id: "leftShoulder", cx: 60, cy: 90, r: 14 },
  { id: "rightShoulder", cx: 140, cy: 90, r: 14 },
  { id: "upperBack", cx: 100, cy: 120, r: 18 },
  { id: "lowerBack", cx: 100, cy: 165, r: 16 },
  { id: "leftHip", cx: 72, cy: 195, r: 14 },
  { id: "rightHip", cx: 128, cy: 195, r: 14 },
  { id: "leftKnee", cx: 72, cy: 260, r: 13 },
  { id: "rightKnee", cx: 128, cy: 260, r: 13 },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export function Activities() {
  const [tab, setTab] = useState<Tab>("classes");
  const [bookingClass, setBookingClass] = useState<typeof ALL_CLASSES[0] | null>(null);
  const [bookedClasses, setBookedClasses] = useState<Set<number>>(new Set([1, 2]));
  const [qrClass, setQrClass] = useState<typeof ALL_CLASSES[0] | null>(null);

  // Assessment state
  const [exerciseType, setExerciseType] = useState("");
  const [equipment, setEquipment] = useState<string[]>([]);
  const [targetAreas, setTargetAreas] = useState<string[]>([]);

  // Physio state
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState("");
  const [duration, setDuration] = useState("");
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);

  // Breathing state
  const [breathRunning, setBreathRunning] = useState(false);
  const [breathTimer, setBreathTimer] = useState<ReturnType<typeof setInterval> | null>(null);

  const myBookedClasses = ALL_CLASSES.filter((c) => bookedClasses.has(c.id));
  const canGenerate = exerciseType && difficulty && duration;

  const handleBookingConfirm = (classId: number) => {
    setBookedClasses((prev) => new Set(prev).add(classId));
    setTimeout(() => setBookingClass(null), 2000);
  };

  const toggleMulti = (val: string, arr: string[], setArr: (a: string[]) => void) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const generateWorkout = () => {
    if (!canGenerate) return;
    const mainExercises = MAIN_EXERCISES[exerciseType]?.[difficulty] || [];
    setWorkoutPlan({
      warmUp: WARM_UP_EXERCISES,
      main: mainExercises,
      coolDown: COOL_DOWN_EXERCISES,
      totalDuration: duration + " min",
      exerciseType,
      difficulty,
    });
  };

  const resetAssessment = () => {
    setWorkoutPlan(null);
    setExerciseType("");
    setEquipment([]);
    setTargetAreas([]);
    setDifficulty("");
    setDuration("");
  };

  const startBreathing = () => {
    setBreathRunning(true);
    const interval = setInterval(() => {}, 1000);
    setBreathTimer(interval);
  };

  const stopBreathing = () => {
    setBreathRunning(false);
    if (breathTimer) clearInterval(breathTimer);
    setBreathTimer(null);
  };

  const TABS = [
    { id: "classes" as Tab, label: "Classes", emoji: "📋" },
    { id: "workout" as Tab, label: "Workout", emoji: "🏃" },
    { id: "physio" as Tab, label: "Physio", emoji: "💆" },
    { id: "breathing" as Tab, label: "Breathing", emoji: "🌬️" },
    { id: "myqr" as Tab, label: "My QR", emoji: "📱" },
  ];

  const pillBase = "px-3 py-1.5 rounded-full border transition cursor-pointer select-none";

  return (
    <div className="w-full max-w-full mx-[0px] my-[20px] p-[0px]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#fefefe] rounded-[32px] p-6 border border-black/8 ml-[0px] mr-[20px] my-[0px]"
      >
        <h1 className="text-[#45556c] mb-1" style={{ fontSize: 26, fontWeight: 700 }}>
          Activities 
        </h1>
        <p className="text-[#90a1b9]" style={{ fontSize: 14 }}>
          Manage your classes, assessments &amp; wellness tools
        </p>

        {/* Tabs */}
        <div className="flex gap-2 mt-5 flex-wrap">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-full transition ${
                tab === t.id
                  ? "bg-[#f97316] text-white shadow-sm"
                  : "bg-[#f1f1f1] text-[#62748e] hover:bg-[#e5e5e5]"
              }`}
              style={{ fontSize: 13, fontWeight: 500 }}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── CLASSES TAB ──────────────────────────────────────────────────── */}
      {tab === "classes" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#fefefe] rounded-[32px] p-6 border border-black/8 ml-[0px] mr-[20px] my-[20px]"
        >
          <h2 className="text-[#45556c] mb-5" style={{ fontSize: 18, fontWeight: 700 }}>
            Upcoming Classes
          </h2>
          <div className="space-y-4">
            {ALL_CLASSES.map((cls) => (
              <div key={cls.id} className="flex gap-4 p-4 bg-[#f1f1f1] rounded-2xl items-center">
                <div
                  className="w-18 h-18 rounded-xl overflow-hidden flex-shrink-0"
                  style={{
                    width: 72,
                    height: 72,
                    backgroundImage: `url(${cls.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="px-2 py-0.5 rounded-full"
                      style={{ fontSize: 10, fontWeight: 600, color: cls.intensityColor, backgroundColor: cls.intensityColor + "20" }}
                    >
                      {cls.intensity}
                    </span>
                    <span className="text-[#90a1b9]" style={{ fontSize: 12 }}>{cls.day}</span>
                  </div>
                  <p className="text-[#45556c]" style={{ fontSize: 15, fontWeight: 700 }}>{cls.name}</p>
                  <p className="text-[#90a1b9]" style={{ fontSize: 12 }}>{cls.coach}</p>
                  <div className="flex gap-3 mt-1 flex-wrap">
                    <span className="flex items-center gap-1 text-[#62748e]"><Clock size={11} /><span style={{ fontSize: 12 }}>{cls.time}</span></span>
                    <span className="flex items-center gap-1 text-[#62748e]"><Zap size={11} /><span style={{ fontSize: 12 }}>{cls.duration}</span></span>
                    <span className="flex items-center gap-1 text-[#62748e]"><Users size={11} /><span style={{ fontSize: 12 }}>{cls.capacity} spots</span></span>
                  </div>
                </div>
                <button
                  onClick={() => setBookingClass(cls)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl transition ${
                    bookedClasses.has(cls.id)
                      ? "bg-[#2DBDB6]/20 text-[#2DBDB6]"
                      : "bg-[#d8d8d8] text-[#45556c] hover:bg-[#c8c8c8]"
                  }`}
                  style={{ fontSize: 13, fontWeight: 600 }}
                >
                  {bookedClasses.has(cls.id) ? "✓ Booked" : "Book Now"}
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── WORKOUT TAB ──────────────────────────────────────────────────── */}
      {tab === "workout" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[24px] p-6 border border-[#f1f5f9] shadow-sm ml-[0px] mr-[20px] my-[20px]"
        >
          {!workoutPlan ? (
            <>
              {/* Assessment Header */}
              <div className="mb-6">
                <h2 className="text-[#1e293b]" style={{ fontSize: 20, fontWeight: 700 }}>
                  Quick Pre-Workout Assessment
                </h2>
                <p className="text-[#90a1b9] mt-1" style={{ fontSize: 13 }}>
                  Customise your session in 60 seconds
                </p>
              </div>

              {/* Section 1: Type of Exercise */}
              <div className="mb-6">
                <p className="text-[#45556c] mb-3" style={{ fontSize: 14, fontWeight: 600 }}>
                  Type of Exercise <span className="text-[#90a1b9]" style={{ fontSize: 12, fontWeight: 400 }}>required</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {EXERCISE_TYPES.map((et) => (
                    <button
                      key={et.id}
                      onClick={() => setExerciseType(exerciseType === et.id ? "" : et.id)}
                      className={`px-4 py-2 rounded-full border transition ${
                        exerciseType === et.id
                          ? "bg-[#2DBDB6]/10 border-[#2DBDB6] text-[#2DBDB6]"
                          : "bg-white border-[#e8eef3] text-[#62748e] hover:border-[#2DBDB6]/40"
                      }`}
                      style={{ fontSize: 13, fontWeight: 500 }}
                    >
                      {et.emoji} {et.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 2: Available Equipment */}
              <div className="mb-6">
                <p className="text-[#45556c] mb-3" style={{ fontSize: 14, fontWeight: 600 }}>
                  Available Equipment{" "}
                  <span className="text-[#90a1b9]" style={{ fontSize: 12, fontWeight: 400 }}>
                    optional
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {EQUIPMENT_OPTIONS.map((eq) => (
                    <button
                      key={eq.id}
                      onClick={() => toggleMulti(eq.id, equipment, setEquipment)}
                      className={`px-4 py-2 rounded-full border transition ${
                        equipment.includes(eq.id)
                          ? "bg-[#2DBDB6]/10 border-[#2DBDB6] text-[#2DBDB6]"
                          : "bg-white border-[#e8eef3] text-[#62748e] hover:border-[#2DBDB6]/40"
                      }`}
                      style={{ fontSize: 13, fontWeight: 500 }}
                    >
                      {eq.emoji} {eq.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 3: Target Areas */}
              <div className="mb-6">
                <p className="text-[#45556c] mb-3" style={{ fontSize: 14, fontWeight: 600 }}>
                  Target Areas{" "}
                  <span className="text-[#90a1b9]" style={{ fontSize: 12, fontWeight: 400 }}>
                    optional
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {TARGET_AREAS.map((ta) => (
                    <button
                      key={ta.id}
                      onClick={() => toggleMulti(ta.id, targetAreas, setTargetAreas)}
                      className={`px-4 py-2 rounded-full border transition ${
                        targetAreas.includes(ta.id)
                          ? "bg-[#2DBDB6]/10 border-[#2DBDB6] text-[#2DBDB6]"
                          : "bg-white border-[#e8eef3] text-[#62748e] hover:border-[#2DBDB6]/40"
                      }`}
                      style={{ fontSize: 13, fontWeight: 500 }}
                    >
                      {ta.emoji} {ta.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 4: Difficulty Level */}
              <div className="mb-6">
                <p className="text-[#45556c] mb-3" style={{ fontSize: 14, fontWeight: 600 }}>
                  Difficulty Level <span className="text-[#90a1b9]" style={{ fontSize: 12, fontWeight: 400 }}>required</span>
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {DIFFICULTY_OPTIONS.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDifficulty(d.id)}
                      className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition ${
                        difficulty === d.id
                          ? "border-[#2DBDB6] bg-[#2DBDB6]/5"
                          : "border-[#e8eef3] bg-white hover:border-[#2DBDB6]/40"
                      }`}
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: difficulty === d.id ? "#2DBDB6" + "18" : "#f1f5f9" }}
                      >
                        <span style={{ fontSize: 17 }}>{d.emoji}</span>
                      </div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: difficulty === d.id ? "#2DBDB6" : "#45556c" }}>
                          {d.label}
                        </p>
                        <p style={{ fontSize: 11, color: "#90a1b9", lineHeight: 1.4 }} className="mt-0.5">
                          {d.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 5: Desired Duration */}
              <div className="mb-7">
                <p className="text-[#45556c] mb-3" style={{ fontSize: 14, fontWeight: 600 }}>
                  Desired Duration <span className="text-[#90a1b9]" style={{ fontSize: 12, fontWeight: 400 }}>required</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {DURATION_OPTIONS.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDuration(d.id)}
                      className={`px-5 py-2.5 rounded-full border transition ${
                        duration === d.id
                          ? "border-[#2DBDB6] bg-[#2DBDB6]/10 text-[#2DBDB6]"
                          : "border-[#e8eef3] bg-white text-[#62748e] hover:border-[#2DBDB6]/40"
                      }`}
                      style={{ fontSize: 13, fontWeight: 600 }}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={generateWorkout}
                disabled={!canGenerate}
                className={`w-full py-3.5 rounded-full transition ${
                  canGenerate
                    ? "bg-[#2DBDB6] text-white hover:bg-[#28a8a1] shadow-sm"
                    : "bg-[#f1f5f9] text-[#b0bec5] cursor-not-allowed"
                }`}
                style={{ fontSize: 15, fontWeight: 600 }}
              >
                Generate My Workout
              </button>

              {!canGenerate && (
                <p className="text-center text-[#b0bec5] mt-3" style={{ fontSize: 12 }}>
                  Please select Exercise Type, Difficulty, and Duration to continue
                </p>
              )}
            </>
          ) : (
            // ── Workout Plan Result ───────────────────────────────────────
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {/* Result Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{ fontSize: 12, fontWeight: 600, backgroundColor: "#2DBDB6" + "15", color: "#2DBDB6" }}
                    >
                      {workoutPlan.difficulty}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{ fontSize: 12, fontWeight: 600, backgroundColor: "#f1f5f9", color: "#62748e" }}
                    >
                      {workoutPlan.totalDuration}
                    </span>
                  </div>
                  <h2 className="text-[#1e293b]" style={{ fontSize: 20, fontWeight: 700 }}>
                    Your {workoutPlan.exerciseType} Workout
                  </h2>
                  <p className="text-[#90a1b9] mt-0.5" style={{ fontSize: 13 }}>
                    3 sections · {WARM_UP_EXERCISES.length + workoutPlan.main.length + COOL_DOWN_EXERCISES.length} total exercises
                  </p>
                </div>
                <button
                  onClick={resetAssessment}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#f1f5f9] rounded-full text-[#62748e] hover:bg-[#e8eef3] transition flex-shrink-0"
                  style={{ fontSize: 12, fontWeight: 500 }}
                >
                  <RefreshCw size={13} />
                  Reset
                </button>
              </div>

              {/* Sections */}
              <div className="space-y-3">
                {/* Warm-Up */}
                <WorkoutSection
                  title="Warm-Up"
                  subtitle="5 min"
                  exercises={workoutPlan.warmUp}
                  color="#2DBDB6"
                  emoji="🔥"
                  defaultOpen={true}
                />
                <WorkoutSection
                  title="Main Exercise"
                  subtitle={`${Math.max(parseInt(workoutPlan.totalDuration) - 10, 5)} min`}
                  exercises={workoutPlan.main}
                  color="#2DBDB6"
                  emoji="💪"
                  defaultOpen={true}
                />
                <WorkoutSection
                  title="Cool-Down"
                  subtitle="5 min"
                  exercises={workoutPlan.coolDown}
                  color="#2DBDB6"
                  emoji="🧘"
                  defaultOpen={false}
                />
              </div>

              {/* Start prompt */}
              <div className="mt-5 p-4 bg-[#2DBDB6]/8 rounded-2xl text-center">
                <p style={{ fontSize: 13, color: "#2DBDB6", fontWeight: 600 }}>
                  Ready? Expand each section and follow along!
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* ── PHYSIO TAB ───────────────────────────────────────────────────── */}
      {tab === "physio" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#00000000] mx-[0px] my-[20px] px-[20px] py-[0px]"
        >
          {/* Section header */}
          <div className="mb-5">
            <h2 className="font-[Inter]" style={{ fontSize: 20, fontWeight: 700, color: "#45556C" }}>Physio & Massage</h2>
            <p style={{ fontSize: 14, color: "#62748e" }} className="mt-1">
              Tap a pain point on the body map to see physiotherapy videos.
            </p>
          </div>

          <div className="flex gap-4">
            {/* ── Left: Body Map ── */}
            <div className="bg-[#f8fafc] rounded-[16px] p-4 flex flex-col items-center" style={{ width: "48%", minHeight: 420 }}>
              <p style={{ fontSize: 12, color: "#62748e" }} className="mb-3 self-start">Select a pain area</p>

              {/* SVG Body Map */}
              <div className="flex-1 flex items-center justify-center w-full">
                <svg
                  viewBox="0 0 200 320"
                  width="180"
                  height="288"
                  style={{ overflow: "visible", cursor: "pointer" }}
                >
                  {/* Body silhouette */}
                  {/* Head */}
                  <ellipse cx="100" cy="45" rx="22" ry="26" fill="#E2E8F0" />
                  {/* Torso */}
                  <rect x="68" y="70" width="64" height="120" rx="12" fill="#E2E8F0" />
                  {/* Left arm */}
                  <rect x="38" y="72" width="16" height="90" rx="8" fill="#E2E8F0" />
                  {/* Right arm */}
                  <rect x="146" y="72" width="16" height="90" rx="8" fill="#E2E8F0" />
                  {/* Left leg */}
                  <rect x="68" y="185" width="24" height="110" rx="10" fill="#E2E8F0" />
                  {/* Right leg */}
                  <rect x="108" y="185" width="24" height="110" rx="10" fill="#E2E8F0" />

                  {/* Pain point circles */}
                  {PAIN_POINTS.map((pt) => {
                    const isSelected = selectedArea === pt.id;
                    return (
                      <circle
                        key={pt.id}
                        cx={pt.cx}
                        cy={pt.cy}
                        r={pt.r}
                        fill={isSelected ? "#2DBDB6" : "rgba(148,163,184,0.25)"}
                        stroke={isSelected ? "#2DBDB6" : "#CBD5E1"}
                        strokeWidth="2"
                        style={{ cursor: "pointer", transition: "fill 0.2s, stroke 0.2s" }}
                        onClick={() => setSelectedArea(isSelected ? null : pt.id)}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Selected label */}
              <AnimatePresence>
                {selectedArea && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="mt-3 px-4 py-1.5 rounded-full"
                    style={{ backgroundColor: "#cbfbf1" }}
                  >
                    <span style={{ fontSize: 13, color: "#00786f", fontWeight: 500 }}>
                      {PHYSIO_AREAS[selectedArea]?.label} selected
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── Right: Recommendations ── */}
            <div className="flex flex-col gap-3" style={{ width: "52%" }}>
              <AnimatePresence mode="wait">
                {!selectedArea ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#f8fafc] rounded-[16px] flex flex-col items-center justify-center p-8 h-full"
                    style={{ minHeight: 160 }}
                  >
                    <AlertCircle size={32} className="text-[#90a1b9] mb-3" strokeWidth={1.5} />
                    <p style={{ fontSize: 14, color: "#62748e", textAlign: "center", lineHeight: 1.5 }}>
                      Select a body part to see recommended physiotherapy videos.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedArea}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col gap-3"
                  >
                    <p style={{ fontSize: 14, color: "#62748e" }}>
                      Recommended for{" "}
                      <span style={{ color: "#2DBDB6", fontWeight: 600 }}>
                        {PHYSIO_AREAS[selectedArea]?.label}
                      </span>
                    </p>

                    {PHYSIO_AREAS[selectedArea]?.exercises.map((ex, i) => {
                      const Icon = ex.icon;
                      return (
                        <div
                          key={i}
                          className="bg-white rounded-[16px] px-4 py-4 flex items-center gap-3 border border-[#f1f5f9]"
                          style={{ boxShadow: "0px 1px 3px rgba(0,0,0,0.08), 0px 1px 2px rgba(0,0,0,0.06)" }}
                        >
                          {/* Icon */}
                          <div
                            className="w-12 h-12 rounded-[14px] flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: "#f0fdfa" }}
                          >
                            <Icon size={20} className="text-[#2DBDB6]" strokeWidth={1.8} />
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <p style={{ fontSize: 14, fontWeight: 600, color: "#1e293b" }}>{ex.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span style={{ fontSize: 12, color: "#62748e" }}>{ex.duration}</span>
                              <span
                                className="px-2 py-0.5 rounded-full"
                                style={{ fontSize: 11, color: "#62748e", backgroundColor: "#f1f5f9" }}
                              >
                                {ex.intensity}
                              </span>
                            </div>
                          </div>

                          {/* Play button */}
                          <button
                            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 hover:opacity-80 transition"
                            style={{ backgroundColor: "#cbfbf1" }}
                          >
                            <Play size={14} className="text-[#009689]" fill="#009689" />
                          </button>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── BREATHING TAB ────────────────────────────────────────────────── */}
      {tab === "breathing" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#fefefe] rounded-[32px] p-6 border border-black/8 ml-[0px] mr-[20px] my-[20px]"
        >
          <h2 className="text-[#45556c] mb-2" style={{ fontSize: 18, fontWeight: 700 }}>
            Breathing Exercise 
          </h2>
          <p className="text-[#90a1b9] mb-8" style={{ fontSize: 14 }}>
            4-4-6-2 box breathing technique for calm and focus
          </p>

          <div className="flex flex-col items-center">
            <div className="relative mb-8">
              <motion.div
                animate={
                  breathRunning
                    ? { scale: [1, 1.4, 1.4, 1], opacity: [0.6, 1, 1, 0.6] }
                    : { scale: 1, opacity: 0.6 }
                }
                transition={breathRunning ? { duration: 16, repeat: Infinity, ease: "easeInOut" } : {}}
                className="w-48 h-48 rounded-full bg-[#2DBDB6]/20 flex items-center justify-center"
              >
                <motion.div
                  animate={breathRunning ? { scale: [1, 1.3, 1.3, 1] } : { scale: 1 }}
                  transition={breathRunning ? { duration: 16, repeat: Infinity, ease: "easeInOut" } : {}}
                  className="w-32 h-32 rounded-full bg-[#2DBDB6]/40 flex items-center justify-center"
                >
                  <div className="w-20 h-20 rounded-full bg-[#2DBDB6] flex flex-col items-center justify-center">
                    <Wind size={22} className="text-white mb-1" />
                    <span className="text-white" style={{ fontSize: 11 }}>
                      {breathRunning ? "Breathe" : "Ready"}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="flex gap-4 mb-8">
              {BREATH_CYCLE.map((phase) => (
                <div key={phase.phase} className="text-center">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-1"
                    style={{ backgroundColor: breathRunning ? "#2DBDB6" + "30" : "#f1f1f1" }}
                  >
                    <span className="text-[#45556c]" style={{ fontSize: 14, fontWeight: 700 }}>{phase.duration}s</span>
                  </div>
                  <p className="text-[#62748e]" style={{ fontSize: 11 }}>{phase.label}</p>
                </div>
              ))}
            </div>

            <p className="text-[#90a1b9] text-center mb-6" style={{ fontSize: 13 }}>
              {breathRunning ? BREATH_CYCLE[0].instruction : "Press start to begin the breathing exercise"}
            </p>

            <div className="flex gap-3">
              {!breathRunning ? (
                <button
                  onClick={startBreathing}
                  className="flex items-center gap-2 bg-[#2DBDB6] text-white px-8 py-3 rounded-full hover:bg-[#28a8a1] transition"
                  style={{ fontSize: 14, fontWeight: 600 }}
                >
                  <Play size={16} /> Start
                </button>
              ) : (
                <button
                  onClick={stopBreathing}
                  className="flex items-center gap-2 bg-[#f1f1f1] text-[#62748e] px-8 py-3 rounded-full hover:bg-[#e1e1e1] transition"
                  style={{ fontSize: 14, fontWeight: 600 }}
                >
                  <RotateCcw size={16} /> Stop
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── MY QR TAB ────────────────────────────────────────────────────── */}
      {tab === "myqr" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#fefefe] rounded-[32px] p-6 border border-black/8 ml-[0px] mr-[20px] my-[20px]"
        >
          <h2 className="text-[#45556c] mb-2" style={{ fontSize: 18, fontWeight: 700 }}>
            My QR Check-in 📱
          </h2>
          <p className="text-[#90a1b9] mb-5" style={{ fontSize: 14 }}>
            Tap "Get QR" to generate your check-in code for booked classes
          </p>
          {myBookedClasses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#90a1b9]" style={{ fontSize: 15 }}>
                No booked classes yet. Head to "Classes" to book!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {myBookedClasses.map((cls) => (
                <div key={cls.id} className="flex gap-4 p-4 bg-[#f1f1f1] rounded-2xl items-center">
                  <div
                    className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0"
                    style={{
                      backgroundImage: `url(${cls.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[#45556c]" style={{ fontSize: 15, fontWeight: 700 }}>{cls.name}</p>
                    <p className="text-[#90a1b9]" style={{ fontSize: 13 }}>{cls.coach}</p>
                    <div className="flex gap-2 mt-1">
                      <span className="text-[#62748e]" style={{ fontSize: 12 }}>{cls.time}</span>
                      <span className="text-[#90a1b9]">·</span>
                      <span className="text-[#62748e]" style={{ fontSize: 12 }}>{cls.day}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setQrClass(cls)}
                    className="flex items-center gap-2 bg-[#2DBDB6]/10 text-[#2DBDB6] px-4 py-2 rounded-xl hover:bg-[#2DBDB6]/20 transition flex-shrink-0"
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    <QrCode size={15} />
                    Get QR
                  </button>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* QR Code Modal */}
      <AnimatePresence>
        {qrClass && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              onClick={() => setQrClass(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative bg-white rounded-[32px] p-8 shadow-2xl z-10 w-80 text-center"
            >
              <button
                onClick={() => setQrClass(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f1f1f1] flex items-center justify-center"
              >
                <X size={14} className="text-[#62748e]" />
              </button>
              <p className="text-[#45556c] mb-1" style={{ fontSize: 16, fontWeight: 700 }}>Check-in QR Code</p>
              <p className="text-[#90a1b9] mb-5" style={{ fontSize: 13 }}>{qrClass.name} · {qrClass.time}</p>
              <div className="w-48 h-48 mx-auto mb-5 rounded-2xl bg-[#f1f1f1] flex items-center justify-center p-4">
                <div className="w-full h-full grid grid-cols-7 gap-0.5">
                  {Array.from({ length: 49 }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded-sm"
                      style={{ backgroundColor: Math.random() > 0.5 ? "#45556c" : "transparent", minHeight: 4 }}
                    />
                  ))}
                </div>
              </div>
              <p className="text-[#2DBDB6]" style={{ fontSize: 12, fontWeight: 500 }}>Show this at the entrance scanner</p>
              <p className="text-[#90a1b9] mt-1" style={{ fontSize: 11 }}>Scanning earns you +20 Bcoins</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      {bookingClass && (
        <BookingModal
          classInfo={bookingClass}
          onClose={() => setBookingClass(null)}
          onConfirm={() => handleBookingConfirm(bookingClass.id)}
        />
      )}
    </div>
  );
}
