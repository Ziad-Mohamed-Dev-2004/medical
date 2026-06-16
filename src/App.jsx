import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./Components/Layout/Layout";
import HomeUser from "./Components/HomeUser/HomeUser";
import HomeNurse from "./Components/HomeNurse/HomeNurse";
import HomeHospital from "./Components/HomeHospital/HomeHospital";
import HomeAdmin from "./Components/HomeAdmin/HomeAdmin";
import MyAccount from "./Components/MyAccount/MyAccount";
import MyAccountNurse from "./Components/MyAccountNurse/MyAccountNurse";
import MyAccountHospital from "./Components/MyAccountHospital/MyAccountHospital";
import MyAccountAdmin from "./Components/MyAccountAdmin/MyAccountAdmin";
import AboutUs from "./Components/AboutUs/AboutUs";
import BookICU from "./Components/BookICU/BookICU";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import HelpCenter from "./Components/HelpCenter/HelpCenter";
import LegalAffairs from "./Components/LegalAffairs/LegalAffairs";
import BookingRequests from "./Components/BookingRequests/BookingRequests";
import BookNow from "./Components/BookNow/BookNow";
import MedicalStaff from "./Components/MedicalStaff/MedicalStaff";
import Testimonials from "./Components/Testimonials/Testimonials";
import OurServices from "./Components/OurServices/OurServices";
import ContactUs from "./Components/ContactUs/ContactUs";
import Policy from "./Components/Policy/Policy";
import TermsAndConditions from "./Components/TermsAndConditions/TermsAndConditions";
import IntensiveCare from "./Components/IntensiveCare/IntensiveCare";
import Incubators from "./Components/Incubators/Incubators";
import IncubatorDetails from "./Components/IncubatorDetails/IncubatorDetails";
import BookIncubator from "./Components/BookIncubator/BookIncubator";
import ICUDetails from "./Components/ICUDetails/ICUDetails";
import ConfirmBookingIcu from "./Components/ConfirmBookingIcu/ConfirmBookingIcu";
import ConfirmBookingIcb from "./Components/ConfirmBookingIcb/ConfirmBookingIcb";
import ConfirmBookingMS from "./Components/ConfirmBookingMS/ConfirmBookingMS";
import Login from "./Components/Login/Login";
import ConfirmAuth from "./Components/ConfirmAuth/ConfirmAuth";
import Register from "./Components/Register/Register";
import RegisterPatient from "./Components/RegisterPatient/RegisterPatient";
import RegisterNurse from "./Components/RegisterNurse/RegisterNurse";
import NotFound from "./Components/NotFound/NotFound";
import BookingStaffDetail from "./Components/BookingStaffDetail/BookingStaffDetail";
import CentralCare from "./Components/CentralCare/CentralCare";
import ChildrenNursery from "./Components/ChildrenNursery/ChildrenNursery";


import ContextUserProvider from "./Components/ContextAPI/ContextUser.jsx";
import ContextAdminProvider from "./Components/ContextAPI/ContextAdmin.jsx";
import ContextNurseProvider from "./Components/ContextAPI/ContextNurse.jsx";
import ContextHospitalProvider from "./Components/ContextAPI/ContextHospital.jsx";
import ContextAuthontactionProvider from "./Components/ContextAPI/ContextAuthontaction.jsx";
export default function App() {


  let routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout/>,
      children: [
        { index: true, element: <HomeUser /> },
        { path: "HomeNurse", element: <HomeNurse /> },
        { path: "HomeHospital", element: <HomeHospital /> },
        { path: "HomeAdmin", element: <HomeAdmin /> },
        {
          path: "Register",
          element: <Register />,
          children: [
            { index: true, element: <RegisterPatient /> }, // default
            { path: "Patient", element: <RegisterPatient /> },
            { path: "Nurse", element: <RegisterNurse /> },
          ],
        },
        { path: "Login", element: <Login/> },
        { path: "ConfirmAuth", element: <ConfirmAuth/> },
        { path: "AboutUs", element: <AboutUs /> },
        { path: "BookICU/:id", element: <BookICU /> },
        { path: "HelpCenter", element: <HelpCenter /> },
        { path: "LegalAffairs", element: <LegalAffairs /> },
        { path: "MyAccount", element: <MyAccount /> },
        { path: "MyAccountNurse", element: <MyAccountNurse /> },
        { path: "MyAccountHospital", element: <MyAccountHospital /> },
        { path: "MyAccountAdmin", element: <MyAccountAdmin /> },
        { path: "BookingRequests", element: <BookingRequests /> },
        { path: "BookNow", element: <BookNow /> },
        { path: "MedicalStaff", element: <MedicalStaff /> },
        { path: "Testimonials", element: <Testimonials /> },
        { path: "OurServices", element: <OurServices /> },
        { path: "ContactUs", element: <ContactUs /> },
        { path: "PrivacyPolicy", element: <Policy /> },
        { path: "TermsAndConditions", element: <TermsAndConditions /> },
        { path: "IntensiveCare", element: <IntensiveCare /> },
        { path: "Incubators", element: <Incubators /> },
        { path: "incubatorDetails/:id", element: <IncubatorDetails /> },
        { path: "BookIncubator/:id", element: <BookIncubator /> },
        { path: "ICUDetails/:id", element: <ICUDetails /> },
        { path: "ConfirmBookingIcu", element: <ConfirmBookingIcu /> },
        { path: "ConfirmBookingIcb", element: <ConfirmBookingIcb /> },
        { path: "ConfirmBookingMS", element: <ConfirmBookingMS /> },
        { path: "BookingStaffDetail/:id", element: <BookingStaffDetail /> },
        { path: "CentralCare", element: <CentralCare /> },
        { path: "ChildrenNursery", element: <ChildrenNursery /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

  return (
    <>
       
       <ContextAuthontactionProvider >
       <ContextAdminProvider>
       <ContextHospitalProvider>
       <ContextNurseProvider>
       <ContextUserProvider>
      <RouterProvider router={routers} />
      </ContextUserProvider>
       </ContextNurseProvider>
       </ContextHospitalProvider>
       </ContextAdminProvider>
        </ContextAuthontactionProvider >
       
    </>
  );
}
