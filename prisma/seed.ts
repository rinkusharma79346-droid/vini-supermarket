import { db } from '../src/lib/db'

async function main() {
  await db.orderItem.deleteMany()
  await db.order.deleteMany()
  await db.product.deleteMany()
  await db.category.deleteMany()

  const fruits = await db.category.create({
    data: { name: 'Fruits & Veggies', slug: 'fruits-veggies', emoji: '🥬', color: '#00C853', description: 'Fresh organic produce', sortOrder: 1 },
  })
  const dairy = await db.category.create({
    data: { name: 'Dairy & Ghee', slug: 'dairy-ghee', emoji: '🥛', color: '#FF6D00', description: 'Milk, ghee, butter & more', sortOrder: 2 },
  })
  const snacks = await db.category.create({
    data: { name: 'Snacks & Drinks', slug: 'snacks-drinks', emoji: '🍿', color: '#FFD600', description: 'Chips, biscuits, beverages', sortOrder: 3 },
  })
  const pantry = await db.category.create({
    data: { name: 'Atta & Rice', slug: 'atta-rice', emoji: '🌾', color: '#8D6E63', description: 'Flour, rice, dal & staples', sortOrder: 4 },
  })
  const meat = await db.category.create({
    data: { name: 'Meat & Eggs', slug: 'meat-eggs', emoji: '🍗', color: '#D50000', description: 'Fresh chicken, mutton & eggs', sortOrder: 5 },
  })
  const personal = await db.category.create({
    data: { name: 'Personal Care', slug: 'personal-care', emoji: '✨', color: '#AA00FF', description: 'Soap, shampoo & wellness', sortOrder: 6 },
  })
  const household = await db.category.create({
    data: { name: 'Home & Clean', slug: 'home-clean', emoji: '🧹', color: '#00BFA5', description: 'Cleaning & household essentials', sortOrder: 7 },
  })
  const organic = await db.category.create({
    data: { name: 'Organic Essentials', slug: 'organic-essentials', emoji: '🌿', color: '#2E7D32', description: '100% certified organic', sortOrder: 8 },
  })

  const allProducts = [
    // Fruits & Veggies
    { name: 'Fresh Organic Apples', slug: 'fresh-organic-apples', description: 'Hand-picked Kinnauri apples, crisp and sweet', price: 189, originalPrice: 249, emoji: '🍎', unit: '1 kg', categoryId: fruits.id, isFeatured: true, isOnSale: true, rating: 4.7, reviewCount: 324, tags: 'organic,fresh,bestseller' },
    { name: 'Banana Bundle', slug: 'banana-bundle', description: 'Farm-fresh yellow bananas', price: 49, originalPrice: 65, emoji: '🍌', unit: '1 dozen', categoryId: fruits.id, isFeatured: false, isOnSale: true, rating: 4.5, reviewCount: 218, tags: 'fresh,daily' },
    { name: 'Fresh Spinach', slug: 'fresh-spinach', description: 'Organic palak, farm-fresh daily', price: 35, originalPrice: 50, emoji: '🥬', unit: '250g', categoryId: fruits.id, isFeatured: false, isOnSale: true, rating: 4.3, reviewCount: 89, tags: 'organic,green' },
    { name: 'Tomatoes', slug: 'tomatoes', description: 'Ripe red tomatoes from local farms', price: 40, emoji: '🍅', unit: '1 kg', categoryId: fruits.id, isFeatured: false, isOnSale: false, rating: 4.1, reviewCount: 156, tags: 'fresh,cooking' },
    { name: 'Alphonso Mangoes', slug: 'alphonso-mangoes', description: 'Premium Ratnagiri Alphonso mangoes', price: 399, originalPrice: 499, emoji: '🥭', unit: '1 kg', categoryId: fruits.id, isFeatured: true, isOnSale: true, rating: 4.9, reviewCount: 412, tags: 'premium,seasonal' },
    { name: 'Green Capsicum', slug: 'green-capsicum', description: 'Crunchy green bell peppers', price: 55, emoji: '🫑', unit: '500g', categoryId: fruits.id, isFeatured: false, isOnSale: false, rating: 3.9, reviewCount: 67, tags: 'fresh,cooking' },
    { name: 'Fresh Coriander', slug: 'fresh-coriander', description: 'Aromatic dhaniya patta', price: 15, emoji: '🌿', unit: '1 bunch', categoryId: fruits.id, isFeatured: false, isOnSale: false, rating: 4.0, reviewCount: 234, tags: 'fresh,cooking,daily' },
    { name: 'Potato Fresh', slug: 'potato-fresh', description: 'Premium quality aloo', price: 35, emoji: '🥔', unit: '1 kg', categoryId: fruits.id, isFeatured: false, isOnSale: false, rating: 4.2, reviewCount: 456, tags: 'staple,fresh,daily' },
    { name: 'Onion', slug: 'onion', description: 'Fresh pyaz from Nasik', price: 38, emoji: '🧅', unit: '1 kg', categoryId: fruits.id, isFeatured: false, isOnSale: false, rating: 4.1, reviewCount: 389, tags: 'staple,fresh,daily' },

    // Dairy & Ghee
    { name: 'Amul Premium Ghee', slug: 'amul-premium-ghee', description: 'Pure cow ghee, made from fresh cream', price: 585, originalPrice: 650, emoji: '🧈', unit: '1 L', categoryId: dairy.id, isFeatured: true, isOnSale: true, rating: 4.8, reviewCount: 567, tags: 'premium,bestseller,amul' },
    { name: 'Amul Taaza Milk', slug: 'amul-taaza-milk', description: 'Toned milk, fresh daily delivery', price: 27, emoji: '🥛', unit: '500ml', categoryId: dairy.id, isFeatured: false, isOnSale: false, rating: 4.5, reviewCount: 892, tags: 'daily,fresh,essential' },
    { name: 'Mother Dairy Curd', slug: 'mother-dairy-curd', description: 'Thick creamy dahi, set fresh', price: 45, emoji: '🫙', unit: '400g', categoryId: dairy.id, isFeatured: false, isOnSale: false, rating: 4.4, reviewCount: 345, tags: 'daily,fresh' },
    { name: 'Amul Cheese Slices', slug: 'amul-cheese-slices', description: 'Processed cheese slices, 10 pack', price: 149, originalPrice: 175, emoji: '🧀', unit: '200g', categoryId: dairy.id, isFeatured: false, isOnSale: true, rating: 4.5, reviewCount: 234, tags: 'cheese,amul' },
    { name: 'Fresh Paneer', slug: 'fresh-paneer', description: 'Soft and fresh paneer block', price: 99, emoji: '🧀', unit: '200g', categoryId: dairy.id, isFeatured: true, isOnSale: false, rating: 4.6, reviewCount: 278, tags: 'fresh,protein' },
    { name: 'White Butter', slug: 'white-butter', description: 'Amul fresh white butter', price: 55, emoji: '🧈', unit: '100g', categoryId: dairy.id, isFeatured: false, isOnSale: false, rating: 4.3, reviewCount: 167, tags: 'fresh,amul' },

    // Snacks & Drinks
    { name: 'Lay\'s Classic Salted', slug: 'lays-classic-salted', description: 'India\'s favourite potato chips', price: 20, emoji: '🥔', unit: '52g', categoryId: snacks.id, isFeatured: false, isOnSale: false, rating: 4.2, reviewCount: 678, tags: 'chips,snack' },
    { name: 'Dark Fantasy', slug: 'dark-fantasy', description: 'Rich chocolate filled cookies', price: 40, originalPrice: 50, emoji: '🍪', unit: '75g', categoryId: snacks.id, isFeatured: false, isOnSale: true, rating: 4.6, reviewCount: 345, tags: 'cookies,chocolate' },
    { name: 'Coca-Cola', slug: 'coca-cola', description: 'Refreshing chilled cola', price: 40, emoji: '🥤', unit: '750ml', categoryId: snacks.id, isFeatured: false, isOnSale: false, rating: 4.0, reviewCount: 567, tags: 'cold drink,beverage' },
    { name: 'Maggi Noodles', slug: 'maggi-noodles', description: '2-Minute Masala Noodles, pack of 4', price: 52, emoji: '🍜', unit: '4 pack', categoryId: snacks.id, isFeatured: true, isOnSale: false, rating: 4.7, reviewCount: 890, tags: 'instant,bestseller' },
    { name: 'Britannia Bourbon', slug: 'britannia-bourbon', description: 'Chocolate cream biscuits', price: 30, emoji: '🍫', unit: '96g', categoryId: snacks.id, isFeatured: false, isOnSale: false, rating: 4.4, reviewCount: 432, tags: 'biscuit,chocolate' },
    { name: 'Paper Boat Aamras', slug: 'paper-boat-aamras', description: 'Traditional mango drink', price: 30, emoji: '🧃', unit: '200ml', categoryId: snacks.id, isFeatured: false, isOnSale: false, rating: 4.3, reviewCount: 189, tags: 'beverage,traditional' },
    { name: 'Haldiram Bhujia', slug: 'haldiram-bhujia', description: 'Classic Rajasthan bhujia', price: 85, emoji: '🥜', unit: '200g', categoryId: snacks.id, isFeatured: false, isOnSale: false, rating: 4.5, reviewCount: 345, tags: 'namkeen,haldiram' },

    // Atta & Rice
    { name: 'Ashirvaad Shudh Chakki Atta', slug: 'ashirvaad-atta', description: '100% whole wheat atta, 0% maida', price: 295, originalPrice: 345, emoji: '🌾', unit: '5 kg', categoryId: pantry.id, isFeatured: true, isOnSale: true, rating: 4.8, reviewCount: 723, tags: 'atta,staple,bestseller' },
    { name: 'India Gate Basmati Rice', slug: 'india-gate-basmati', description: 'Premium long grain basmati rice', price: 199, originalPrice: 235, emoji: '🍚', unit: '1 kg', categoryId: pantry.id, isFeatured: true, isOnSale: true, rating: 4.7, reviewCount: 456, tags: 'rice,premium,basmati' },
    { name: 'Tata Salt', slug: 'tata-salt', description: 'Desh ka namak, iodized', price: 25, emoji: '🧂', unit: '1 kg', categoryId: pantry.id, isFeatured: false, isOnSale: false, rating: 4.5, reviewCount: 567, tags: 'essential,staple' },
    { name: 'Toor Dal', slug: 'toor-dal', description: 'Premium quality arhar dal', price: 145, originalPrice: 170, emoji: '🫘', unit: '1 kg', categoryId: pantry.id, isFeatured: false, isOnSale: true, rating: 4.4, reviewCount: 345, tags: 'dal,staple,protein' },
    { name: 'Fortune Sunflower Oil', slug: 'fortune-sunflower-oil', description: 'Refined sunflower oil', price: 159, emoji: '🫗', unit: '1 L', categoryId: pantry.id, isFeatured: false, isOnSale: false, rating: 4.3, reviewCount: 234, tags: 'oil,cooking' },
    { name: 'MDH Chana Masala', slug: 'mdh-chana-masala', description: 'Authentic chana masala spice mix', price: 72, emoji: '🌶️', unit: '100g', categoryId: pantry.id, isFeatured: false, isOnSale: false, rating: 4.5, reviewCount: 189, tags: 'spice,mdh' },
    { name: 'Sugar', slug: 'sugar', description: 'Refined white sugar', price: 45, emoji: '🍬', unit: '1 kg', categoryId: pantry.id, isFeatured: false, isOnSale: false, rating: 4.0, reviewCount: 345, tags: 'essential,staple' },

    // Meat & Eggs
    { name: 'Farm Fresh Eggs', slug: 'farm-fresh-eggs', description: 'Country eggs, farm raised', price: 79, emoji: '🥚', unit: '12 pcs', categoryId: meat.id, isFeatured: true, isOnSale: false, rating: 4.6, reviewCount: 456, tags: 'daily,protein,fresh' },
    { name: 'Chicken Breast', slug: 'chicken-breast', description: 'Boneless skinless chicken breast', price: 249, originalPrice: 299, emoji: '🍗', unit: '500g', categoryId: meat.id, isFeatured: false, isOnSale: true, rating: 4.4, reviewCount: 234, tags: 'fresh,protein' },
    { name: 'Mutton Curry Cut', slug: 'mutton-curry-cut', description: 'Fresh mutton pieces for curry', price: 649, emoji: '🥩', unit: '500g', categoryId: meat.id, isFeatured: false, isOnSale: false, rating: 4.3, reviewCount: 98, tags: 'fresh,premium' },
    { name: 'Fish Rohu', slug: 'fish-rohu', description: 'Fresh Rohu fish pieces', price: 299, emoji: '🐟', unit: '500g', categoryId: meat.id, isFeatured: false, isOnSale: false, rating: 4.2, reviewCount: 78, tags: 'fresh,seafood' },

    // Personal Care
    { name: 'Dove Body Wash', slug: 'dove-body-wash', description: 'Deeply nourishing body wash', price: 225, originalPrice: 275, emoji: '🧴', unit: '250ml', categoryId: personal.id, isFeatured: true, isOnSale: true, rating: 4.6, reviewCount: 234, tags: 'premium,skincare' },
    { name: 'Colgate MaxFresh', slug: 'colgate-maxfresh', description: 'Pepper mint toothpaste', price: 99, emoji: '🪥', unit: '150g', categoryId: personal.id, isFeatured: false, isOnSale: false, rating: 4.3, reviewCount: 456, tags: 'dental,essential' },
    { name: 'Dettol Handwash', slug: 'dettol-handwash', description: 'Original germ protection', price: 59, emoji: '🧴', unit: '200ml', categoryId: personal.id, isFeatured: false, isOnSale: false, rating: 4.4, reviewCount: 345, tags: 'hygiene,essential' },
    { name: 'Clinic Plus Shampoo', slug: 'clinic-plus-shampoo', description: 'Strong & long hair shampoo', price: 145, originalPrice: 180, emoji: '🧴', unit: '340ml', categoryId: personal.id, isFeatured: false, isOnSale: true, rating: 4.2, reviewCount: 189, tags: 'haircare,daily' },

    // Home & Clean
    { name: 'Vim Dishwash Gel', slug: 'vim-dishwash-gel', description: 'Powerful grease cutting gel', price: 99, emoji: '🧽', unit: '500ml', categoryId: household.id, isFeatured: false, isOnSale: false, rating: 4.4, reviewCount: 345, tags: 'kitchen,cleaning' },
    { name: 'Surf Excel Matic', slug: 'surf-excel-matic', description: 'Front load washing powder', price: 345, originalPrice: 399, emoji: '🫧', unit: '2 kg', categoryId: household.id, isFeatured: false, isOnSale: true, rating: 4.5, reviewCount: 234, tags: 'laundry,cleaning' },
    { name: 'Harpic Toilet Cleaner', slug: 'harpic-toilet-cleaner', description: 'Original disinfectant cleaner', price: 89, emoji: '🚽', unit: '500ml', categoryId: household.id, isFeatured: false, isOnSale: false, rating: 4.3, reviewCount: 189, tags: 'bathroom,cleaning' },
    { name: 'Colin Glass Cleaner', slug: 'colin-glass-cleaner', description: 'Streak-free glass & surface cleaner', price: 110, emoji: '✨', unit: '500ml', categoryId: household.id, isFeatured: false, isOnSale: false, rating: 4.1, reviewCount: 145, tags: 'cleaning,glass' },

    // Organic Essentials
    { name: 'Organic Honey', slug: 'organic-honey', description: 'Pure raw organic forest honey', price: 349, originalPrice: 425, emoji: '🍯', unit: '500g', categoryId: organic.id, isFeatured: true, isOnSale: true, rating: 4.7, reviewCount: 189, tags: 'organic,premium,health' },
    { name: 'Organic Jaggery', slug: 'organic-jaggery', description: 'Pure chemical-free gur', price: 89, emoji: '🟤', unit: '500g', categoryId: organic.id, isFeatured: false, isOnSale: false, rating: 4.4, reviewCount: 123, tags: 'organic,natural' },
    { name: 'Organic Turmeric', slug: 'organic-turmeric', description: 'Lakadong haldi, highest curcumin', price: 199, originalPrice: 249, emoji: '🌟', unit: '200g', categoryId: organic.id, isFeatured: false, isOnSale: true, rating: 4.6, reviewCount: 156, tags: 'organic,spice,health' },
    { name: 'Cold Pressed Mustard Oil', slug: 'cold-pressed-mustard-oil', description: 'Traditional kachi ghani sarso oil', price: 225, emoji: '🫗', unit: '1 L', categoryId: organic.id, isFeatured: true, isOnSale: false, rating: 4.5, reviewCount: 234, tags: 'organic,oil,traditional' },
  ]

  for (const product of allProducts) {
    await db.product.create({ data: product })
  }

  console.log('✅ Vini Supermarket database seeded!')
  const counts = await Promise.all([
    db.product.count(),
    db.category.count(),
  ])
  console.log(`📦 ${counts[0]} products across ${counts[1]} categories`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await db.$disconnect() })
