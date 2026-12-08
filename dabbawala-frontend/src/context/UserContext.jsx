import { useMemo, useState } from "react";
import { UserContext } from "./contexts";

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const value = useMemo(() => ({ profile, setProfile }), [profile]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
