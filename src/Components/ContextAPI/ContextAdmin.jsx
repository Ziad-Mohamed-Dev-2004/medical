import { createContext, useState } from "react";


export const ContextAdmin = createContext();

export default function ContextAdminProvider({ children }) {



  const [Admin, setAdmin] = useState(null);
  const [role, setRole] = useState(null);
  const [icuData, setIcuData] = useState([]);
  const [loading, setLoading] = useState(false);


  const logout = () => {
    setAdmin(null);
    setRole(null);
  };

  return (
    <ContextAdmin.Provider
      value={{
        Admin,
        setAdmin,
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
    </ContextAdmin.Provider>
  );
}