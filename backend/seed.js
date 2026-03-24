const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const mongoose = require('mongoose');
const Dentist = require('./models/Dentist');
const User = require('./models/User');

const dentists = [
  {
    name: 'Dr. Priya Sharma',
    qualification: 'BDS, MDS (Orthodontics)',
    specialization: 'Orthodontist',
    yearsOfExperience: 12,
    clinicName: 'Smile Perfect Dental Clinic',
    address: '42, Jubilee Hills, Road No. 36',
    location: 'Hyderabad',
    phone: '+91 98765 43210',
    email: 'priya.sharma@smileperfect.com',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 4.8,
    reviewCount: 124,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    consultationFee: 600,
  },
  {
    name: 'Dr. Arjun Mehta',
    qualification: 'BDS, MDS (Endodontics)',
    specialization: 'Endodontist',
    yearsOfExperience: 9,
    clinicName: 'Care Plus Dental Studio',
    address: '15, Banjara Hills, Road No. 12',
    location: 'Hyderabad',
    phone: '+91 98765 11223',
    email: 'arjun.mehta@careplus.com',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 4.6,
    reviewCount: 89,
    availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
    consultationFee: 500,
  },
  {
    name: 'Dr. Sunita Reddy',
    qualification: 'BDS, MDS (Periodontics)',
    specialization: 'Periodontist',
    yearsOfExperience: 15,
    clinicName: 'Reddy Dental Care',
    address: '7, Kondapur Main Road',
    location: 'Hyderabad',
    phone: '+91 98765 55678',
    email: 'sunita.reddy@reddydental.com',
    photo: 'https://randomuser.me/api/portraits/women/67.jpg',
    rating: 4.9,
    reviewCount: 210,
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    consultationFee: 700,
  },
  {
    name: 'Dr. Vikram Nair',
    qualification: 'BDS, MDS (Oral Surgery)',
    specialization: 'Oral Surgeon',
    yearsOfExperience: 18,
    clinicName: 'Nair Advanced Dental',
    address: '22, Gachibowli Tech Zone',
    location: 'Hyderabad',
    phone: '+91 98765 99000',
    email: 'vikram.nair@nairadvanced.com',
    photo: 'https://randomuser.me/api/portraits/men/54.jpg',
    rating: 4.7,
    reviewCount: 176,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    consultationFee: 800,
  },
  {
    name: 'Dr. Anjali Kapoor',
    qualification: 'BDS, MDS (Pedodontics)',
    specialization: 'Pediatric Dentist',
    yearsOfExperience: 7,
    clinicName: 'KidsSmile Dental Clinic',
    address: '9, Madhapur HITEC City',
    location: 'Hyderabad',
    phone: '+91 98765 22334',
    email: 'anjali.kapoor@kidssmile.com',
    photo: 'https://randomuser.me/api/portraits/women/29.jpg',
    rating: 4.9,
    reviewCount: 95,
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    consultationFee: 450,
  },
  {
    name: 'Dr. Rajesh Kumar',
    qualification: 'BDS, MDS (Prosthodontics)',
    specialization: 'Prosthodontist',
    yearsOfExperience: 20,
    clinicName: 'Kumar Dental Implants',
    address: '3, Secunderabad Station Road',
    location: 'Secunderabad',
    phone: '+91 98765 77889',
    email: 'rajesh.kumar@kumardental.com',
    photo: 'https://randomuser.me/api/portraits/men/73.jpg',
    rating: 4.5,
    reviewCount: 302,
    availableDays: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'],
    consultationFee: 900,
  },
];

const adminUser = {
  name: 'Admin User',
  email: 'admin@oroglee.com',
  password: 'admin123',
  role: 'admin',
};

const seedDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error('MONGO_URI is not defined. Check your .env file exists in the backend folder.');
    }

    console.log('Connecting to:', uri.substring(0, 40) + '...');

    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');

    await Dentist.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    await Dentist.insertMany(dentists);
    console.log(`✅ Seeded ${dentists.length} dentists`);

    await User.create(adminUser);
    console.log('✅ Admin user created: admin@oroglee.com / admin123');

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
};

seedDB();