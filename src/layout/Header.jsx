import React from 'react';
import plusHeader from "../assets/images/icons/plusHeader.svg";
import NotificationHeader from "../assets/images/icons/NotificationHeader.svg";
import ProfileHeader from "../assets/images/backgrounds/ProfileHeader.svg";
import UpHeader from "../assets/images/icons/UpHeader.svg";

const Header = () => {
    return (
        <header className="bg-white border-b border-gray-200 px-6 py-3">
            <div className="flex items-center justify-between">
                {/* Left side - Dashboard title */}
                <div>
                    <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
                </div>

                {/* Right side - Actions and user info */}
                <div className="flex items-center gap-3">
                    {/* Add button */}
                    <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors">
                        <img src={plusHeader} alt="Add" />
                    </button>

                    {/* Notification button */}
                    <button className="text-gray-700 p-2 rounded-lg transition-colors">
                        <img src={NotificationHeader} alt="Notifications" />
                    </button>

                    {/* Language selector */}
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1">
                        EN
                        <img src={UpHeader} alt="Dropdown" />
                    </button>

                    {/* User profile */}
                    <button className="flex items-center gap-2 hover:bg-gray-50 p-1 rounded-lg transition-colors">
                        <img
                            src={ProfileHeader}
                            alt="Alex Morgan"
                            className="w-9 h-9 rounded-full"
                        />
                        <div className="text-left hidden sm:block">
                            <div className="text-sm font-medium text-gray-900">Alex Morgan</div>
                            <div className="text-xs text-gray-500">alexmorgan@million.co</div>
                        </div>
                        <svg className="w-4 h-4 text-gray-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;