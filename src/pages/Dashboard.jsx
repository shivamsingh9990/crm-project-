import { useState } from "react";

export default function Dashboard() {
  const [expandedRow, setExpandedRow] = useState(0);

  // Sample data
  const coldLeads = [
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", referred: "Employee 24899" },
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", referred: "Driver 24899" },
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", referred: "CRM 24899" },
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", referred: "Dealer 24899" },
  ];

  const serviceRequests = [
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", serviceType: "Battery" },
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", serviceType: "Charger" },
  ];

  const hotLeads = [
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", employee: "Vignesh 24899", stage: "KYC Verification" },
    { name: "Samson Raju", phone: "+91 9876543210", location: "Bubhaneshwar Odisha", employee: "Vignesh 24899", stage: "KYC Verification" },
  ];

  const nbfcData = [
    { name: "NBFC 1", approved: 85, rejected: 35 },
    { name: "NBFC 2", approved: 70, rejected: 30 },
    { name: "NBFC 3", approved: 60, rejected: 40 },
    { name: "NBFC 4", approved: 50, rejected: 50 },
  ];

  const stages = [
    { name: "Registration", status: "completed" },
    { name: "KYC Verified", status: "completed" },
    { name: "Product assigned", status: "pending" },
    { name: "Down payment", status: "pending" },
    { name: "Physical Verification", status: "pending" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Current Month</label>
          <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
            <option>January 2024</option>
            <option>February 2024</option>
            <option>March 2024</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">From Date</label>
          <input
            type="date"
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <label className="text-sm font-medium text-gray-700">To Date</label>
          <input
            type="date"
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {/* Total Drivers */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Drivers</h3>
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-red-600 mb-3">120</div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Onboarded</span>
              <span className="font-semibold text-red-600">94</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">New</span>
              <span className="font-semibold text-red-600">06</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">In-Process</span>
              <span className="font-semibold text-red-600">20</span>
            </div>
          </div>
        </div>

        {/* Total Dealers */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Dealers</h3>
            <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
              <svg className="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-600 mb-3">050</div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Onboarded</span>
              <span className="font-semibold text-orange-600">24</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">New</span>
              <span className="font-semibold text-orange-600">06</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">In-Process</span>
              <span className="font-semibold text-orange-600">20</span>
            </div>
          </div>
        </div>

        {/* Total NBFC'S */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total NBFC'S</h3>
            <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
              <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-purple-600 mb-3">010</div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Onboarded</span>
              <span className="font-semibold text-purple-600">05</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">New</span>
              <span className="font-semibold text-purple-600">02</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">In-Process</span>
              <span className="font-semibold text-purple-600">03</span>
            </div>
          </div>
        </div>

        {/* Total OEM'S */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total OEM'S</h3>
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
              <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-blue-600 mb-3">010</div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Onboarded</span>
              <span className="font-semibold text-blue-600">07</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">New</span>
              <span className="font-semibold text-blue-600">01</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">In-Process</span>
              <span className="font-semibold text-blue-600">02</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-2 gap-4">
        {/* Cold Leads Table */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Cold Leads (6)</h3>
            <div className="flex items-center gap-2">
              <select className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none">
                <option>Driver</option>
              </select>
              <button className="p-2 hover:bg-gray-100 rounded">
                <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-green-600 text-white">
                  <th className="px-4 py-3 text-left text-sm font-medium">Driver Details</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Referred</th>
                </tr>
              </thead>
              <tbody>
                {coldLeads.map((lead, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                        <div>
                          <div className="text-sm font-medium text-gray-800">{lead.name}</div>
                          <div className="text-xs text-gray-500">{lead.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{lead.location}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{lead.referred}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Service Requests & EMI Trends */}
        <div className="space-y-4">
          {/* Service Requests Table */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Service Requests (6)</h3>
              <div className="flex items-center gap-2">
                <select className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none">
                  <option>Driver</option>
                </select>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-green-600 text-white">
                    <th className="px-4 py-3 text-left text-sm font-medium">Driver Details</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Service Type</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceRequests.map((request, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                          <div>
                            <div className="text-sm font-medium text-gray-800">{request.name}</div>
                            <div className="text-xs text-gray-500">{request.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{request.location}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{request.serviceType}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* EMI Trends Donut Chart */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">EMI Trends (Days)</h3>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative">
                <svg width="200" height="200" className="transform -rotate-90">
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="20"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="20"
                    strokeDasharray={`${(80 / 120) * 502.65} 502.65`}
                    strokeLinecap="round"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="20"
                    strokeDasharray={`${(40 / 120) * 502.65} 502.65`}
                    strokeDashoffset={`-${(80 / 120) * 502.65}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">120</div>
                    <div className="text-sm text-gray-600">Total Drivers</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-gray-600">Paid</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <span className="text-sm text-gray-600">Not Paid</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-4">
        {/* Hot Leads Table */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Hot leads (6)</h3>
            <div className="flex items-center gap-2">
              <select className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none">
                <option>Driver</option>
              </select>
              <select className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none">
                <option>Stage</option>
              </select>
              <button className="p-2 hover:bg-gray-100 rounded">
                <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-green-600 text-white">
                  <th className="px-4 py-3 text-left text-sm font-medium">Driver Details</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Employee Assign</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Stage</th>
                </tr>
              </thead>
              <tbody>
                {hotLeads.map((lead, index) => (
                  <>
                    <tr
                      key={index}
                      className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                      onClick={() => setExpandedRow(expandedRow === index ? null : index)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                          <div>
                            <div className="text-sm font-medium text-gray-800">{lead.name}</div>
                            <div className="text-xs text-gray-500">{lead.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{lead.location}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{lead.employee}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 rounded">
                          {lead.stage}
                        </span>
                      </td>
                    </tr>
                    {expandedRow === index && (
                      <tr>
                        <td colSpan={4} className="px-4 py-4 bg-gray-50">
                          <div className="space-y-3">
                            <div className="text-sm text-gray-600 mb-2">Awaiting KYC Verification</div>
                            <div className="flex items-center gap-4">
                              {stages.map((stage, stageIndex) => (
                                <div key={stageIndex} className="flex items-center gap-2">
                                  <div className="flex flex-col items-center">
                                    {stage.status === "completed" ? (
                                      <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                                        <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                      </div>
                                    ) : (
                                      <div className="h-8 w-8 rounded-full bg-yellow-500 flex items-center justify-center">
                                        <div className="h-3 w-3 rounded-full bg-white"></div>
                                      </div>
                                    )}
                                    <div className="text-xs text-gray-600 mt-1 text-center">{stage.name}</div>
                                  </div>
                                  {stageIndex < stages.length - 1 && (
                                    <div className={`h-1 w-16 ${stage.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}></div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tag NBFC'S Bar Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Tag NBFC'S</h3>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded">
                <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="space-y-4">
            {nbfcData.map((nbfc, index) => {
              const total = nbfc.approved + nbfc.rejected;
              const approvedPercent = (nbfc.approved / total) * 100;
              const rejectedPercent = (nbfc.rejected / total) * 100;
              
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{nbfc.name}</span>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-red-600">{nbfc.rejected} Rejected</span>
                      <span className="text-blue-600">{nbfc.approved} Approved</span>
                    </div>
                  </div>
                  <div className="flex h-8 rounded overflow-hidden">
                    <div
                      className="bg-red-500 flex items-center justify-end pr-2"
                      style={{ width: `${rejectedPercent}%` }}
                    >
                      {rejectedPercent > 10 && (
                        <span className="text-white text-xs font-medium">{nbfc.rejected}</span>
                      )}
                    </div>
                    <div
                      className="bg-blue-500 flex items-center pl-2"
                      style={{ width: `${approvedPercent}%` }}
                    >
                      {approvedPercent > 10 && (
                        <span className="text-white text-xs font-medium">{nbfc.approved}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500"></div>
              <span className="text-sm text-gray-600">Approved</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
              <span className="text-sm text-gray-600">Rejected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
