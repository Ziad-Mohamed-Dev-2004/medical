import { createContext, useState } from "react";


export const ContextUser = createContext();

export default function ContextUserProvider({ children }) {



  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [icuData, setIcuData] = useState([]);
  const [loading, setLoading] = useState(false);


  const logout = () => {
    setUser(null);
    setRole(null);
  };

  return (
    <ContextUser.Provider
      value={{
        user,
        setUser,
        role,
        setRole,
        icuData,
        setIcuData,
        loading,
        setLoading,
        logout
      }}
    >
      {children}
    </ContextUser.Provider>
  );
}