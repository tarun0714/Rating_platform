const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seedStores() {
    console.log('🏪 Seeding stores...');

    const stores = [
        { name: 'Premium Electronics Store Best Buy Shop', email: 'electronics@store.com', address: '100 Tech Plaza, Silicon Valley, CA 94000' },
        { name: 'Gourmet Food Market Fresh Produce Store', email: 'foodmarket@store.com', address: '200 Market Street, Food District, NY 10002' },
        { name: 'Fashion Boutique Clothing Accessories Shop', email: 'fashion@store.com', address: '300 Fashion Avenue, Style District, LA 90002' },
        { name: 'Bookstore Library Reading Materials Shop', email: 'books@store.com', address: '400 Library Lane, Education Area, IL 60602' },
        { name: 'Sports Equipment Store Fitness Gear Shop', email: 'sports@store.com', address: '500 Athletic Boulevard, Sports Zone, TX 77002' },
        { name: 'Home Decor Furniture Interior Design Shop', email: 'homedecor@store.com', address: '600 Design Street, Home District, FL 33001' },
        { name: 'Coffee Shop Cafe Beverage Restaurant Store', email: 'coffee@store.com', address: '700 Brew Avenue, Coffee Corner, WA 98101' },
        { name: 'Pet Store Animal Supplies Pet Care Shop', email: 'pets@store.com', address: '800 Pet Lane, Animal District, OR 97201' },
    ];

    for (const storeData of stores) {
        try {
            const store = await prisma.store.upsert({
                where: { email: storeData.email },
                update: {},
                create: storeData,
            });
            console.log(`✅ ${store.name}`);
        } catch (error) {
            console.log(`⚠️  ${storeData.name}: ${error.message}`);
        }
    }

    console.log('✅ Stores seeded!');
}

seedStores()
    .catch(console.error)
    .finally(() => prisma.$disconnect());

