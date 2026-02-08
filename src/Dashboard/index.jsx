import React, { useState } from 'react';
import TotalShipmentsIcon from "../../assets/images/icons/TotalShipmentsIcon.svg";
import TotalPickup from "../../assets/images/icons/TotalPickup.svg";
import money from "../../assets/images/icons/money.svg";
import wallet from "../../assets/images/icons/wallet.svg";
import { useOutletContext } from 'react-router-dom';
import { STATS_DATA, STATUS_COLORS, INVOICE_COLORS, MOCK_SHIPMENTS, TAB_OPTIONS } from '../../constants/dashboardData';
import StatsCard from './StatsCard';
import TabSelector from './TabSelector';
import ShipmentTable from './ShipmentTable';

const Dashboard = () => {
    const { isCollapsed } = useOutletContext();
    const [activeTab, setActiveTab] = useState(TAB_OPTIONS[0]);

    const iconMap = {
        TotalShipmentsIcon,
        TotalPickup,
        money,
        wallet
    };

    const getStatusColor = (status) => STATUS_COLORS[status] || 'bg-gray-500 text-white';
    const getInvoiceColor = (invoice) => INVOICE_COLORS[invoice] || 'bg-gray-500 text-white';

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="p-6 bg-[#F4F1F1]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {STATS_DATA.map((stat) => (
                        <StatsCard
                            key={stat.id}
                            icon={iconMap[stat.iconName]}
                            label={stat.label}
                            value={stat.value}
                        />
                    ))}
                </div>

                <div className="bg-white rounded-2xl shadow-sm">
                    <TabSelector
                        tabs={TAB_OPTIONS}
                        activeTab={activeTab}
                        onTabChange={handleTabChange}
                    />

                    <ShipmentTable
                        shipments={MOCK_SHIPMENTS}
                        getStatusColor={getStatusColor}
                        getInvoiceColor={getInvoiceColor}
                    />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
```

---

## **Step 2 Complete! ✅**

**Benefits:**
- ✅ Code modular hai
- ✅ Each component has single responsibility
- ✅ Reusable components
- ✅ Easy to test
- ✅ Easy to maintain

**File Structure ab yeh hai:**
```
src/
├── components/
│   └── Dashboard/
│       ├── index.jsx (103 lines → 50 lines)
│       ├── StatsCard.jsx (14 lines)
│       ├── TabSelector.jsx (32 lines)
│       └── ShipmentTable.jsx (87 lines)
└── constants/
    └── dashboardData.js