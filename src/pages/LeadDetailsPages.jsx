import React from "react";
import { Link, useNavigate } from "react-router";

export default function LeadDetailsPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gray-100 p-5">
      
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-700 mb-4"
      >
        ← Back
      </button>

      {/* Top Card */}
      <div className="bg-white p-5 rounded-xl shadow-md">
        <div className="flex justify-between items-start">

          {/* Left: Photo + Basic Info */}
          <div className="flex gap-4">
            <img
              src="https://via.placeholder.com/80"
              className="w-20 h-20 rounded-lg object-cover"
            />

            <div>
              <h2 className="text-xl font-semibold">Mayank Agarwal</h2>
              <p className="text-sm text-gray-600">Male • 45 years</p>
              <p className="text-sm text-gray-600">+91 901 954 9547</p>
              <p className="text-xs bg-green-200 px-3 py-1 mt-1 inline-block rounded-md">
                New Lead
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-200 rounded-md">Not Interested</button>
            <button className="px-4 py-2 bg-yellow-400 rounded-md">Call Back</button>
            <button className="px-4 py-2 bg-green-500 text-white rounded-md">Assign</button>
          </div>
        </div>

        {/* Address */}
        <p className="text-sm text-gray-700 mt-4">
          Sai Sudha, 201, 2nd Street near high tech street, 3rd block new area KPHB, Hyderabad, Telangana - 500018.
        </p>
      </div>

      {/* Lead Journey Section */}
      <div className="bg-white p-6 mt-6 rounded-xl shadow-md">
        <h3 className="font-semibold mb-4">Lead Journey</h3>

        <div className="flex items-center justify-between">
          {["Registration", "Call Back", "Assign Employee", "TVR Verification", "Eligibility Check", "Downpayment"].map((step, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className={`w-6 h-6 rounded-full border-2 
                ${idx <= 1 ? "bg-green-500 border-green-500" : "border-yellow-500"}`}></div>
              <p className="text-xs text-gray-600 mt-1">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scores Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        {["Credit Score", "Voltt Score", "Risk Score"].map((title, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold mb-3">{title}</h4>
            <div className="w-24 h-24 border-4 border-gray-200 rounded-full flex items-center justify-center mx-auto">
              <span className="text-gray-500">N/A</span>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Information */}
      <div className="bg-white p-6 mt-6 rounded-xl shadow-md">
        <h3 className="font-semibold mb-4">Detailed Information</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <p><strong>Full Name:</strong> Mayank Agarwal</p>
          <p><strong>Contact:</strong> 987654321</p>
          <p><strong>Gender:</strong> Male</p>
          <p><strong>City:</strong> New Delhi</p>
          <p><strong>State:</strong> Delhi</p>
          <p><strong>Product:</strong> Battery</p>
          <p><strong>Business Segment:</strong> B2B</p>
        </div>
      </div>
    </div>
  );
}
