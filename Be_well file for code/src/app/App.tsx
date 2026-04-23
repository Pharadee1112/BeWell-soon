import { useState, useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Onboarding } from "./components/Onboarding";

export interface UserProfile {
  name: string;
  gender: string;
  age: number;
  weight: number;
  height: number;
  exerciseFrequency: string;
  preferredActivities: string[];
  bmi: number;
  tdee: number;
}

export default function App() {
  const [onboardingComplete, setOnboardingComplete] = useState<boolean>(() => {
    return localStorage.getItem("bewell_onboarded") === "true";
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem("bewell_profile");
    return stored ? JSON.parse(stored) : null;
  });

  const handleOnboardingComplete = (profile: UserProfile) => {
    localStorage.setItem("bewell_onboarded", "true");
    localStorage.setItem("bewell_profile", JSON.stringify(profile));
    setUserProfile(profile);
    setOnboardingComplete(true);
  };

  if (!onboardingComplete) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return <RouterProvider router={router} />;
}
