import { useState, useEffect } from "react";

export default function CreateLeadPanel({ isOpen, onClose }) {
  const [selectedDriver, setSelectedDriver] = useState(null);
  const names = ["DRIVER", "DEALER", "NBFC'S", "OEM", "INFLUENCER"];

  // Dummy data for dropdowns
  const referredByOptions = [
    "John Doe",
    "Jane Smith",
    "Mike Johnson",
    "Sarah Williams",
    "Tom Brown",
  ];
  const productInterestedOptions = [
    "Product A",
    "Product B",
    "Product C",
    "Product D",
    "Product E",
  ];

  // Reset selection when panel opens
  useEffect(() => {
    if (isOpen) {
      setSelectedDriver(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDriverSelect = (name) => {
    setSelectedDriver(name);
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} />

      {/* Slide-out Panel */}
      <div className="fixed right-0 top-0 h-full w-[600px] bg-white shadow-lg z-50 overflow-y-auto">
        <div className="p-6 flex flex-col">
          {/* Top Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Create Lead</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 font-bold text-xl"
            >
              ✕
            </button>
          </div>

          {/* 5 Boxes */}
          <div className="flex gap-4 justify-between mb-6">
            {names.map((name, index) => (
              <div
                key={index}
                onClick={() => handleDriverSelect(name)}
                className={`flex-1 flex flex-col items-center justify-center bg-gray-50 border-2 rounded-lg p-4 h-24 hover:bg-gray-100 cursor-pointer transition ${
                  selectedDriver === name
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                <img
                  src="/src/assets/setting.svg"
                  alt={name}
                  className="h-6 w-6 mb-2"
                  style={
                    selectedDriver === name
                      ? {
                          filter:
                            "brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(106deg) brightness(94%) contrast(87%)",
                        }
                      : {}
                  }
                />
                <p className="text-sm">{name}</p>
              </div>
            ))}
          </div>

          {/* Form Section - Only show when a driver is selected */}
          {selectedDriver ? (
            <div className="space-y-6">
              {/* DEALER Form - Show detailed form for DEALER */}
              {selectedDriver === "DEALER" ? (
                <>
                  {/* General Lead Information */}
                  <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Referred By
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="">Select</option>
                    {referredByOptions.map((option, idx) => (
                      <option key={idx} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Partner Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="">Select</option>
                    <option value="driver">Driver</option>
                    <option value="dealer">Dealer</option>
                    <option value="nbfc">NBFC's</option>
                    <option value="oem">OEM</option>
                    <option value="influencer">Influencer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="">Select</option>
                    <option value="individual">Individual</option>
                    <option value="business">Business</option>
                    <option value="corporate">Corporate</option>
                  </select>
                </div>
              </div>

              {/* Personal Information Form */}
              <div>
                <h3 className="text-lg text-green-500 uppercase mb-4">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  {/* First Name and Second Name in a row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter First Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Second Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter Second Name"
                      />
                    </div>
                  </div>
                  {/* Contact Number, Date of Birth, and Gender in a row */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Number
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">+91</span>
                        <input
                          type="tel"
                          className="w-full pl-12 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Birth
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                        <svg
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  {/* City, State, and Pincode in a row */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="">Select</option>
                        <option value="mumbai">Mumbai</option>
                        <option value="delhi">Delhi</option>
                        <option value="bangalore">Bangalore</option>
                        <option value="hyderabad">Hyderabad</option>
                        <option value="chennai">Chennai</option>
                        <option value="pune">Pune</option>
                        <option value="kolkata">Kolkata</option>
                        <option value="ahmedabad">Ahmedabad</option>
                        <option value="jaipur">Jaipur</option>
                        <option value="surat">Surat</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="">Select</option>
                        <option value="andhra-pradesh">Andhra Pradesh</option>
                        <option value="arunachal-pradesh">
                          Arunachal Pradesh
                        </option>
                        <option value="assam">Assam</option>
                        <option value="bihar">Bihar</option>
                        <option value="chhattisgarh">Chhattisgarh</option>
                        <option value="goa">Goa</option>
                        <option value="gujarat">Gujarat</option>
                        <option value="haryana">Haryana</option>
                        <option value="himachal-pradesh">
                          Himachal Pradesh
                        </option>
                        <option value="jharkhand">Jharkhand</option>
                        <option value="karnataka">Karnataka</option>
                        <option value="kerala">Kerala</option>
                        <option value="madhya-pradesh">Madhya Pradesh</option>
                        <option value="maharashtra">Maharashtra</option>
                        <option value="manipur">Manipur</option>
                        <option value="meghalaya">Meghalaya</option>
                        <option value="mizoram">Mizoram</option>
                        <option value="nagaland">Nagaland</option>
                        <option value="odisha">Odisha</option>
                        <option value="punjab">Punjab</option>
                        <option value="rajasthan">Rajasthan</option>
                        <option value="sikkim">Sikkim</option>
                        <option value="tamil-nadu">Tamil Nadu</option>
                        <option value="telangana">Telangana</option>
                        <option value="tripura">Tripura</option>
                        <option value="uttar-pradesh">Uttar Pradesh</option>
                        <option value="uttarakhand">Uttarakhand</option>
                        <option value="west-bengal">West Bengal</option>
                        <option value="andaman-nicobar">
                          Andaman and Nicobar Islands
                        </option>
                        <option value="chandigarh">Chandigarh</option>
                        <option value="dadra-nagar-haveli">
                          Dadra and Nagar Haveli and Daman and Diu
                        </option>
                        <option value="delhi">Delhi</option>
                        <option value="jammu-kashmir">Jammu and Kashmir</option>
                        <option value="ladakh">Ladakh</option>
                        <option value="lakshadweep">Lakshadweep</option>
                        <option value="puducherry">Puducherry</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pincode
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Information Form */}
              <div>
                <h3 className="text-lg text-green-500 uppercase mb-4">
                  Business Information
                </h3>
                <div className="space-y-4">
                  {/* Business Type and Company Name in a row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Business Type
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="">Select</option>
                        <option value="sole-proprietorship">Sole Proprietorship</option>
                        <option value="partnership">Partnership</option>
                        <option value="llp">LLP</option>
                        <option value="private-limited">Private Limited</option>
                        <option value="public-limited">Public Limited</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter"
                      />
                    </div>
                  </div>
                  {/* Address (Business Premises) and Lead Stage in a row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address (Business Premises)
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Lead Stage
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="">Select</option>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="proposal">Proposal</option>
                        <option value="negotiation">Negotiation</option>
                        <option value="closed-won">Closed Won</option>
                        <option value="closed-lost">Closed Lost</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
                </>
              ) : (
                /* Other Driver Types Form */
                <>
                  {/* Two Input Boxes in a Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Referred by
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="">Select...</option>
                        {referredByOptions.map((option, idx) => (
                          <option key={idx} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product interested
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="">Select...</option>
                        {productInterestedOptions.map((option, idx) => (
                          <option key={idx} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Personal Information Form */}
                  <div>
                    <h3 className="text-lg text-green-500 uppercase mb-4">
                      Personal Information
                    </h3>
                    <div className="space-y-4">
                      {/* First Name and Second Name in a row */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            First Name
                          </label>
                          <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Enter first name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Second Name
                          </label>
                          <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Enter second name"
                          />
                        </div>
                      </div>
                      {/* Contact Number, Date of Birth, and Gender in a row */}
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Contact Number
                          </label>
                          <input
                            type="tel"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Enter contact number"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Date of Birth
                          </label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Gender
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="">Select gender...</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interested Area of Work Form */}
                  <div>
                    <h3 className="text-lg text-green-500 uppercase mb-4">
                      Interested Area of Work
                    </h3>
                    <div className="space-y-4">
                      {/* City, State, and Cluster in a row */}
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            City
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="">Select city...</option>
                            <option value="mumbai">Mumbai</option>
                            <option value="delhi">Delhi</option>
                            <option value="bangalore">Bangalore</option>
                            <option value="hyderabad">Hyderabad</option>
                            <option value="chennai">Chennai</option>
                            <option value="pune">Pune</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            State
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="">Select state...</option>
                            <option value="andhra-pradesh">Andhra Pradesh</option>
                            <option value="arunachal-pradesh">Arunachal Pradesh</option>
                            <option value="assam">Assam</option>
                            <option value="bihar">Bihar</option>
                            <option value="chhattisgarh">Chhattisgarh</option>
                            <option value="goa">Goa</option>
                            <option value="gujarat">Gujarat</option>
                            <option value="haryana">Haryana</option>
                            <option value="himachal-pradesh">Himachal Pradesh</option>
                            <option value="jharkhand">Jharkhand</option>
                            <option value="karnataka">Karnataka</option>
                            <option value="kerala">Kerala</option>
                            <option value="madhya-pradesh">Madhya Pradesh</option>
                            <option value="maharashtra">Maharashtra</option>
                            <option value="manipur">Manipur</option>
                            <option value="meghalaya">Meghalaya</option>
                            <option value="mizoram">Mizoram</option>
                            <option value="nagaland">Nagaland</option>
                            <option value="odisha">Odisha</option>
                            <option value="punjab">Punjab</option>
                            <option value="rajasthan">Rajasthan</option>
                            <option value="sikkim">Sikkim</option>
                            <option value="tamil-nadu">Tamil Nadu</option>
                            <option value="telangana">Telangana</option>
                            <option value="tripura">Tripura</option>
                            <option value="uttar-pradesh">Uttar Pradesh</option>
                            <option value="uttarakhand">Uttarakhand</option>
                            <option value="west-bengal">West Bengal</option>
                            <option value="andaman-nicobar">Andaman and Nicobar Islands</option>
                            <option value="chandigarh">Chandigarh</option>
                            <option value="dadra-nagar-haveli">Dadra and Nagar Haveli and Daman and Diu</option>
                            <option value="delhi">Delhi</option>
                            <option value="jammu-kashmir">Jammu and Kashmir</option>
                            <option value="ladakh">Ladakh</option>
                            <option value="lakshadweep">Lakshadweep</option>
                            <option value="puducherry">Puducherry</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Cluster
                          </label>
                          <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Enter cluster"
                          />
                        </div>
                      </div>
                      {/* Business Segment and Last Stage in a row */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Business Segment
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="">Select business segment...</option>
                            <option value="retail">Retail</option>
                            <option value="wholesale">Wholesale</option>
                            <option value="e-commerce">E-commerce</option>
                            <option value="b2b">B2B</option>
                            <option value="b2c">B2C</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Last Stage
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="">Select last stage...</option>
                            <option value="initial">Initial</option>
                            <option value="negotiation">Negotiation</option>
                            <option value="proposal">Proposal</option>
                            <option value="closed">Closed</option>
                            <option value="lost">Lost</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Bottom Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div>
                  <label className="cursor-pointer">
                    <input type="file" accept=".xlsx,.xls" className="hidden" />
                    <span className="px-4 py-2 border-2 border-green-500 text-green-500 rounded-md hover:bg-green-50 transition inline-flex items-center gap-2">
                      <svg
                        width="23"
                        height="27"
                        viewBox="0 0 23 27"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M22.676 5.82513L16.7903 0H3.82881C2.93095 0 2.19336 0.68402 2.19336 1.57711V9.90791C2.19336 9.90632 2.24807 9.89482 2.28444 9.89482H2.99555V1.57711C2.99555 1.13126 3.3806 0.79797 3.82881 0.79797H16.4277L16.6863 1.03922V4.31585C16.6863 5.20526 17.4134 5.90498 18.3075 5.90498H21.6015L21.8203 6.16006V24.7556C21.8203 25.2014 21.509 25.5882 21.0607 25.5882H3.82881C3.3806 25.5882 2.99555 25.2014 2.99555 24.7556V21.5452H2.28444C2.24807 21.5452 2.19336 21.5472 2.19336 21.5456V24.7555C2.19336 25.6487 2.93095 26.3862 3.82881 26.3862H21.0608C21.9586 26.3862 22.676 25.6487 22.676 24.7556V5.82513ZM18.3075 5.10701C17.8593 5.10701 17.4885 4.7617 17.4885 4.31585V1.91199L20.7241 5.10701H18.3075Z"
                          fill="#119549"
                        />
                        <path
                          d="M17.6269 10.6934H1.62567C0.727856 10.6934 0 11.4174 0 12.3105V19.0775C0 19.9706 0.727856 20.6946 1.62567 20.6946H17.6269C18.5247 20.6946 19.2526 19.9706 19.2526 19.0775V12.3105C19.2526 11.4174 18.5247 10.6934 17.6269 10.6934ZM6.41999 18.3539L5.41538 16.7514L4.42131 18.3539H2.84564L4.55527 15.7408L2.94789 13.2469H4.49185L5.42244 14.8318L6.3178 13.2469H7.90758L6.27549 15.8495L8.0309 18.3539H6.41999ZM11.9794 18.3539H8.61019V13.2469H10.0007V17.2367H11.9794V18.3539ZM14.145 14.8728C14.2496 14.9522 14.5334 15.0971 14.9963 15.3075C15.4405 15.5062 15.749 15.7196 15.9217 15.9475C16.0944 16.1754 16.1808 16.4624 16.1808 16.8083C16.1808 17.1263 16.0997 17.4085 15.9376 17.6551C15.7754 17.9018 15.5416 18.0934 15.2361 18.2302C14.9306 18.367 14.5722 18.4353 14.1609 18.4353C13.8178 18.4353 13.5282 18.4113 13.2956 18.3634C13.0629 18.3156 12.8351 18.2319 12.5677 18.1127V16.8784C12.8323 17.0131 13.1106 17.1195 13.3978 17.1957C13.6844 17.2718 13.9486 17.3098 14.1883 17.3098C14.395 17.3098 14.547 17.2741 14.6434 17.2028C14.7397 17.1315 14.7881 17.0398 14.7881 16.9275C14.7881 16.8574 14.7689 16.796 14.7301 16.7434C14.6913 16.6908 14.629 16.6377 14.5433 16.5839C14.4575 16.5301 14.2291 16.4203 13.8577 16.2543C13.5216 16.1024 13.2696 15.9551 13.1017 15.8124C12.9336 15.6699 12.8091 15.5062 12.728 15.3215C12.6469 15.1369 12.6064 14.9183 12.6064 14.6658C12.6064 14.1937 12.7792 13.8255 13.1246 13.5613C13.4701 13.2971 13.9448 13.165 14.5487 13.165C15.0822 13.165 15.6262 13.2878 16.1809 13.5332L15.7543 14.6027C15.2725 14.383 14.8566 14.2731 14.5064 14.2731C14.3254 14.2731 14.1939 14.3046 14.1116 14.3677C14.0293 14.4308 13.9882 14.5091 13.9882 14.6027C13.9882 14.7033 14.0405 14.7933 14.145 14.8728Z"
                          fill="#119549"
                        />
                      </svg>
                      Upload Excel
                    </span>
                  </label>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition">
                    Save
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ⭐ CENTER TEXT INSIDE PARENT BOX */
            <div className="flex flex-1 justify-center items-center min-h-[400px]">
            <h3 className="text-xl text-[#A4A4A4]">
              Select the partner type 
            </h3>
          </div>
          )}
        </div>
      </div>
    </>
  );
}
