
export const STATS_DATA = [
    {
        id: 1,
        label: 'Total Shipments',
        value: '15,284',
        iconName: 'TotalShipmentsIcon'
    },
    {
        id: 2,
        label: 'Total Pickup',
        value: '8,542',
        iconName: 'TotalPickup'
    },
    {
        id: 3,
        label: 'Pickup Revenue',
        value: '$33.75',
        iconName: 'money'
    },
    {
        id: 4,
        label: 'Shipment Revenue',
        value: '$53,966',
        iconName: 'wallet'
    }
];

export const STATUS_COLORS = {
    'Created': 'bg-blue-600 text-white',
    'In Transit': 'bg-orange-600 text-white',
    'Pending': 'bg-yellow-500 text-white',
    'Exception': 'bg-red-600 text-white',
    'Delivered': 'bg-green-600 text-white'
};

export const INVOICE_COLORS = {
    'Pending': 'bg-yellow-500 text-white',
    'Paid': 'bg-green-600 text-white'
};

export const MOCK_SHIPMENTS = [
    {
        orderId: 'MIL008879',
        date: '24 Nov 2025',
        sender: 'John Doe',
        receiver: 'Johnson Brown',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Created',
        driver: 'Million Diver',
        cost: '98.25',
        invoice: 'Pending'
    },
    {
        orderId: 'MIL008878',
        date: '24 Nov 2025',
        sender: 'Chris Johnson',
        receiver: 'Taylor Johnson',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Created',
        driver: 'Million Diver',
        cost: '114.25',
        invoice: 'Pending'
    },
    {
        orderId: 'MIL008877',
        date: '23 Nov 2025',
        sender: 'Alex Turner',
        receiver: 'Alexandra Smith',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'In Transit',
        driver: 'Million Diver',
        cost: '9.25',
        invoice: 'Paid'
    },
    {
        orderId: 'MIL008876',
        date: '23 Nov 2025',
        sender: 'Chris Johnson',
        receiver: 'Jordan Williams',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Pending',
        driver: 'Million Diver',
        cost: '40.25',
        invoice: 'Pending'
    },
    {
        orderId: 'MIL008875',
        date: '23 Nov 2025',
        sender: 'John Doe',
        receiver: 'Morgan Davis',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Exception',
        driver: 'Million Diver',
        cost: '20.25',
        invoice: 'Pending'
    },
    {
        orderId: 'MIL008874',
        date: '22 Nov 2025',
        sender: 'Emma Brown',
        receiver: 'Isabella Johnson',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Created',
        driver: 'Million Diver',
        cost: '65.75',
        invoice: 'Pending'
    },
    {
        orderId: 'MIL008873',
        date: '22 Nov 2025',
        sender: 'Michael Smith',
        receiver: 'Sophia Lee',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'In Transit',
        driver: 'Million Diver',
        cost: '30.50',
        invoice: 'Paid'
    },
    {
        orderId: 'MIL008872',
        date: '21 Nov 2025',
        sender: 'Liam Johnson',
        receiver: 'Ava Martinez',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Created',
        driver: 'Million Diver',
        cost: '88.00',
        invoice: 'Pending'
    },
    {
        orderId: 'MIL008871',
        date: '21 Nov 2025',
        sender: 'Olivia Wilson',
        receiver: 'Ethan Brown',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Pending',
        driver: 'Million Diver',
        cost: '12.75',
        invoice: 'Pending'
    },
    {
        orderId: 'MIL008870',
        date: '21 Nov 2025',
        sender: 'John Doe',
        receiver: 'Johnson Brown',
        origin: 'Canada-MISSISSAUGA',
        destination: 'Canada-Calgary',
        payment: 'Billing',
        status: 'Delivered',
        driver: 'Million Diver',
        cost: '98.25',
        invoice: 'Paid'
    }
];

export const TAB_OPTIONS = ['Shipment', 'Pick Up'];