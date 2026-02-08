import Sidebar from "./Sidebar.jsx";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import { useState } from "react";

const MainLayout = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

            {/* Right Side */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <Header />

                {/* Dynamic Content */}
                <main className="flex-1 overflow-auto bg-gray-50">
                    <div>
                        <Outlet context={{ isCollapsed }} />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;