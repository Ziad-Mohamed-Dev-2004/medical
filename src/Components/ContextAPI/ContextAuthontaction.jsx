import { createContext, useEffect, useState } from "react";



export const ContextAuthontaction = createContext();

export default function ContextAuthontactionProvider(props) {

  const [UserData, setUserData] = useState(null);
  const [Role, setRole] = useState(2);
  const [Token, setToken] = useState(null);
  const [icuData, setIcuData] = useState([]);
const [isLoggedIn, setisLoggedIn] = useState(() => !!localStorage.getItem("token"));

  
useEffect(() => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("userData");

  if (token) {
    setToken(token);
  }

  if (user) {
    try {
      setUserData(JSON.parse(user));
    } catch {
      setUserData(null);
    }
  }
}, []);

  const Logout = () => {
    setUserData(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    setisLoggedIn(false);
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
        isLoggedIn,
        setisLoggedIn,
        Logout,
        Role,
        setRole
      }}
    >
      {props.children}
    </ContextAuthontaction.Provider>
  );
}