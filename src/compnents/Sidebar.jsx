import { NavLink} from "react-router-dom";

const linkClasses = ({ isActive }) =>
  `px-3 py-2 rounded-md inline-flex items-center gap-2
   ${isActive ? "bg-green-100 text-green-600" : "text-gray-700"}
  `;

export default function Sidebar() {
  return (
    <aside className="w-56 h-full border-r border-[#E8E8E8] bg-white p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <img src="/src/assets/head.svg" alt="Digivolt logo" className="h-8 w-auto" />
      
      </div>

      <nav className="flex flex-col gap-3">
        <NavLink className={linkClasses} to="/">
          <img src="/src/assets/element3.svg" alt="dashboard" className="h-5 w-5 inline-block mr-2" />
          <span>Dashboard</span>
        </NavLink>
        <h2 className="font-sfpro font-light text-[16px] leading-[100%] tracking-[4%] align-middle uppercase w-[150px] h-[17px] top-[155px] left-[27px] rotate-0 opacity-60">
          PRE ONBOARDING
        </h2>
        <NavLink className={linkClasses} to="/profile">
           <img src="/src/assets/leads.svg" alt="Leads" className="h-5 w-5 inline-block mr-2" />
          <span>Leads</span>
        </NavLink>
        <h2 className="font-sfpro font-light text-[16px] leading-[100%] tracking-[4%] align-middle uppercase w-[150px] h-[17px] top-[155px] left-[27px] rotate-0 opacity-60 ">
          PARTNEER LIFECYCLE
        </h2>
        <NavLink className={linkClasses} to="/partnermgmt">
           <img src="/src/assets/partner.svg" alt="partner" className="h-5 w-5 inline-block mr-2" />
          <span>Partner & Mgmt</span>
        </NavLink>
        <NavLink className={linkClasses} to="/payments">
           <img src="/src/assets/payment.svg" alt="Payment" className="h-5 w-5 inline-block mr-2" />
          <span>Payments</span>
        </NavLink>
        <NavLink className={linkClasses} to="/service">
           <img src="/src/assets/service.svg" alt="service" className="h-5 w-5 inline-block mr-2" />
          <span>Service & Support</span>
        </NavLink>
        <NavLink className={linkClasses} to="/settings">
          <img src="/src/assets/setting.svg" alt="settings" className="h-5 w-5 inline-block mr-2" />
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="mt-auto text-sm text-gray-400">v0.0.0</div>
    </aside>
  );
}
