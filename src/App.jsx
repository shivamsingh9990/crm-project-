import { Routes, Route } from "react-router-dom";
import Layout from "./compnents/Layout";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Leads";
import Settings from "./pages/Settings";
import Partnermgmt from "./pages/Partnermgmt";
import Service from "./pages/Service";
import Payments from "./pages/Payments";
import CreateLeadPanel from "./compnents/CreateLeadPanel";
import LeadDetailsPage from "./pages/LeadDetailsPages";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/partnermgmt" element={<Partnermgmt/>}/>  
        <Route path="/servic" element={<Service/>}/>
        <Route path="/payments" element={<Payments/>}/>
        <Route path="/settings" element={<Settings />} />
        <Route path="/LeadDetailsPage"element={<LeadDetailsPage/>}/>
      </Routes>
    </Layout>
  );
}
