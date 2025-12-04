import { useState } from "react";
import { Link } from "react-router-dom";

export default function Leads() {
  const [activeTab, setActiveTab] = useState("new");
  const [selectedLeads, setSelectedLeads] = useState([]);
  const [driverFilter, setDriverFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showDriverDropdown, setShowDriverDropdown] = useState(false);
  const [showSortByDropdown, setShowSortByDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  // Sample data
  const leads = [
    {
      id: 1,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Cold",
      driver: "Driver",
      flameColor: "blue",
    },
    {
      id: 2,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Unable to Connect",
      driver: "Driver",
      flameColor: "yellow",
    },
    {
      id: 3,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Warm",
      driver: "Driver",
      flameColor: "yellow",
    },
    {
      id: 4,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Cold",
      driver: "Driver",
      flameColor: "blue",
    },
    {
      id: 5,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Unable to Connect",
      driver: "Driver",
      flameColor: "yellow",
    },
    {
      id: 6,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Warm",
      driver: "Driver",
      flameColor: "yellow",
    },
    {
      id: 7,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Cold",
      driver: "Driver",
      flameColor: "blue",
    },
    {
      id: 8,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Warm",
      driver: "Driver",
      flameColor: "yellow",
    },
    {
      id: 9,
      name: "Mayank Agarwal",
      phone: "+91 901 954 9457",
      leadId: "1234",
      category: "V+B",
      city: "Gurgaon",
      createdOn: "12 April 2025",
      status: "Cold",
      driver: "Driver",
      flameColor: "blue",
    },
  ];

  const driverOptions = [
    "Driver",
    "Dealer",
    "NBFC's",
    "OEM's",
    "Driver(OEM)",
    "Dealer(OEM)",
    "NBFC's(OEM)",
  ];

  const sortByOptions = ["Cold leads", "Warm leads", "Hot leads"];
  const categoryOptions = ["V+B", "B", "V"];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedLeads(leads.map((lead) => lead.id));
    } else {
      setSelectedLeads([]);
    }
  };

  const handleSelectLead = (leadId) => {
    if (selectedLeads.includes(leadId)) {
      setSelectedLeads(selectedLeads.filter((id) => id !== leadId));
    } else {
      setSelectedLeads([...selectedLeads, leadId]);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Cold":
        return "bg-yellow-100 text-yellow-800";
      case "Warm":
        return "bg-orange-100 text-orange-800";
      case "Unable to Connect":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex gap-4 h-full">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header Bar - Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className=" flex  items-center justify-between bg-white rounded-lg shadow-sm p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">All Leads</div>
            <div className="text-2xl flex items-center justify-center bg-[#f0f0f0] h-10 w-10 font-semibold text-gray-800">45</div>
          </div>
          <div className=" flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Cold Leads</div>
            <div className="text-2xl flex items-center justify-center bg-[#f0f0f0] h-10 w-10 font-semibold text-gray-800">45</div>
          </div>
          <div className=" flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Warm Leads</div>
            <div className="text-2xl flex items-center justify-center bg-[#f0f0f0] h-10 w-10 font-semibold text-gray-800">45</div>
          </div>
        </div>

        {/* Tabs and Download Button */}
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab("new")}
                className={`px-4 py-2 text-sm font-medium transition ${
                  activeTab === "new"
                    ? "text-green-600 border-b-2 border-green-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                New(6)
              </button>
              <button
                onClick={() => setActiveTab("hot")}
                className={`px-4 py-2 text-sm font-medium transition ${
                  activeTab === "hot"
                    ? "text-green-600 border-b-2 border-green-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Hot leads(16)
              </button>
              <button
                onClick={() => setActiveTab("nbfc")}
                className={`px-4 py-2 text-sm font-medium transition ${
                  activeTab === "nbfc"
                    ? "text-green-600 border-b-2 border-green-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Tag NBFC(6)
              </button>
              <button
                onClick={() => setActiveTab("rejected")}
                className={`px-4 py-2 text-sm font-medium transition ${
                  activeTab === "rejected"
                    ? "text-green-600 border-b-2 border-green-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Rejected(6)
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition text-sm">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </button>
          </div>

          {/* Table */}
          <Link to="/LeadDetailsPage">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      onChange={handleSelectAll}
                      checked={selectedLeads.length === leads.length}
                      className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Name & Details</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Lead ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">City</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Created on</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 relative">
                    <div className="flex items-center gap-1">
                      Driver
                      <button
                        onClick={() => setShowDriverDropdown(!showDriverDropdown)}
                        className="ml-1"
                      >
                        <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </button>
                    </div>
                    {showDriverDropdown && (
                      <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-[180px]">
                        {driverOptions.map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              setDriverFilter(option);
                              setShowDriverDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 first:rounded-t-md last:rounded-b-md"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedLeads.includes(lead.id)}
                        onChange={() => handleSelectLead(lead.id)}
                        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <svg
                          className={`h-4 w-4 ${
                            lead.flameColor === "blue" ? "text-blue-400" : "text-yellow-400"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657zM5.304 18.304c-1.562-1.562-2.304-3.64-2.304-5.857 0-2.218.742-4.295 2.304-5.857.392-.392.853-.713 1.343-.98C7.5 5.5 9 7 9 10c0 2-1.5 3.5-2.353 4.353-.49.267-.951.588-1.343.98z"/>
                        </svg>
                        <div>
                          <div className="text-sm font-medium text-gray-800">{lead.name}</div>
                          <div className="text-xs text-gray-500">{lead.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{lead.leadId}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{lead.category}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{lead.city}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{lead.createdOn}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(
                          lead.status
                        )}`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">{lead.driver}</span>
                        <div className="flex items-center gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded transition">
                            <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded transition">
                            <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded transition">
                            <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded transition">
                            <svg className="h-4 w-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 1.01L12.5 13.5l-1.5-1.5L9.5 13.5l1.5 1.5z"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </Link>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-gray-200">
            <div className="text-sm text-gray-600">
              Showing {leads.length} of 45 results
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 text-sm rounded-md ${
                    currentPage === page
                      ? "bg-green-600 text-white"
                      : "border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(5, currentPage + 1))}
                disabled={currentPage === 5}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Filters */}
      <div className="w-80 bg-white rounded-lg shadow-sm p-4 h-fit">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-800">Filters (1)</h3>
          <button className="text-xs text-gray-500 hover:text-gray-700">Clear all</button>
        </div>

        <div className="space-y-4">
          {/* Search Bar */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-2 pl-9 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Sort By Location */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Sort By Location</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Select</option>
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Bangalore</option>
            </select>
          </div>

          {/* Date Between Slider */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              Date Between (May 01 - Jun 01)
            </label>
            <div className="relative pt-6">
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="0"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            
              <div className="flex justify-between mt-2 text-xs text-gray-600">
                <span>May 01</span>
                <span>Jun 01</span>
              </div>
            </div>
          </div>

          {/* Sort By */}
          <div className="relative">
            <label className="block text-xs font-medium text-gray-700 mb-2">Sort By</label>
            <button
              onClick={() => setShowSortByDropdown(!showSortByDropdown)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-left flex items-center justify-between hover:bg-gray-50"
            >
              <span>Select</span>
              <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {showSortByDropdown && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
                {sortByOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setShowSortByDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 first:rounded-t-md last:rounded-b-md"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort By Category */}
          <div className="relative">
            <label className="block text-xs font-medium text-gray-700 mb-2">Sort By Category</label>
            <button
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-left flex items-center justify-between hover:bg-gray-50"
            >
              <span>Select</span>
              <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {showCategoryDropdown && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
                {categoryOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setShowCategoryDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 first:rounded-t-md last:rounded-b-md"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
