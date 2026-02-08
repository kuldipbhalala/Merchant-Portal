import React from 'react';
import { ChevronRight } from 'lucide-react';

const TabSelector = ({ tabs, activeTab, onTabChange }) => {
    return (
        <div className="my-5 px-6 pt-4 flex items-center justify-between">
            <div className="flex border-2 bg-[#F4F1F1] rounded-2xl py-1 px-1 border-[#E9E2E2] gap-2">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => onTabChange(tab)}
                        className={`px-6 py-3 font-semibold text-base rounded-2xl transition-colors ${
                            activeTab === tab
                                ? 'bg-[#1B1B1B] text-white'
                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 pb-2">
                View All Shipment
                <ChevronRight size={16} />
            </button>
        </div>
    );
};

export default TabSelector;