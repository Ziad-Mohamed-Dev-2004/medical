import { createContext, useState } from "react";



export const ContextAuthontaction = createContext();

export default function ContextAuthontactionProvider(props) {




  const [UserData, setUserData] = useState(null);
  const [role, setRole] = useState(0);
  const [Token, setToken] = useState(null);
  const [icuData, setIcuData] = useState([]);
  const [loading, setLoading] = useState(false);


const Logout = () => {
  setUserData(null);
  setToken(null);
  localStorage.removeItem("token");

};

  return (
    <ContextAuthontaction.Provider
      value={{
        UserData,
        setUserData,
        Token,
        setToken,
        icuData,
        setIcuData,
        loading,
        setLoading,
        Logout,
        role,
        setRole
      }}
    >
      {props.children}
    </ContextAuthontaction.Provider>
  );
}