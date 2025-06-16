import React from "react";
import { UserDTO } from "./api/service/dto/dto.user";
import { useStorageState } from "./useStorageState";

const AuthContext = React.createContext<{
  signIn: (user: UserDTO) => void;
  signOut: () => void;
  session?: UserDTO | null;
  isLoading: boolean;
}>({
  signIn: () => null,
  signOut: () => null,
  session: null,
  isLoading: false,
});

export function useSession() {
  return React.useContext(AuthContext);
}

export function SessionProvider(props: Readonly<React.PropsWithChildren>) {
  const [[isLoading, sessionStr], setSessionStr] = useStorageState("session");

  const session = sessionStr ? (JSON.parse(sessionStr) as UserDTO) : undefined;

  return (
    <AuthContext.Provider
      value={{
        signIn: (user: UserDTO) => {
          setSessionStr(JSON.stringify(user));
        },
        signOut: () => {
          setSessionStr(null);
        },
        session,
        isLoading,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
