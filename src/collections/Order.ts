import { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
    slug: 'orders',
    admin: {
        useAsTitle: 'customerEmail',
        defaultColumns: ['customerEmail', 'totalAmount', 'orderStatus', 'createdAt'],
    },
    access: {
        read: () => true, // We'll restrict this later for security
        create: () => true,
    },
    fields: [
        {
            name: 'customerEmail',
            type: 'email',
            required: true,
        },
        {
            name: 'orderStatus',
            type: 'select',
            defaultValue: 'queued',
            options: [
                { label: 'Queued', value: 'queued' },
                { label: 'In-Making', value: 'making' },
                { label: 'Shipped', value: 'shipped' },
                { label: 'Delivered', value: 'delivered' },
            ],
        },
        {
            name: 'paymentStatus',
            type: 'select',
            defaultValue: 'pending',
            options: [
                { label: 'Pending', value: 'pending' },
                { label: 'Verifying', value: 'verifying' },
                { label: 'Paid', value: 'paid' },
            ],
        },
        {
            name: 'totalAmount',
            type: 'number',
            required: true,
        },
        {
            name: 'transactionId',
            type: 'text',
            admin: { description: 'UPI Ref No or Gateway ID' },
        },
    ],
}