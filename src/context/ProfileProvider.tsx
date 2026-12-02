import { profileContext } from "./ProfileContext";
import { useState, ReactNode } from "react";
import { ProfileEntity, ProfileData } from "../mocks/ProfileData";
export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileEntity>(() => {
    const saved = localStorage.getItem("profile");
    return saved ? JSON.parse(saved) : ProfileData;
  });
  return (
    <profileContext.Provider value={{ profile, setProfile }}>
      {children}
    </profileContext.Provider>
  );
}
