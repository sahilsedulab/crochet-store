import { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
    slug: 'products',
    admin: { useAsTitle: 'name' },
    fields: [
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Basic Info',
                    fields: [
                        { name: 'name', type: 'text', required: true },
                        { name: 'description', type: 'textarea', required: true },
                        { name: 'price', type: 'number', required: true, min: 0 },
                        { name: 'category', type: 'select', options: ['Wearables', 'Home Decor', 'Amigurumi'] },
                    ],
                },
                {
                    label: 'Crochet Details',
                    fields: [
                        { name: 'yarnType', type: 'text' },
                        { name: 'isCustomizable', type: 'checkbox', defaultValue: false },
                        { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, required: true },
                    ],
                },
            ],
        },
    ],
}