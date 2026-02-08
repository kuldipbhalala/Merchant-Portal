import React from 'react';

const ShipmentTable = ({ shipments, getStatusColor, getInvoiceColor }) => {
    const tableHeaders = [
        'Order ID',
        'Date',
        'Sender',
        'Receiver',
        'Origin',
        'Destination',
        'Payment',
        'Status',
        'Driver',
        'Cost(CAD)',
        'Invoice'
    ];

    return (
        <div className="mx-5 rounded-t-2xl overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="bg-[#E9E2E2] border-b border-gray-200">
                        {tableHeaders.map((header) => (
                            <th
                                key={header}
                                className="px-6 py-3 text-left text-base font-medium text-[#1B1B1B]"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {shipments.map((shipment) => (
                        <tr key={shipment.orderId} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                                    {shipment.orderId}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.date}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.sender}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.receiver}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.origin}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.destination}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.payment}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span
                                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                                        shipment.status
                                    )}`}
                                >
                                    {shipment.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.driver}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {shipment.cost}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span
                                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getInvoiceColor(
                                        shipment.invoice
                                    )}`}
                                >
                                    {shipment.invoice}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ShipmentTable;