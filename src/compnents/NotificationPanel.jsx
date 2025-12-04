import { useState } from "react";

export default function NotificationPanel({ isOpen, onClose }) {
  // Sample notification data
  const notifications = [
    {
      id: 1,
      type: "lead",
      title: "New Lead created",
      message: "Samson Raju created the new driver lead Surya",
      time: "5min ago",
      date: "Today",
    },
    {
      id: 2,
      type: "service",
      title: "New Service Request",
      message: "Samson Raju raised the service request for Battery",
      time: "5min ago",
      date: "Today",
    },
    {
      id: 3,
      type: "lead",
      title: "New Lead created",
      message: "Samson Raju created the new driver lead Surya",
      time: "17hours ago",
      date: "14 May",
    },
    {
      id: 4,
      type: "service",
      title: "New Service Request",
      message: "Samson Raju raised the service request for Battery",
      time: "17hours ago",
      date: "14 May",
    },
  ];

  // Group notifications by date
  const groupedNotifications = notifications.reduce((acc, notification) => {
    const date = notification.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(notification);
    return acc;
  }, {});

  const unreadCount = notifications.length;

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} />

      {/* Slide-out Panel */}
      <div className="fixed right-0 top-0 h-full w-[400px] bg-white shadow-lg z-50 overflow-y-auto">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Notification - {unreadCount}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 font-bold text-xl"
            >
              ✕
            </button>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {Object.entries(groupedNotifications).map(([date, dateNotifications]) => (
              <div key={date} className="border-b border-gray-100">
                {/* Date Header */}
                <div className="px-6 py-3 bg-gray-50">
                  <h3 className="text-sm font-medium text-gray-700">{date}</h3>
                </div>

                {/* Notifications for this date */}
                {dateNotifications.map((notification, index) => (
                  <div
                    key={notification.id}
                    className={`px-6 py-4 border-b border-gray-100 hover:bg-gray-50 transition ${
                      index === dateNotifications.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className="flex-shrink-0 mt-1">
                        {notification.type === "lead" ? (
                          <svg
                            className="h-5 w-5 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                        ) : (
                          <div className="h-5 w-5 rounded-full bg-orange-100 flex items-center justify-center">
                            <svg
                              className="h-3 w-3 text-orange-600"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-800">
                              {notification.title}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 mt-2">
                              {notification.time}
                            </p>
                          </div>

                          {/* External Link Icon */}
                          <button className="flex-shrink-0 mt-1 text-gray-400 hover:text-gray-600 transition">
                            <svg
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

