import { createContext } from "react";
import { ProfileEntity } from "../mocks/ProfileData";
type ProfileContextEntity = {
  profile: ProfileEntity;
  setProfile: (setProfile: ProfileEntity) => void;
};
export const profileContext = createContext<ProfileContextEntity | null>(null);
