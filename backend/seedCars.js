/**
 * seedCars.js
 * Adds sample sedan and SUV listings to AutoTrade using real photos.
 *
 * SETUP (do this first):
 *   1. Copy the 5 photo files into: fixed/public/uploads/
 *      - suv-nissan-xtrail.png
 *      - suv-hyundai-tucson.png
 *      - suv-toyota-rav4.png
 *      - sedan-toyota-camry.png
 *      - sedan-honda-accord.png
 *
 * Then run once from the backend folder:
 *   node seedCars.js
 *
 * Safe to re-run: it skips any car that already has the same
 * make + model + year in the database.
 *
 * NOTE: these photos came from car review/press sites (one still
 * has a "team-bhp.com" watermark visible). Fine for a school/demo
 * project running locally, but swap in your own photos before
 * treating this as a real public-facing site.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Car = require('./models/Car');

const sampleCars = [
  {
    make: 'Toyota', model: 'Camry', category: 'sedan', year: '2024', mileage: 18000,
    price: 1150000, transmission: 'Automatic', fuel: 'Gasoline', color: 'Red',
    engine: '2.5L 4-Cylinder', city: 'Cairo', condition: 'Used',
    description: 'Latest-generation Camry, striking red exterior, full service history.',
    photo: '/uploads/sedan-toyota-camry.png',
  },
  {
    make: 'Honda', model: 'Accord', category: 'sedan', year: '2023', mileage: 22000,
    price: 980000, transmission: 'Automatic', fuel: 'Gasoline', color: 'Sonic Gray',
    engine: '1.5L Turbo', city: 'Giza', condition: 'Used',
    description: 'Sleek, sporty Accord trim, recently serviced with new tires.',
    photo: '/uploads/sedan-honda-accord.png',
  },
  {
    make: 'Hyundai', model: 'Elantra', category: 'sedan', year: '2023', mileage: 12000,
    price: 780000, transmission: 'Automatic', fuel: 'Gasoline', color: 'Graphite Gray',
    engine: '2.0L 4-Cylinder', city: 'Alexandria', condition: 'Used',
    description: 'Nearly new, still under manufacturer warranty, showroom condition.',
    photo: null, // no photo supplied yet — add one to public/uploads and set the path here
  },
  {
    make: 'Toyota', model: 'RAV4', category: 'suv', year: '2022', mileage: 25000,
    price: 1450000, transmission: 'Automatic', fuel: 'Hybrid', color: 'Black',
    engine: '2.5L Hybrid', city: 'Cairo', condition: 'Used',
    description: 'Hybrid RAV4 with excellent fuel economy, all-wheel drive, one owner.',
    photo: '/uploads/suv-toyota-rav4.png',
  },
  {
    make: 'Hyundai', model: 'Tucson', category: 'suv', year: '2022', mileage: 30000,
    price: 1280000, transmission: 'Automatic', fuel: 'Gasoline', color: 'Amazon Gray',
    engine: '2.0L 4-Cylinder', city: '6th of October', condition: 'Used',
    description: 'Spacious family SUV, well cared for, clean title.',
    photo: '/uploads/suv-hyundai-tucson.png',
  },
  {
    make: 'Nissan', model: 'X-Trail', category: 'suv', year: '2023', mileage: 9000,
    price: 1600000, transmission: 'Automatic', fuel: 'Gasoline', color: 'Sunset Copper',
    engine: '2.5L 4-Cylinder', city: 'New Cairo', condition: 'Used',
    description: 'Like-new X-Trail, 7 seats, still under warranty.',
    photo: '/uploads/suv-nissan-xtrail.png',
  },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI not found. Make sure you run this from the backend folder, next to your .env file.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB.\n');

  let added = 0, skipped = 0;

  for (const c of sampleCars) {
    const exists = await Car.findOne({ make: c.make, model: c.model, year: c.year });
    if (exists) {
      console.log(`[SKIP] ${c.year} ${c.make} ${c.model} already exists.`);
      skipped++;
      continue;
    }

    const images = c.photo ? [c.photo] : [];

    await Car.create({
      make: c.make,
      model: c.model,
      category: c.category,
      year: c.year,
      mileage: c.mileage,
      price: c.price,
      transmission: c.transmission,
      fuel: c.fuel,
      color: c.color,
      engine: c.engine,
      city: c.city,
      condition: c.condition,
      description: c.description,
      image: images[0] || '',
      images,
      isUserListed: false,
      status: 'approved',
      sellerId: 'seed-script',
      sellerName: 'AutoTrade Certified',
      sellerPhone: '01000000000',
    });

    console.log(`[ADDED] ${c.year} ${c.make} ${c.model} (${c.category})${images.length ? '' : ' — no photo yet'}`);
    added++;
  }

  console.log(`\nDone. ${added} car(s) added, ${skipped} skipped.`);
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
