import { useState } from "react";
import { Routes, Route } from "react-router-dom"; // Import Route too
import AdminLogin from "./components/admin/login";
import AdminHome from "./components/admin/adminHome";
import Viewallcompany from "./components/admin/Viewallcompany";
import RegisterUser from "./components/User/RegisterUser";
import LoginUser from "./components/User/LoginUser ";
import CompanyRegister from "./components/company/CompanyRegister";
import { OtpVerify } from "./components/company/OtpVerify";
import CompanyLogin from "./components/company/CompanyLogin";
import { Kycdetails } from "./components/company/Kycdetails";
import { CompanyHome } from "./components/company/CompanyHome";
import { CompanyKyc } from "./components/admin/CompanyKyc";
import { CompanyKycAudit } from "./assets/admin/CompanyKycAudit";
import { CompanyKycReupload } from "./assets/company/CompanyKycReupload";
import { BusWizard } from "./components/company/BusWizard";
import { AdminViewBus } from "./components/admin/adminViewBus";
import { CompanyViewBusDetails } from "./components/company/CompanyViewBusDetails";
import { BusRoute } from "./components/company/BusRoute";
import { BusRoutesView } from "./components/company/BusRoutesView";
import { DriverForm } from "./components/company/DriverForm";
import { StaffForm } from "./components/company/StaffForm";
import DriverStaffView from "./components/company/DriverStaffView";
import { BusRouteForm } from "./components/company/BusRouteForm ";
import { BusRouteTable } from "./components/company/BusRouteTable";
import ViewproperTrip from "./components/company/ViewproperTrip";
import { AddTripPrice } from "./components/company/AddTripPrice";
import BusLoadingPage from "./components/BusLoadingPage";
import FinalizeTripButton from "./components/company/FinalizeTripButton";
import Homepage from "./components/User/Homepage";
import ProfilePhoto from "./components/user/ProfilePhoto";
import AdminCreatePromo from "./components/admin/AdminCreatePromo";
import AdminPromoView from "./components/admin/ViewPromo";
import ViewAllDetails from "./components/admin/ViewAllDetails";

function App() {
  // You can keep useState if you need it later
  const [count, setCount] = useState(0);

  return (
    <div>
      

      <Routes>
          <Route path="/" element={<BusLoadingPage />} />

        <Route path="userhome" element={<Homepage />} />
        <Route path="profilepic" element={<ProfilePhoto />} />

        <Route path="adminlogin" element={<AdminLogin />} />
        <Route path="adminHome" element={<AdminHome />} />
                <Route path="promos" element={<AdminCreatePromo />} />
                <Route path="viewpromos" element={<AdminPromoView />} />
                                <Route path="viewalldetails" element={<ViewAllDetails />} />



        <Route path="viewcomp" element={<Viewallcompany />} />
        <Route path="usersign" element={<RegisterUser />} />
        <Route path="userlogin" element={<LoginUser />} />
        <Route path="compregister" element={<CompanyRegister />} />
        <Route path="verify-otp" element={<OtpVerify />} />
        <Route path="companylogin" element={<CompanyLogin />} />
        <Route path="kycdetails" element={<Kycdetails />} />
        <Route path="companyhome" element={<CompanyHome />} />
        <Route path="compykycs" element={<CompanyKyc />} />
        <Route path="compykycall" element={<CompanyKycAudit />} />
        <Route path="reuploaddetails" element={<CompanyKycReupload />} />
        <Route path="busadd" element={<BusWizard />} />
        <Route path="adminbusview" element={<AdminViewBus />} />
        <Route path="companybusview" element={<CompanyViewBusDetails />} />
        <Route path="companybusview/addroute/:busId" element={<BusRoute />} />
        <Route path="viewroutes" element={<BusRoutesView />} />
        <Route path="Driver" element={<DriverForm />} />
        <Route path="staff" element={<StaffForm />} />
        <Route path="driverstaffview" element={<DriverStaffView />} />
        <Route path="busroutecreate" element={<BusRouteForm />} />
        <Route path="viewtrips" element={<BusRouteTable />} />
        <Route path="/company/trip/:tripId" element={<ViewproperTrip />} />
        <Route path="/company/addPrice/:tripId" element={<AddTripPrice />} />
        <Route path="/company/tripSeatInventory/:tripId" element={<FinalizeTripButton />} />
      </Routes>
    </div>
  );
}

export default App;
