import React from 'react';

const StatsCard = ({ icon, label, value }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <img src={icon} alt={label} />
            </div>
            <p className="text-sm text-[#6A7282] font-medium mb-1">{label}</p>
            <p className="text-3xl font-sfpro font-medium text-gray-900">{value}</p>
        </div>
    );
};

export default StatsCard;