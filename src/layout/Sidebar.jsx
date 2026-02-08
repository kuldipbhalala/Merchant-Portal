import React, { useState } from 'react';
import DashboardIcon from "../assets/images/backgrounds/DashboardIcon.svg";
import collabsmenu from "../assets/images/icons/collabs-menu.svg";
import FSAIcon from "../assets/images/icons/FSAIcon.svg";
import Shipments from "../assets/images/icons/Shipments.svg";
import Shipment from "../assets/images/icons/Shipment.svg";
import open from "../assets/images/icons/open.svg";
import Pickup from "../assets/images/icons/Pickup.svg";
import UsersList from "../assets/images/icons/UsersList.svg";
import Teams from "../assets/images/icons/Teams.svg";
import PlusDashboard from "../assets/images/icons/PlusDashboard.svg";
import AddressBook from "../assets/images/icons/AddressBook.svg";
import ProductCatalogue from "../assets/images/icons/ProductCatalogue.svg";
import General from "../assets/images/icons/General.svg";
import Logout from "../assets/images/icons/Logout.svg";
import UpArrow from "../assets/images/icons/UpArrow.svg";
import DashboardBlack from "../assets/images/icons/DashboardBlack.svg";
import DashboardWhite from "../assets/images/icons/DashboardWhite.svg";
import { ChevronRight } from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {

    const [openMenus, setOpenMenus] = useState({
        shipments: false,
        fsa: false,
        pickup: false,
        usersList: false,
        teams: false
    });

    const toggleMenu = (menu) => {
        setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
    };

    return (
        <div className={`${isCollapsed ? 'w-20' : 'w-66'} h-screen flex flex-col bg-[#000C20] text-white transition-all duration-300`}>
            <div className='flex justify-between items-center py-3 px-4 border-b border-gray-800 flex-shrink-0'>
                {!isCollapsed && <img src={DashboardIcon} alt="Dashboard" className='w-38 h-12' />}
                <img
                    src={isCollapsed ? open : collabsmenu}
                    alt="Toggle Menu"
                    className='w-6 h-6 cursor-pointer'
                    onClick={() => setIsCollapsed(!isCollapsed)}
                />
            </div>

            <div className='flex-1 overflow-y-auto scrollbar-custom'>
                <div className={`mx-3 mt-4 mb-3 ${isCollapsed && 'mx-2'}`}>
                    <div className={`flex items-center ${isCollapsed ? 'justify-center px-3 py-2.5' : 'gap-3 bg-white text-black px-4 py-3'} rounded-lg cursor-pointer`}>
                        {isCollapsed ? (
                            <img src={DashboardWhite} alt="Dashboard" className='w-6 h-6' />
                        ) : (
                            <img src={DashboardBlack} alt="Dashboard" className='w-6 h-6' />
                        )}
                        {!isCollapsed && <span className='font-medium'>Dashboard</span>}
                    </div>
                </div>

                <div className={`${isCollapsed ? 'px-2' : 'px-4'} pt-4`}>
                    {!isCollapsed && <h3 className='text-gray-400 text-xs font-semibold mb-3'>MANAGEMENT</h3>}

                    <div className='mb-2'>
                        <div
                            className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}
                            onClick={() => !isCollapsed && toggleMenu('shipments')}
                        >
                            <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
                                <img src={Shipments} alt="Shipments" className='w-5 h-5' />
                                {!isCollapsed && <span>Shipments</span>}
                            </div>
                            {!isCollapsed && <img src={UpArrow} alt="Toggle" />}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div
                            className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}
                            onClick={() => !isCollapsed && toggleMenu('fsa')}
                        >
                            <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
                                <img src={FSAIcon} alt="FSA" className='w-5 h-5' />
                                {!isCollapsed && <span>FSA</span>}
                            </div>
                            {!isCollapsed && <ChevronRight size={16} />}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 bg-[#0D1B2E] hover:bg-gray-800 rounded cursor-pointer`}>
                            <img src={Pickup} alt="Pickup" className='w-5 h-5' />
                            {!isCollapsed && <span>Pickup</span>}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div
                            className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}
                            onClick={() => !isCollapsed && toggleMenu('usersList')}
                        >
                            <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
                                <img src={UsersList} alt="Users List" className='w-5 h-5' />
                                {!isCollapsed && <span>Users List</span>}
                            </div>
                            {!isCollapsed && <ChevronRight size={16} />}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div
                            className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}
                            onClick={() => !isCollapsed && toggleMenu('teams')}
                        >
                            <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
                                <img src={Teams} alt="Teams" className='w-5 h-5' />
                                {!isCollapsed && <span>Teams</span>}
                            </div>
                            {!isCollapsed && <ChevronRight size={16} />}
                        </div>
                    </div>
                </div>

                <div className={`${isCollapsed ? 'px-2' : 'px-4'} pt-4`}>
                    {!isCollapsed ? (
                        <div className='flex items-center gap-2 mb-3'>
                            <h3 className='text-white text-xs font-semibold'>MILLION</h3>
                            <span className='bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded'>PLUS</span>
                        </div>
                    ) : (
                        <div className='flex justify-center mb-3'>
                            <span className='bg-yellow-500 text-black text-xs font-bold px-1.5 py-0.5 rounded'>PLUS</span>
                        </div>
                    )}

                    <div className='mb-2'>
                        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}>
                            <img src={PlusDashboard} alt="Plus Dashboard" className='w-5 h-5' />
                            {!isCollapsed && <span>Plus Dashboard</span>}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}>
                            <img src={Shipments} alt="Shipment" className='w-5 h-5' />
                            {!isCollapsed && <span>Shipment</span>}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}>
                            <img src={AddressBook} alt="Address Book" className='w-5 h-5' />
                            {!isCollapsed && <span>Address Book</span>}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}>
                            <img src={ProductCatalogue} alt="Product Catalogue" className='w-5 h-5' />
                            {!isCollapsed && <span>Product Catalogue</span>}
                        </div>
                    </div>
                </div>

                <div className={`${isCollapsed ? 'px-2' : 'px-4'} pt-4 pb-4`}>
                    {!isCollapsed && <h3 className='text-gray-400 text-xs font-semibold mb-3'>SETTINGS</h3>}

                    <div className='mb-2'>
                        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}>
                            <img src={Shipment} alt="Shipment" className='w-5 h-5' />
                            {!isCollapsed && <span>Shipment</span>}
                        </div>
                    </div>

                    <div className='mb-2'>
                        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 hover:bg-gray-800 rounded cursor-pointer`}>
                            <img src={General} alt="General" className='w-5 h-5' />
                            {!isCollapsed && <span>General</span>}
                        </div>
                    </div>
                </div>
            </div>

            <div className='border-t border-gray-800 flex-shrink-0'>
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-4 hover:bg-gray-800 cursor-pointer`}>
                    <img src={Logout} alt="Logout" className='w-5 h-5' />
                    {!isCollapsed && <span>Logout</span>}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;