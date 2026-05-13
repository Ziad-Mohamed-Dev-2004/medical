import { createContext, useState } from "react";


export const ContextUser = createContext();

export default function ContextUserProvider({ children }) {




 const [servicesIncubators, setServicesIncubators] = useState([]);
 const [servicesIntensiveCare, setServicesIntensiveCare] = useState([]);
 const [confirmationData, setConfirmationData] = useState([]);




  return (
    <ContextUser.Provider
      value={{
       servicesIncubators,
       setServicesIncubators,
       servicesIntensiveCare,
       setServicesIntensiveCare,
       confirmationData,
       setConfirmationData
      }}
    >
      {children}
    </ContextUser.Provider>
  );
}