import { useLocation } from "react-router-dom";
import { useState } from "react";
import CreateLeadPanel from "./CreateLeadPanel";
import NotificationPanel from "./NotificationPanel";

export default function Navbar() {
  const location = useLocation();
  const path = location.pathname;
  const [isLeadPanelOpen, setIsLeadPanelOpen] = useState(false);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);

  const routeTitles = {
    "/": "Dashboard",
    "/profile": "Leads",
    "/partnermgmt": "Partner Mgmt",
    "/service": "Service & Support",
    "/servic": "Service & Support",
    "/payments": "Payments",
    "/settings": "Settings",
  };

  const title = routeTitles[path] || (path === "/" ? "Dashboard" : path.replace("/", ""));

  return (
    <>
      <nav className="w-full h-14 bg-white border-b border-[#E8E8E8] flex items-center px-6 shadow-sm justify-between">
        <div className="text-lg font-semibold text-gray-800">{title}</div>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsLeadPanelOpen(true)}>
              <img src="/src/assets/create.svg"/>
          </button>

          <button onClick={() => setIsNotificationPanelOpen(true)}>
            <img src="/src/assets/bell.svg"/>
          </button>

          <div className="h-6 w-px bg-[#E2E2E2]"></div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">John Doe</span>
            <img src="/src/assets/user-avatar.svg" alt="User avatar" className="h-10 w-10 rounded-full bg-gray-300 border border-gray-400" />
          </div>
        </div>
      </nav>

      <CreateLeadPanel isOpen={isLeadPanelOpen} onClose={() => setIsLeadPanelOpen(false)} />
      <NotificationPanel isOpen={isNotificationPanelOpen} onClose={() => setIsNotificationPanelOpen(false)} />
    </>
  );
}
