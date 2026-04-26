import { createContext, useState } from "react";


export const ContextNurse = createContext();

export default function ContextNurseProvider({ children }) {



  const [Nurse, setNurse] = useState(null);
  const [role, setRole] = useState(null);
  const [icuData, setIcuData] = useState([]);
  const [loading, setLoading] = useState(false);


  const logout = () => {
    setNurse(null);
    setRole(null);
  };

  return (
    <ContextNurse.Provider
      value={{
        Nurse,
        setNurse,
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
    </ContextNurse.Provider>
  );
}