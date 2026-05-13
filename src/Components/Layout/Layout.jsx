import React, { useContext } from 'react'
import {Outlet} from 'react-router-dom'
import NavbarUser from '../NavbarUser/NavbarUser'
import NavbarNurse from '../NavbarNurse/NavbarNurse'
import NavbarHospital from '../NavbarHospital/NavbarHospital'
import NavbarAdmin from '../NavbarAdmin/NavbarAdmin'
import Footer from '../Footer/Footer'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

export default function Layout() {
  const { Role, UserData } = useContext(ContextAuthontaction);
console.log(Role , UserData);

  const navbars = {
    0: <NavbarAdmin />,
    1: <NavbarHospital />,
    2: <NavbarUser />,
    3: <NavbarNurse />,
  };

  return <>
    {/* key هيخلي الـ Navbar يتعمل re-render لما UserData يتغير */}
    <div key={UserData?._id || 'guest'}>
      {navbars[Role] ||navbars[2]}
    </div>
    <div>
      <Outlet />
    </div>
    <Footer />
  </>
}
