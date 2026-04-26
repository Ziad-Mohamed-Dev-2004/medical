import { createContext, useState } from "react";


export const ContextHospital = createContext();

export default function ContextHospitalProvider({ children }) {



  const [Hospital, setHospital] = useState(null);
  const [role, setRole] = useState(null);
  const [icuData, setIcuData] = useState([]);
  const [loading, setLoading] = useState(false);


  const logout = () => {
    setHospital(null);
    setRole(null);
  };

  return (
    <ContextHospital.Provider
      value={{
        Hospital,
        setHospital,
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
    </ContextHospital.Provider>
  );
}