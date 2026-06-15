const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dns = require('dns');
require('dotenv').config({ path: '../.env' });

// Use Google's public DNS servers
dns.setServers(['8.8.8.8', '8.8.4.4']);

const User = require('../models/User');
const Project = require('../models/Project');
const Lead = require('../models/Lead');
const Blog = require('../models/Blog');
const Testimonial = require('../models/Testimonial');
const Team = require('../models/Team');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb+srv://yogeshjadhav01265_db_user:yogesh1907@realestate.fkqy0eb.mongodb.net/jadhav-builders?appName=realestate';

const seedData = async () => {
  try {
    mongoose.set('bufferTimeoutMS', 60000); // 60 second buffer timeout
    
    await mongoose.connect(MONGO_URI, { 
      family: 4,
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
    });
    console.log('✅ Seeder Database Connected...');

    // Clear existing data
    await User.deleteMany();
    await Project.deleteMany();
    await Lead.deleteMany();
    await Blog.deleteMany();
    await Testimonial.deleteMany();
    await Team.deleteMany();
    console.log('🗑️  Existing data cleared');

    // Create Admin User
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@jadhavbuilders.com',
      password: hashedPassword,
      role: 'admin',
      phone: '+91 9876543210',
    });
    console.log('👤 Admin user created');

    // Seed Projects
    const allProjects = [...projectsData, ...moreProjects, ...evenMoreProjects, ...remainingProjects];
    await Project.insertMany(allProjects);
    console.log(`✅ ${allProjects.length} Projects seeded`);

    // Seed Testimonials
    const testimonials = [
      {
        name: 'Rajesh Kumar',
        designation: 'Business Owner',
        city: 'Pune',
        rating: 5,
        content: 'Exceptional quality and timely delivery. Jadhav Builders exceeded our expectations. The attention to detail and customer service was outstanding.',
        image: 'https://randomuser.me/api/portraits/men/1.jpg',
        projectName: 'Aranya Residences',
      },
      {
        name: 'Priya Sharma',
        designation: 'Software Engineer',
        city: 'Mumbai',
        rating: 5,
        content: 'Dream home with sea views! The amenities and location are perfect. We absolutely love our new apartment.',
        image: 'https://randomuser.me/api/portraits/women/2.jpg',
        projectName: 'Serene Heights',
      },
      {
        name: 'Amit Patel',
        designation: 'Entrepreneur',
        city: 'Hyderabad',
        rating: 5,
        content: 'Best investment decision. The resort-style amenities and professional team made the entire process smooth.',
        image: 'https://randomuser.me/api/portraits/men/3.jpg',
        projectName: 'Grand Palms',
      },
      {
        name: 'Sneha Reddy',
        designation: 'IT Professional',
        city: 'Bengaluru',
        rating: 4,
        content: 'Beautiful lake-facing apartment with excellent connectivity. The project quality is truly world-class.',
        image: 'https://randomuser.me/api/portraits/women/4.jpg',
        projectName: 'Emerald Bay',
      },
      {
        name: 'Vikram Singh',
        designation: 'Doctor',
        city: 'Delhi',
        rating: 5,
        content: 'Luxurious living at its finest. The concierge services and amenities are top-notch.',
        image: 'https://randomuser.me/api/portraits/men/5.jpg',
        projectName: 'Skyline One',
      },
    ];
    await Testimonial.insertMany(testimonials);
    console.log(`✅ ${testimonials.length} Testimonials seeded`);

    // Seed Team Members
    const teamMembers = [
      {
        name: 'Rahul Jadhav',
        designation: 'Founder & CEO',
        department: 'Management',
        bio: 'Visionary leader with 25+ years in real estate development.',
        email: 'rahul@jadhavbuilders.com',
        phone: '+91 98765 43210',
        image: 'https://randomuser.me/api/portraits/men/10.jpg',
        socialLinks: { linkedin: '#', twitter: '#' },
        order: 1,
      },
      {
        name: 'Kavita Jadhav',
        designation: 'Managing Director',
        department: 'Management',
        bio: 'Expert in project planning and execution with 20+ years experience.',
        email: 'kavita@jadhavbuilders.com',
        phone: '+91 98765 43211',
        image: 'https://randomuser.me/api/portraits/women/10.jpg',
        socialLinks: { linkedin: '#' },
        order: 2,
      },
      {
        name: 'Suresh Patil',
        designation: 'Chief Architect',
        department: 'Design',
        bio: 'Award-winning architect specializing in sustainable design.',
        email: 'suresh@jadhavbuilders.com',
        phone: '+91 98765 43212',
        image: 'https://randomuser.me/api/portraits/men/11.jpg',
        socialLinks: { linkedin: '#' },
        order: 3,
      },
      {
        name: 'Anjali Deshmukh',
        designation: 'Sales Head',
        department: 'Sales',
        bio: 'Customer-focused sales leader with proven track record.',
        email: 'anjali@jadhavbuilders.com',
        phone: '+91 98765 43213',
        image: 'https://randomuser.me/api/portraits/women/11.jpg',
        socialLinks: { linkedin: '#' },
        order: 4,
      },
    ];
    await Team.insertMany(teamMembers);
    console.log(`✅ ${teamMembers.length} Team members seeded`);

    // Seed Sample Leads
    const sampleLeads = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 98765 00001',
        message: 'Interested in 3 BHK apartment',
        projectName: 'Aranya Residences',
        source: 'website',
        status: 'new',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+91 98765 00002',
        message: 'Want to schedule site visit',
        projectName: 'Serene Heights',
        source: 'site_visit',
        status: 'contacted',
      },
      {
        name: 'Rohit Kumar',
        email: 'rohit@example.com',
        phone: '+91 98765 00003',
        message: 'Looking for luxury penthouse',
        projectName: 'Grand Palms',
        source: 'callback_request',
        status: 'qualified',
      },
    ];
    await Lead.insertMany(sampleLeads);
    console.log(`✅ ${sampleLeads.length} Sample leads seeded`);

    // Seed Blog Posts
    const blogPosts = [
      {
        title: 'Top 10 Tips for First-Time Home Buyers',
        slug: 'top-10-tips-first-time-home-buyers',
        excerpt: 'Essential advice for making your first property purchase a success.',
        content: 'Buying your first home is an exciting milestone. Here are 10 essential tips to guide you through the process...',
        category: 'Buying Guide',
        author: 'Jadhav Builders',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
        tags: ['home buying', 'real estate', 'tips'],
        published: true,
        views: 1250,
      },
      {
        title: 'Why Pune is the Best City for Real Estate Investment',
        slug: 'why-pune-best-city-real-estate-investment',
        excerpt: 'Discover why Pune continues to be a hotspot for property investors.',
        content: 'Pune has emerged as one of India\'s most promising real estate markets. With its thriving IT industry, excellent infrastructure...',
        category: 'Investment Tips',
        author: 'Jadhav Builders',
        image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
        tags: ['pune', 'investment', 'real estate'],
        published: true,
        views: 980,
      },
      {
        title: 'Understanding RERA: A Complete Guide',
        slug: 'understanding-rera-complete-guide',
        excerpt: 'Everything you need to know about the Real Estate Regulatory Authority.',
        content: 'RERA has transformed the Indian real estate sector by bringing transparency and accountability...',
        category: 'Property News',
        author: 'Jadhav Builders',
        image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800',
        tags: ['rera', 'regulations', 'property law'],
        published: true,
        views: 1540,
      },
    ];
    await Blog.insertMany(blogPosts);
    console.log(`✅ ${blogPosts.length} Blog posts seeded`);

    console.log('🌱 Data Imported Successfully!');
    console.log('\n📋 Summary:');
    console.log(`   - Admin User: admin@jadhavbuilders.com / admin123`);
    console.log(`   - Projects: ${allProjects.length}`);
    console.log(`   - Testimonials: ${testimonials.length}`);
    console.log(`   - Team Members: ${teamMembers.length}`);
    console.log(`   - Leads: ${sampleLeads.length}`);
    console.log(`   - Blogs: ${blogPosts.length}`);
    
    process.exit();
  } catch (error) {
    console.error(`❌ Seeder Error: ${error.message}`);
    process.exit(1);
  }
};

const amenitiesList = [
  'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Indoor Games Room', 'Jogging Track',
  'Cycling Track', "Kids' Play Area", 'Landscaped Garden', 'CCTV Security',
  'EV Charging Stations', 'Solar Power', 'Smart Home Features', 'Power Backup',
  'Visitor Parking', 'Rainwater Harvesting', 'Amphitheatre', 'Yoga Deck',
  'Senior Citizen Zone', 'Co-working Space', 'Rooftop Garden',
];

const projectsData = [
  {
    title: 'Aranya Residences', slug: 'aranya-residences',
    description: 'Aranya Residences is a prestigious gated community nestled amidst lush greenery in Pune. Offering world-class amenities and thoughtfully designed homes, this project redefines luxury living. Each residence features premium fittings, spacious layouts, and stunning views of the surrounding landscape.',
    shortDescription: 'Luxury gated community amidst lush greenery in Pune.',
    location: 'Baner, Pune', city: 'Pune', state: 'Maharashtra', pincode: '411045',
    latitude: 18.5590, longitude: 73.7868, reraNumber: 'P52100012345',
    price: '₹1.2 Cr - ₹2.8 Cr', priceMin: 12000000, priceMax: 28000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,100 - 2,800 sq ft',
    areaMin: 1100, areaMax: 2800, status: 'Ready To Move',
    possessionDate: 'Ready to Move', totalUnits: 320, totalTowers: 4, totalFloors: 18,
    landArea: '5 Acres', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,100 sq ft', price: '₹1.2 Cr' },
      { bhk: '3 BHK', area: '1,650 sq ft', price: '₹1.8 Cr' },
      { bhk: '4 BHK', area: '2,800 sq ft', price: '₹2.8 Cr' },
    ],
    amenities: amenitiesList.slice(0, 15),
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6f349f14?w=800',
    ],
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
    highlights: ['RERA Registered', 'Vastu Compliant', 'Zero Down Payment Scheme', 'Flexible Payment Plans'],
    nearbyLandmarks: [
      { name: 'Baner Road', distance: '0.5 km', type: 'road' },
      { name: 'Symbiosis University', distance: '2 km', type: 'education' },
      { name: 'Balewadi High Street', distance: '3 km', type: 'shopping' },
    ],
  },
  {
    title: 'Serene Heights', slug: 'serene-heights',
    description: 'Serene Heights offers an unparalleled living experience in the heart of Mumbai. With breathtaking sea views and state-of-the-art facilities, these luxury towers stand as a testament to architectural excellence. Every detail has been crafted to provide residents with the ultimate urban lifestyle.',
    shortDescription: 'Luxury towers with breathtaking sea views in Mumbai.',
    location: 'Worli, Mumbai', city: 'Mumbai', state: 'Maharashtra', pincode: '400018',
    latitude: 19.0177, longitude: 72.8174, reraNumber: 'P51900067890',
    price: '₹3.5 Cr - ₹12 Cr', priceMin: 35000000, priceMax: 120000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK', 'Penthouse'], area: '1,400 - 5,200 sq ft',
    areaMin: 1400, areaMax: 5200, status: 'Under Construction',
    possessionDate: 'Dec 2026', totalUnits: 180, totalTowers: 2, totalFloors: 45,
    landArea: '3 Acres', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,400 sq ft', price: '₹3.5 Cr' },
      { bhk: '3 BHK', area: '2,100 sq ft', price: '₹5.8 Cr' },
      { bhk: '4 BHK', area: '3,500 sq ft', price: '₹9 Cr' },
      { bhk: 'Penthouse', area: '5,200 sq ft', price: '₹12 Cr' },
    ],
    amenities: amenitiesList.slice(0, 18),
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    ],
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200',
    highlights: ['Sea View Residences', 'Concierge Services', 'Private Terrace', 'Smart Home Automation'],
    nearbyLandmarks: [
      { name: 'Worli Sea Face', distance: '0.3 km', type: 'landmark' },
      { name: 'Bandra-Worli Sea Link', distance: '1 km', type: 'transport' },
    ],
  },
  {
    title: 'Grand Palms', slug: 'grand-palms',
    description: 'Grand Palms is a magnificent residential township in Hyderabad. Featuring sprawling palm-lined avenues, an Olympic-size swimming pool, and over 50 lifestyle amenities, it offers a resort-style living experience in the city. The project blends contemporary architecture with natural beauty.',
    shortDescription: 'Resort-style township with 50+ amenities in Hyderabad.',
    location: 'Gachibowli, Hyderabad', city: 'Hyderabad', state: 'Telangana', pincode: '500032',
    latitude: 17.4401, longitude: 78.3489, reraNumber: 'P02400034567',
    price: '₹85 L - ₹1.9 Cr', priceMin: 8500000, priceMax: 19000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,050 - 2,400 sq ft',
    areaMin: 1050, areaMax: 2400, status: 'New Launch',
    possessionDate: 'Mar 2027', totalUnits: 480, totalTowers: 6, totalFloors: 22,
    landArea: '8 Acres', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,050 sq ft', price: '₹85 L' },
      { bhk: '3 BHK', area: '1,550 sq ft', price: '₹1.25 Cr' },
      { bhk: '4 BHK', area: '2,400 sq ft', price: '₹1.9 Cr' },
    ],
    amenities: amenitiesList,
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    ],
    heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200',
    highlights: ['50+ Amenities', 'Olympic Pool', 'Gated Community', 'Near IT Corridor'],
    nearbyLandmarks: [
      { name: 'Gachibowli IT Hub', distance: '1 km', type: 'business' },
      { name: 'DLF Mall', distance: '2 km', type: 'shopping' },
    ],
  },
];

const moreProjects = [
  {
    title: 'Emerald Bay', slug: 'emerald-bay',
    description: 'Emerald Bay is a stunning waterfront residential development in Bengaluru. Set against the backdrop of a pristine lake, it offers premium villas and apartments with unobstructed water views. The project features lush landscapes, a private jetty, and premium recreational facilities.',
    shortDescription: 'Waterfront villas and apartments with lake views in Bengaluru.',
    location: 'Sarjapur Road, Bengaluru', city: 'Bengaluru', state: 'Karnataka', pincode: '560103',
    latitude: 12.8698, longitude: 77.6988, reraNumber: 'PRM/KA/RERA/1251/446/PR/210101/004567',
    price: '₹1.5 Cr - ₹4.2 Cr', priceMin: 15000000, priceMax: 42000000,
    bhkTypes: ['3 BHK', '4 BHK', 'Villa'], area: '1,800 - 4,500 sq ft',
    areaMin: 1800, areaMax: 4500, status: 'Under Construction',
    possessionDate: 'Jun 2027', totalUnits: 150, totalTowers: 3, totalFloors: 15,
    landArea: '6 Acres', isFeatured: true,
    configuration: [
      { bhk: '3 BHK', area: '1,800 sq ft', price: '₹1.5 Cr' },
      { bhk: '4 BHK', area: '2,800 sq ft', price: '₹2.5 Cr' },
      { bhk: 'Villa', area: '4,500 sq ft', price: '₹4.2 Cr' },
    ],
    amenities: amenitiesList.slice(0, 16),
    images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200',
    highlights: ['Lake Facing', 'Private Jetty', 'Eco-Friendly Design', 'Near Infosys Campus'],
    nearbyLandmarks: [{ name: 'Infosys Campus', distance: '3 km', type: 'business' }],
  },
  {
    title: 'Skyline One', slug: 'skyline-one',
    description: 'Skyline One is Delhi\'s most iconic luxury residential tower. Rising 50 floors above the city, it offers panoramic views, world-class amenities, and meticulously designed apartments. The project features a sky lounge, infinity pool, and 24/7 concierge services.',
    shortDescription: "Delhi's tallest luxury residential tower with panoramic city views.",
    location: 'Aerocity, Delhi', city: 'Delhi', state: 'Delhi', pincode: '110037',
    latitude: 28.5562, longitude: 77.0880, reraNumber: 'DLRERA2024PR00123',
    price: '₹2.8 Cr - ₹15 Cr', priceMin: 28000000, priceMax: 150000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK', 'Penthouse'], area: '1,350 - 6,000 sq ft',
    areaMin: 1350, areaMax: 6000, status: 'New Launch',
    possessionDate: 'Dec 2027', totalUnits: 200, totalTowers: 1, totalFloors: 50,
    landArea: '2 Acres', isFeatured: true,
    configuration: [
      { bhk: '2 BHK', area: '1,350 sq ft', price: '₹2.8 Cr' },
      { bhk: '3 BHK', area: '2,100 sq ft', price: '₹5.5 Cr' },
      { bhk: '4 BHK', area: '3,800 sq ft', price: '₹9.5 Cr' },
      { bhk: 'Penthouse', area: '6,000 sq ft', price: '₹15 Cr' },
    ],
    amenities: amenitiesList.slice(0, 17),
    images: ['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200',
    highlights: ['Sky Lounge', 'Infinity Pool', 'Airport Proximity', 'Helipad'],
    nearbyLandmarks: [{ name: 'IGI Airport', distance: '2 km', type: 'transport' }],
  },
  {
    title: 'Maple Grove', slug: 'maple-grove',
    description: 'Maple Grove is a thoughtfully planned residential community in Noida, offering a blend of comfort and luxury. The project features tree-lined avenues, multiple recreational zones, and well-designed homes perfect for growing families. Its strategic location ensures excellent connectivity.',
    shortDescription: 'Family-friendly community with tree-lined avenues in Noida.',
    location: 'Sector 150, Noida', city: 'Noida', state: 'Uttar Pradesh', pincode: '201310',
    latitude: 28.4595, longitude: 77.5006, reraNumber: 'UPRERAPRJ123456',
    price: '₹75 L - ₹1.8 Cr', priceMin: 7500000, priceMax: 18000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '950 - 2,200 sq ft',
    areaMin: 950, areaMax: 2200, status: 'Ready To Move',
    possessionDate: 'Ready to Move', totalUnits: 560, totalTowers: 7, totalFloors: 20,
    landArea: '10 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '950 sq ft', price: '₹75 L' },
      { bhk: '3 BHK', area: '1,450 sq ft', price: '₹1.15 Cr' },
      { bhk: '4 BHK', area: '2,200 sq ft', price: '₹1.8 Cr' },
    ],
    amenities: amenitiesList.slice(0, 14),
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
    highlights: ['Sports Complex', 'Green Development', 'Metro Connectivity', 'IGBC Certified'],
    nearbyLandmarks: [{ name: 'Noida-Greater Noida Expressway', distance: '0.5 km', type: 'road' }],
  },
];

const evenMoreProjects = [
  {
    title: 'Prestige Meadows', slug: 'prestige-meadows',
    description: 'Prestige Meadows is a premium township in Gurugram offering luxurious residences with world-class amenities. Located on the Delhi-Mumbai Industrial Corridor, the project boasts excellent connectivity to major commercial hubs and international schools.',
    shortDescription: 'Premium township on DMIC corridor in Gurugram.',
    location: 'Sector 84, Gurugram', city: 'Gurugram', state: 'Haryana', pincode: '122004',
    latitude: 28.3909, longitude: 76.9820, reraNumber: 'RC/REP/HARERA/GGM/2024/0123',
    price: '₹1.1 Cr - ₹3.5 Cr', priceMin: 11000000, priceMax: 35000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,100 - 3,000 sq ft',
    areaMin: 1100, areaMax: 3000, status: 'Under Construction',
    possessionDate: 'Sep 2026', totalUnits: 400, totalTowers: 5, totalFloors: 24,
    landArea: '7 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '1,100 sq ft', price: '₹1.1 Cr' },
      { bhk: '3 BHK', area: '1,700 sq ft', price: '₹1.85 Cr' },
      { bhk: '4 BHK', area: '3,000 sq ft', price: '₹3.5 Cr' },
    ],
    amenities: amenitiesList.slice(0, 16),
    images: ['https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200',
    highlights: ['DMIC Corridor', 'International Schools Nearby', 'Metro Station', 'Sports Academy'],
    nearbyLandmarks: [{ name: 'Cyber City', distance: '8 km', type: 'business' }],
  },
  {
    title: 'Palm Exotica', slug: 'palm-exotica',
    description: 'Palm Exotica is an extraordinary residential project in Ahmedabad that brings the luxury of international living to Gujarat. The project features premium villas and apartments, each meticulously designed to offer maximum comfort, elegance, and functionality.',
    shortDescription: 'International-style luxury villas and apartments in Ahmedabad.',
    location: 'Prahlad Nagar, Ahmedabad', city: 'Ahmedabad', state: 'Gujarat', pincode: '380015',
    latitude: 23.0225, longitude: 72.5714, reraNumber: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/RAA00783/250222',
    price: '₹90 L - ₹2.5 Cr', priceMin: 9000000, priceMax: 25000000,
    bhkTypes: ['2 BHK', '3 BHK', 'Villa'], area: '1,200 - 3,500 sq ft',
    areaMin: 1200, areaMax: 3500, status: 'Ready To Move',
    possessionDate: 'Ready to Move', totalUnits: 280, totalTowers: 4, totalFloors: 16,
    landArea: '5.5 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '1,200 sq ft', price: '₹90 L' },
      { bhk: '3 BHK', area: '1,800 sq ft', price: '₹1.45 Cr' },
      { bhk: 'Villa', area: '3,500 sq ft', price: '₹2.5 Cr' },
    ],
    amenities: amenitiesList.slice(0, 15),
    images: ['https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200',
    highlights: ['International Architecture', 'Villa Cluster', 'Private Garden', 'Near SG Highway'],
    nearbyLandmarks: [{ name: 'SG Highway', distance: '1 km', type: 'road' }],
  },
  {
    title: 'Royal Crest', slug: 'royal-crest',
    description: 'Royal Crest is Chennai\'s most prestigious address, offering super-luxury residences with panoramic views of the Bay of Bengal. The project combines classical architecture with modern amenities, creating homes that are both timeless and contemporary.',
    shortDescription: 'Super-luxury residences with Bay of Bengal views in Chennai.',
    location: 'Adyar, Chennai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600020',
    latitude: 13.0067, longitude: 80.2501, reraNumber: 'TN/01/Building/0234/2024',
    price: '₹2.2 Cr - ₹8 Cr', priceMin: 22000000, priceMax: 80000000,
    bhkTypes: ['3 BHK', '4 BHK', 'Penthouse'], area: '1,900 - 5,500 sq ft',
    areaMin: 1900, areaMax: 5500, status: 'Under Construction',
    possessionDate: 'Mar 2027', totalUnits: 120, totalTowers: 2, totalFloors: 35,
    landArea: '2.5 Acres', isFeatured: true,
    configuration: [
      { bhk: '3 BHK', area: '1,900 sq ft', price: '₹2.2 Cr' },
      { bhk: '4 BHK', area: '3,200 sq ft', price: '₹4.5 Cr' },
      { bhk: 'Penthouse', area: '5,500 sq ft', price: '₹8 Cr' },
    ],
    amenities: amenitiesList.slice(0, 18),
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
    highlights: ['Sea View', 'Heritage Architecture', 'Beach Access', 'Fine Dining Club'],
    nearbyLandmarks: [{ name: 'Marina Beach', distance: '3 km', type: 'landmark' }],
  },
  {
    title: 'Elite Towers', slug: 'elite-towers',
    description: 'Elite Towers is a landmark residential project in Nashik, offering modern apartments with premium amenities at competitive prices. Situated in the rapidly developing Gangapur Road corridor, it promises excellent returns on investment and a superior quality of life.',
    shortDescription: 'Modern landmark apartments on prime Gangapur Road in Nashik.',
    location: 'Gangapur Road, Nashik', city: 'Nashik', state: 'Maharashtra', pincode: '422013',
    latitude: 20.0059, longitude: 73.7912, reraNumber: 'P52600089012',
    price: '₹55 L - ₹1.2 Cr', priceMin: 5500000, priceMax: 12000000,
    bhkTypes: ['1 BHK', '2 BHK', '3 BHK'], area: '650 - 1,600 sq ft',
    areaMin: 650, areaMax: 1600, status: 'New Launch',
    possessionDate: 'Jun 2027', totalUnits: 350, totalTowers: 4, totalFloors: 14,
    landArea: '4 Acres', isFeatured: false,
    configuration: [
      { bhk: '1 BHK', area: '650 sq ft', price: '₹55 L' },
      { bhk: '2 BHK', area: '1,050 sq ft', price: '₹85 L' },
      { bhk: '3 BHK', area: '1,600 sq ft', price: '₹1.2 Cr' },
    ],
    amenities: amenitiesList.slice(0, 12),
    images: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1200',
    highlights: ['Wine Country Living', 'Affordable Luxury', 'Smart City', 'Investment Hotspot'],
    nearbyLandmarks: [{ name: 'Sula Vineyards', distance: '5 km', type: 'attraction' }],
  },
];

const remainingProjects = [
  {
    title: 'Urban Heights', slug: 'urban-heights',
    description: 'Urban Heights is a vibrant residential complex in Pune\'s IT hub, offering smart homes with integrated technology. Designed for the modern professional, it provides seamless connectivity and a lifestyle that blends work and leisure perfectly.',
    shortDescription: 'Smart tech-enabled homes for modern professionals in Pune.',
    location: 'Hinjewadi, Pune', city: 'Pune', state: 'Maharashtra', pincode: '411057',
    latitude: 18.5912, longitude: 73.7389, reraNumber: 'P52100023456',
    price: '₹72 L - ₹1.6 Cr', priceMin: 7200000, priceMax: 16000000,
    bhkTypes: ['1 BHK', '2 BHK', '3 BHK'], area: '700 - 1,800 sq ft',
    areaMin: 700, areaMax: 1800, status: 'Under Construction',
    possessionDate: 'Dec 2026', totalUnits: 420, totalTowers: 5, totalFloors: 18,
    landArea: '6 Acres', isFeatured: false,
    configuration: [
      { bhk: '1 BHK', area: '700 sq ft', price: '₹72 L' },
      { bhk: '2 BHK', area: '1,100 sq ft', price: '₹1.05 Cr' },
      { bhk: '3 BHK', area: '1,800 sq ft', price: '₹1.6 Cr' },
    ],
    amenities: amenitiesList.slice(0, 14),
    images: ['https://images.unsplash.com/photo-1549517045-bc93de075e53?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1549517045-bc93de075e53?w=1200',
    highlights: ['Smart Home Tech', 'Co-working Spaces', 'IT Park Access', 'EV Ready'],
    nearbyLandmarks: [{ name: 'Hinjewadi IT Park', distance: '0.8 km', type: 'business' }],
  },
  {
    title: 'Green Valley', slug: 'green-valley',
    description: 'Green Valley is an eco-conscious residential township in Hyderabad. With 60% open green spaces, solar energy systems, and rainwater harvesting, it offers sustainable luxury living without compromising on comfort or aesthetics.',
    shortDescription: 'Eco-friendly sustainable luxury township in Hyderabad.',
    location: 'Kompally, Hyderabad', city: 'Hyderabad', state: 'Telangana', pincode: '500014',
    latitude: 17.5497, longitude: 78.4828, reraNumber: 'P02400045678',
    price: '₹70 L - ₹1.5 Cr', priceMin: 7000000, priceMax: 15000000,
    bhkTypes: ['2 BHK', '3 BHK'], area: '1,000 - 1,750 sq ft',
    areaMin: 1000, areaMax: 1750, status: 'Ready To Move',
    possessionDate: 'Ready to Move', totalUnits: 380, totalTowers: 5, totalFloors: 12,
    landArea: '9 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '1,000 sq ft', price: '₹70 L' },
      { bhk: '3 BHK', area: '1,750 sq ft', price: '₹1.5 Cr' },
    ],
    amenities: amenitiesList.slice(0, 16),
    images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200',
    highlights: ['IGBC Green Certified', '60% Open Space', 'Solar Powered', 'Zero Waste Township'],
    nearbyLandmarks: [{ name: 'Kompally Junction', distance: '1 km', type: 'transport' }],
  },
  {
    title: 'Sky Mansion', slug: 'sky-mansion',
    description: 'Sky Mansion redefines ultra-luxury living in Mumbai. Located in the prestigious Juhu neighbourhood, this boutique residential project offers just 24 exclusive residences with private pools, butler services, and custom interiors designed by award-winning architects.',
    shortDescription: 'Ultra-luxury boutique residences with private pools in Juhu.',
    location: 'Juhu, Mumbai', city: 'Mumbai', state: 'Maharashtra', pincode: '400049',
    latitude: 19.1031, longitude: 72.8268, reraNumber: 'P51900078901',
    price: '₹8 Cr - ₹25 Cr', priceMin: 80000000, priceMax: 250000000,
    bhkTypes: ['4 BHK', 'Penthouse', 'Duplex'], area: '3,800 - 9,500 sq ft',
    areaMin: 3800, areaMax: 9500, status: 'New Launch',
    possessionDate: 'Mar 2028', totalUnits: 24, totalTowers: 1, totalFloors: 28,
    landArea: '1 Acre', isFeatured: true,
    configuration: [
      { bhk: '4 BHK', area: '3,800 sq ft', price: '₹8 Cr' },
      { bhk: 'Penthouse', area: '6,500 sq ft', price: '₹15 Cr' },
      { bhk: 'Duplex', area: '9,500 sq ft', price: '₹25 Cr' },
    ],
    amenities: amenitiesList.slice(0, 15),
    images: ['https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200',
    highlights: ['Private Pool', 'Butler Services', 'Bespoke Interiors', 'Exclusive 24 Units'],
    nearbyLandmarks: [{ name: 'Juhu Beach', distance: '0.2 km', type: 'landmark' }],
  },
  {
    title: 'Sapphire Park', slug: 'sapphire-park',
    description: 'Sapphire Park is a premium residential enclave in Bengaluru\'s Whitefield, the IT capital of India. The project offers thoughtfully designed apartments with excellent connectivity to major tech parks, international schools, and healthcare facilities.',
    shortDescription: 'Premium apartments in the IT capital Whitefield, Bengaluru.',
    location: 'Whitefield, Bengaluru', city: 'Bengaluru', state: 'Karnataka', pincode: '560066',
    latitude: 12.9698, longitude: 77.7499, reraNumber: 'PRM/KA/RERA/1251/446/PR/220102/005678',
    price: '₹1.1 Cr - ₹2.8 Cr', priceMin: 11000000, priceMax: 28000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,150 - 2,600 sq ft',
    areaMin: 1150, areaMax: 2600, status: 'Under Construction',
    possessionDate: 'Sep 2026', totalUnits: 290, totalTowers: 4, totalFloors: 20,
    landArea: '5 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '1,150 sq ft', price: '₹1.1 Cr' },
      { bhk: '3 BHK', area: '1,750 sq ft', price: '₹1.75 Cr' },
      { bhk: '4 BHK', area: '2,600 sq ft', price: '₹2.8 Cr' },
    ],
    amenities: amenitiesList.slice(0, 15),
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200',
    highlights: ['Walk to Metro', 'IT Park Proximity', 'International Schools', 'Clubhouse'],
    nearbyLandmarks: [{ name: 'ITPL', distance: '2 km', type: 'business' }],
  },
  {
    title: 'Horizon Residency', slug: 'horizon-residency',
    description: 'Horizon Residency is a carefully crafted residential project in Noida Extension offering affordable luxury. With modern architecture, premium finishes, and a comprehensive range of amenities, it makes quality living accessible to aspirational families.',
    shortDescription: 'Affordable luxury with premium finishes in Noida Extension.',
    location: 'Greater Noida West', city: 'Noida', state: 'Uttar Pradesh', pincode: '201308',
    latitude: 28.5934, longitude: 77.4273, reraNumber: 'UPRERAPRJ234567',
    price: '₹52 L - ₹1.1 Cr', priceMin: 5200000, priceMax: 11000000,
    bhkTypes: ['2 BHK', '3 BHK'], area: '890 - 1,550 sq ft',
    areaMin: 890, areaMax: 1550, status: 'Ready To Move',
    possessionDate: 'Ready to Move', totalUnits: 648, totalTowers: 8, totalFloors: 19,
    landArea: '11 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '890 sq ft', price: '₹52 L' },
      { bhk: '3 BHK', area: '1,550 sq ft', price: '₹1.1 Cr' },
    ],
    amenities: amenitiesList.slice(0, 13),
    images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200',
    highlights: ['Ready to Move', 'OC Received', 'Premium Clubhouse', 'Metro Connectivity'],
    nearbyLandmarks: [{ name: 'Gaur City Mall', distance: '1.5 km', type: 'shopping' }],
  },
  {
    title: 'Signature Living', slug: 'signature-living',
    description: 'Signature Living is a defining statement of luxury in Gurugram. The project\'s signature architectural design, curated amenities, and prime location on Golf Course Road make it the most sought-after address in the city.',
    shortDescription: "Gurugram's most coveted address on Golf Course Road.",
    location: 'Golf Course Road, Gurugram', city: 'Gurugram', state: 'Haryana', pincode: '122002',
    latitude: 28.4517, longitude: 77.0977, reraNumber: 'RC/REP/HARERA/GGM/2024/0456',
    price: '₹2.5 Cr - ₹9 Cr', priceMin: 25000000, priceMax: 90000000,
    bhkTypes: ['3 BHK', '4 BHK', 'Penthouse'], area: '2,000 - 6,200 sq ft',
    areaMin: 2000, areaMax: 6200, status: 'New Launch',
    possessionDate: 'Jun 2028', totalUnits: 160, totalTowers: 2, totalFloors: 38,
    landArea: '3 Acres', isFeatured: true,
    configuration: [
      { bhk: '3 BHK', area: '2,000 sq ft', price: '₹2.5 Cr' },
      { bhk: '4 BHK', area: '3,800 sq ft', price: '₹6 Cr' },
      { bhk: 'Penthouse', area: '6,200 sq ft', price: '₹9 Cr' },
    ],
    amenities: amenitiesList.slice(0, 17),
    images: ['https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=1200',
    highlights: ['Golf Course View', 'Private Lift Lobby', 'Club Membership', 'Concierge'],
    nearbyLandmarks: [{ name: 'DLF Cyber Hub', distance: '3 km', type: 'business' }],
  },
  {
    title: 'Imperial Greens', slug: 'imperial-greens',
    description: 'Imperial Greens is an expansive residential township in Ahmedabad featuring lush botanical gardens, multiple sports facilities, and premium residences. Designed for those who desire a harmonious balance of nature and luxury, it offers a truly imperial lifestyle.',
    shortDescription: 'Expansive township with botanical gardens in Ahmedabad.',
    location: 'Bopal, Ahmedabad', city: 'Ahmedabad', state: 'Gujarat', pincode: '380058',
    latitude: 23.0415, longitude: 72.4642, reraNumber: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/RAA00892/260222',
    price: '₹68 L - ₹1.8 Cr', priceMin: 6800000, priceMax: 18000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,050 - 2,300 sq ft',
    areaMin: 1050, areaMax: 2300, status: 'Under Construction',
    possessionDate: 'Dec 2026', totalUnits: 520, totalTowers: 6, totalFloors: 16,
    landArea: '12 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '1,050 sq ft', price: '₹68 L' },
      { bhk: '3 BHK', area: '1,550 sq ft', price: '₹1.1 Cr' },
      { bhk: '4 BHK', area: '2,300 sq ft', price: '₹1.8 Cr' },
    ],
    amenities: amenitiesList.slice(0, 16),
    images: ['https://images.unsplash.com/photo-1565402170291-8491f14678db?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1565402170291-8491f14678db?w=1200',
    highlights: ['Botanical Garden', 'Cricket Ground', 'International School', 'Hypermarket'],
    nearbyLandmarks: [{ name: 'Bopal Circle', distance: '0.5 km', type: 'landmark' }],
  },
  {
    title: 'Orchid Towers', slug: 'orchid-towers',
    description: 'Orchid Towers is a premium residential development in the upscale OMR corridor of Chennai. The project takes inspiration from tropical orchid gardens, offering residents a unique blend of nature-infused luxury and contemporary urban living.',
    shortDescription: 'Nature-infused luxury residences in OMR Chennai.',
    location: 'OMR, Chennai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600119',
    latitude: 12.8654, longitude: 80.2267, reraNumber: 'TN/01/Building/0456/2024',
    price: '₹95 L - ₹2.2 Cr', priceMin: 9500000, priceMax: 22000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,100 - 2,400 sq ft',
    areaMin: 1100, areaMax: 2400, status: 'Under Construction',
    possessionDate: 'Jun 2027', totalUnits: 340, totalTowers: 4, totalFloors: 24,
    landArea: '6 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '1,100 sq ft', price: '₹95 L' },
      { bhk: '3 BHK', area: '1,650 sq ft', price: '₹1.5 Cr' },
      { bhk: '4 BHK', area: '2,400 sq ft', price: '₹2.2 Cr' },
    ],
    amenities: amenitiesList.slice(0, 14),
    images: ['https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200',
    highlights: ['OMR Connectivity', 'IT Park Access', 'Themed Gardens', 'Sky Bridge'],
    nearbyLandmarks: [{ name: 'Tidel Park', distance: '4 km', type: 'business' }],
  },
  {
    title: 'Lakeview Enclave', slug: 'lakeview-enclave',
    description: 'Lakeview Enclave is a serene lakeside residential community in Bengaluru. Offering unobstructed views of Bellandur Lake, the project combines eco-sensitive design with modern comforts. Each apartment is designed to maximize the lake view experience.',
    shortDescription: 'Serene lakeside apartments with unobstructed views in Bengaluru.',
    location: 'Bellandur, Bengaluru', city: 'Bengaluru', state: 'Karnataka', pincode: '560103',
    latitude: 12.9305, longitude: 77.6784, reraNumber: 'PRM/KA/RERA/1251/446/PR/220103/006789',
    price: '₹1.3 Cr - ₹3.2 Cr', priceMin: 13000000, priceMax: 32000000,
    bhkTypes: ['2 BHK', '3 BHK', '4 BHK'], area: '1,250 - 2,900 sq ft',
    areaMin: 1250, areaMax: 2900, status: 'New Launch',
    possessionDate: 'Mar 2028', totalUnits: 210, totalTowers: 3, totalFloors: 22,
    landArea: '4.5 Acres', isFeatured: false,
    configuration: [
      { bhk: '2 BHK', area: '1,250 sq ft', price: '₹1.3 Cr' },
      { bhk: '3 BHK', area: '1,950 sq ft', price: '₹2.1 Cr' },
      { bhk: '4 BHK', area: '2,900 sq ft', price: '₹3.2 Cr' },
    ],
    amenities: amenitiesList.slice(0, 15),
    images: ['https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=1200',
    highlights: ['Lake Facing', 'Eco Sensitive Design', 'Smart Homes', 'Near Outer Ring Road'],
    nearbyLandmarks: [{ name: 'Outer Ring Road', distance: '0.5 km', type: 'road' }],
  },
  {
    title: 'Zenith One', slug: 'zenith-one',
    description: 'Zenith One is the pinnacle of luxury living in Mumbai\'s Bandra. This boutique high-rise offers just 32 ultra-premium residences, each featuring private pools, Italian marble flooring, imported fittings, and unparalleled views of the Arabian Sea.',
    shortDescription: 'Pinnacle of luxury — 32 exclusive residences in Bandra Mumbai.',
    location: 'Bandra West, Mumbai', city: 'Mumbai', state: 'Maharashtra', pincode: '400050',
    latitude: 19.0596, longitude: 72.8295, reraNumber: 'P51900089012',
    price: '₹12 Cr - ₹35 Cr', priceMin: 120000000, priceMax: 350000000,
    bhkTypes: ['4 BHK', 'Penthouse', 'Sky Villa'], area: '4,500 - 12,000 sq ft',
    areaMin: 4500, areaMax: 12000, status: 'New Launch',
    possessionDate: 'Dec 2028', totalUnits: 32, totalTowers: 1, totalFloors: 40,
    landArea: '0.8 Acres', isFeatured: true,
    configuration: [
      { bhk: '4 BHK', area: '4,500 sq ft', price: '₹12 Cr' },
      { bhk: 'Penthouse', area: '8,000 sq ft', price: '₹22 Cr' },
      { bhk: 'Sky Villa', area: '12,000 sq ft', price: '₹35 Cr' },
    ],
    amenities: amenitiesList.slice(0, 18),
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800'],
    heroImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
    highlights: ['Private Pool Per Unit', 'Sea View', 'Italian Marble', 'Only 32 Units'],
    nearbyLandmarks: [{ name: 'Bandstand Promenade', distance: '0.3 km', type: 'landmark' }],
  },
];

const testimonialsData = [
  { name: 'Rajesh Sharma', designation: 'Software Engineer', company: 'TCS', projectName: 'Aranya Residences', city: 'Pune', rating: 5, review: 'Moving into Aranya Residences was the best decision of my life. The quality of construction is outstanding, and the amenities exceed expectations. Jadhav Builders truly delivers on their promise of luxury living.', isFeatured: true },
  { name: 'Priya Mehta', designation: 'Doctor', company: 'Apollo Hospital', projectName: 'Serene Heights', city: 'Mumbai', rating: 5, review: 'The sea views from my apartment in Serene Heights are absolutely breathtaking. Every morning feels like a vacation. The team at Jadhav Builders was incredibly professional throughout the purchase process.', isFeatured: true },
  { name: 'Vikram Nair', designation: 'Business Owner', company: 'Self', projectName: 'Grand Palms', city: 'Hyderabad', rating: 5, review: 'Grand Palms has exceeded all my expectations. The 50+ amenities are truly world-class, and the landscaping is beautiful. My family loves the kids play area and the swimming pool. Highly recommend!', isFeatured: true },
  { name: 'Anjali Singh', designation: 'Finance Manager', company: 'Infosys', projectName: 'Emerald Bay', city: 'Bengaluru', rating: 4, review: 'Emerald Bay is a gem of a property. The lake views are stunning and the villa design is absolutely premium. A few minor delays during construction, but the end result is worth every penny.', isFeatured: false },
  { name: 'Suresh Gupta', designation: 'Retired Colonel', company: 'Indian Army', projectName: 'Skyline One', city: 'Delhi', rating: 5, review: 'After 30 years of service, I wanted to settle in a home worthy of retirement. Skyline One delivered beyond my dreams. The panoramic views, the security, and the club facilities are all top-notch.', isFeatured: true },
  { name: 'Meena Krishnan', designation: 'IT Consultant', company: 'Wipro', projectName: 'Maple Grove', city: 'Noida', rating: 4, review: 'Maple Grove is a fantastic community for families. The kids play area is excellent, the jogging track is well-maintained, and the management is very responsive. Great value for money!', isFeatured: false },
  { name: 'Arun Desai', designation: 'Architect', company: 'Foster + Partners', projectName: 'Palm Exotica', city: 'Ahmedabad', rating: 5, review: 'As an architect, I appreciate the thoughtful design of Palm Exotica. The international architecture blends seamlessly with the local context. The quality of materials and finishes is exceptional.', isFeatured: true },
  { name: 'Kavita Reddy', designation: 'Marketing Director', company: 'HDFC Bank', projectName: 'Royal Crest', city: 'Chennai', rating: 5, review: 'Royal Crest is Chennai\'s finest address. The views of the Bay of Bengal from my penthouse are simply magical. Jadhav Builders has set a new benchmark for luxury living in the city.', isFeatured: false },
  { name: 'Rahul Tiwari', designation: 'Startup Founder', company: 'TechVentures', projectName: 'Urban Heights', city: 'Pune', rating: 4, review: 'Urban Heights is perfect for young professionals. The co-working spaces, the smart home features, and the proximity to Hinjewadi IT Park make it ideal for my lifestyle. Very satisfied!', isFeatured: false },
  { name: 'Sunita Bhat', designation: 'Homemaker', company: '-', projectName: 'Green Valley', city: 'Hyderabad', rating: 5, review: 'Green Valley is a paradise for families. The eco-friendly design, the botanical garden, and the clean air make it a joy to live here. The children love the outdoor spaces. Best decision ever!', isFeatured: true },
  { name: 'Kiran Malhotra', designation: 'CEO', company: 'GlobalTrade Ltd', projectName: 'Sky Mansion', city: 'Mumbai', rating: 5, review: 'Sky Mansion offers an unparalleled ultra-luxury experience. The private pool on my terrace, the butler service, and the bespoke interiors designed by my choice of architect — truly one of a kind.', isFeatured: true },
  { name: 'Deepa Pillai', designation: 'Banker', company: 'ICICI Bank', projectName: 'Sapphire Park', city: 'Bengaluru', rating: 4, review: 'Sapphire Park offers excellent value in Whitefield. The 3 BHK I purchased has great ventilation, quality finishes, and the project management team kept me informed throughout construction. Recommend!', isFeatured: false },
  { name: 'Manish Joshi', designation: 'Professor', company: 'IIT Delhi', projectName: 'Horizon Residency', city: 'Noida', rating: 5, review: 'I was initially skeptical about affordable luxury, but Horizon Residency proved me wrong. The quality is genuinely premium, the layout is intelligent, and the community is vibrant. Very happy!', isFeatured: false },
  { name: 'Neha Kapoor', designation: 'Fashion Designer', company: 'Self', projectName: 'Signature Living', city: 'Gurugram', rating: 5, review: 'Signature Living is truly signature! The Golf Course Road address, the stunning lobby, and the rooftop amenities are what I dreamed of. Jadhav Builders has impeccable taste and attention to detail.', isFeatured: true },
  { name: 'Rajiv Patel', designation: 'Textile Businessman', company: 'Patel Textiles', projectName: 'Imperial Greens', city: 'Ahmedabad', rating: 4, review: 'Imperial Greens is exactly what the name suggests — imperial! The botanical garden is magnificent and the community is well-managed. My family is very happy here. Minor issues with parking resolved quickly.', isFeatured: false },
  { name: 'Shweta Iyer', designation: 'Radiologist', company: 'Manipal Hospital', projectName: 'Orchid Towers', city: 'Chennai', rating: 5, review: 'Orchid Towers is a beautiful project with a unique theme. The themed gardens, the sky bridge, and the excellent OMR connectivity make it stand out. The project team was always professional and helpful.', isFeatured: false },
  { name: 'Prasad Kulkarni', designation: 'Real Estate Investor', company: 'Self', projectName: 'Lakeview Enclave', city: 'Bengaluru', rating: 5, review: 'I have invested in multiple properties, and Lakeview Enclave is among the best. The appreciation potential is excellent, and the quality of construction is first-rate. Jadhav Builders is a trusted brand.', isFeatured: true },
  { name: 'Aarti Sharma', designation: 'NRI', company: 'Microsoft USA', projectName: 'Zenith One', city: 'Mumbai', rating: 5, review: 'I was looking for something extraordinary in Mumbai as an NRI investment, and Zenith One is exactly that. The sky villa design is world-class, comparable to luxury properties in New York and Singapore.', isFeatured: true },
  { name: 'Sunil Rao', designation: 'Entrepreneur', company: 'Rao Industries', projectName: 'Prestige Meadows', city: 'Gurugram', rating: 4, review: 'Prestige Meadows on DMIC corridor is a smart investment. The international school proximity and excellent infrastructure make it ideal for families. Jadhav Builders\' customer service post-handover is commendable.', isFeatured: false },
  { name: 'Divya Naik', designation: 'Journalist', company: 'Times of India', projectName: 'Elite Towers', city: 'Nashik', rating: 5, review: 'Elite Towers in Nashik offers a refreshing alternative to big-city living. The wine country lifestyle, excellent amenities, and competitive pricing make it a hidden gem. Absolutely love my home here!', isFeatured: false },
];

const teamsData = [
  { name: 'Suresh Jadhav', designation: 'Chairman & Managing Director', department: 'Leadership', bio: 'With over 35 years of experience in real estate development, Mr. Suresh Jadhav has built Jadhav Builders into one of India\'s most trusted real estate brands. His vision of creating landmark residences has shaped the skylines of 10 cities.', avatar: 'https://randomuser.me/api/portraits/men/1.jpg', order: 1 },
  { name: 'Anita Jadhav', designation: 'Co-Founder & Director', department: 'Leadership', bio: 'Mrs. Anita Jadhav co-founded Jadhav Builders and spearheads the design and customer experience division. Her passion for elegant architecture and customer satisfaction has been instrumental in the company\'s success.', avatar: 'https://randomuser.me/api/portraits/women/1.jpg', order: 2 },
  { name: 'Rahul Jadhav', designation: 'CEO', department: 'Leadership', bio: 'Rahul Jadhav leads the company\'s strategic growth initiatives and digital transformation. An alumnus of IIM Ahmedabad and Harvard Business School, he brings global best practices to Indian real estate.', avatar: 'https://randomuser.me/api/portraits/men/2.jpg', order: 3 },
  { name: 'Pradeep Mehta', designation: 'Chief Operating Officer', department: 'Operations', bio: 'With 20 years in construction management, Pradeep Mehta ensures every Jadhav Builders project is delivered on time and to the highest quality standards. He oversees operations across all 10 cities.', avatar: 'https://randomuser.me/api/portraits/men/3.jpg', order: 4 },
  { name: 'Sneha Kulkarni', designation: 'Chief Marketing Officer', department: 'Marketing', bio: 'Sneha Kulkarni leads Jadhav Builders\' brand strategy and marketing initiatives. Her innovative campaigns have significantly elevated the brand\'s presence in India\'s competitive real estate market.', avatar: 'https://randomuser.me/api/portraits/women/2.jpg', order: 5 },
  { name: 'Amit Sharma', designation: 'Head of Architecture', department: 'Design', bio: 'Amit Sharma is an award-winning architect with 15 years of experience designing premium residential and commercial spaces. His design philosophy blends functionality with aesthetic excellence.', avatar: 'https://randomuser.me/api/portraits/men/4.jpg', order: 6 },
  { name: 'Kavya Reddy', designation: 'Head of Sales', department: 'Sales', bio: 'Kavya Reddy has led high-performing sales teams across India for over 12 years. Her customer-first approach has helped thousands of families find their dream homes with Jadhav Builders.', avatar: 'https://randomuser.me/api/portraits/women/3.jpg', order: 7 },
  { name: 'Vivek Nair', designation: 'Chief Financial Officer', department: 'Finance', bio: 'Vivek Nair manages Jadhav Builders\' financial strategy and investor relations. His prudent financial management has enabled consistent growth and expansion into new markets.', avatar: 'https://randomuser.me/api/portraits/men/5.jpg', order: 8 },
  { name: 'Meera Pillai', designation: 'Head of Customer Relations', department: 'Customer Service', bio: 'Meera Pillai ensures every customer\'s journey with Jadhav Builders is exceptional. Her team provides end-to-end support from property selection to post-possession service.', avatar: 'https://randomuser.me/api/portraits/women/4.jpg', order: 9 },
  { name: 'Suresh Patil', designation: 'Head of Legal & Compliance', department: 'Legal', bio: 'Suresh Patil heads the legal team ensuring all projects are fully compliant with RERA, local regulations, and environmental norms. His diligence provides buyers with complete peace of mind.', avatar: 'https://randomuser.me/api/portraits/men/6.jpg', order: 10 },
];

const blogsData = [
  {
    title: 'Top 10 Reasons to Invest in Pune Real Estate in 2026',
    slug: 'top-10-reasons-invest-pune-real-estate-2026',
    excerpt: 'Pune has consistently ranked as one of India\'s top real estate investment destinations. Discover why now is the best time to invest in this rapidly growing metropolis.',
    content: '<p>Pune\'s real estate market has witnessed unprecedented growth over the past decade. The city\'s thriving IT sector, excellent educational institutions, and improving infrastructure make it a prime investment destination.</p><h2>1. Robust IT Sector</h2><p>Pune is home to major IT parks in Hinjewadi, Baner, and Kharadi, employing over 5 lakh IT professionals. This creates consistent demand for quality housing.</p><h2>2. Educational Hub</h2><p>With premier institutions like MIT, Symbiosis, and COEP, Pune attracts students from across India, driving rental demand.</p><h2>3. Infrastructure Development</h2><p>The Pune Metro expansion, new highways, and smart city initiatives are transforming connectivity and driving property appreciation.</p>',
    category: 'Investment Tips', tags: ['Pune', 'Investment', 'Real Estate'], author: 'Jadhav Builders Research Team', readTime: 6, isFeatured: true, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800',
  },
  {
    title: 'A Complete Guide to Buying Your First Home in India',
    slug: 'complete-guide-buying-first-home-india',
    excerpt: 'Buying your first home is one of the most significant financial decisions you will make. This comprehensive guide walks you through every step of the process.',
    content: '<p>Purchasing your first home can be overwhelming, but with the right guidance, it can be a rewarding experience. Here\'s everything you need to know.</p><h2>Step 1: Determine Your Budget</h2><p>Before searching for properties, assess your financial situation. Consider your income, savings, and ability to service a home loan.</p><h2>Step 2: Choose the Right Location</h2><p>Location is the most critical factor in real estate. Consider proximity to your workplace, schools, hospitals, and connectivity.</p>',
    category: 'Buying Guide', tags: ['First Home', 'Buying Guide', 'Home Loan'], author: 'Anjali Desai, Financial Advisor', readTime: 8, isFeatured: true, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
  },
  {
    title: 'Understanding RERA: Buyer Protection in Real Estate',
    slug: 'understanding-rera-buyer-protection-real-estate',
    excerpt: 'RERA has revolutionized the Indian real estate sector by bringing transparency and accountability. Learn how it protects homebuyers.',
    content: '<p>The Real Estate Regulation and Development Act (RERA) was enacted in 2016 to protect homebuyers and promote fair practices in the real estate sector.</p><h2>Key Benefits of RERA</h2><p>RERA mandates developers to register projects, disclose all project details, and adhere to promised delivery timelines. Buyers can file complaints against defaulting developers.</p>',
    category: 'Legal Guide', tags: ['RERA', 'Legal', 'Buyer Rights'], author: 'Suresh Patil, Legal Head', readTime: 5, isFeatured: false, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
  },
  {
    title: 'Mumbai vs Pune: Which City Should You Buy a Home In?',
    slug: 'mumbai-vs-pune-which-city-buy-home',
    excerpt: 'Mumbai and Pune are both excellent real estate markets but cater to different buyer profiles. This detailed comparison will help you decide.',
    content: '<p>Mumbai and Pune are often compared as real estate destinations. While Mumbai offers cosmopolitan living, Pune provides a more balanced lifestyle at a lower cost.</p><h2>Mumbai Pros</h2><p>Global business hub, excellent infrastructure, premium returns on investment, world-class entertainment.</p><h2>Pune Pros</h2><p>Better affordability, quality of life, growing IT sector, pleasant weather, and excellent education.</p>',
    category: 'Market Trends', tags: ['Mumbai', 'Pune', 'Market Analysis'], author: 'Jadhav Builders Research Team', readTime: 7, isFeatured: true, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800',
  },
  {
    title: '10 Luxury Interior Design Trends for High-End Apartments',
    slug: '10-luxury-interior-design-trends-high-end-apartments',
    excerpt: 'Elevate your luxury apartment with these cutting-edge interior design trends that blend functionality with stunning aesthetics.',
    content: '<p>Interior design for luxury apartments has evolved significantly. Today\'s high-end residences demand spaces that are both functional and visually stunning.</p><h2>1. Biophilic Design</h2><p>Incorporating natural elements like living walls, indoor plants, and natural stone creates a serene, nature-connected environment.</p><h2>2. Smart Home Integration</h2><p>Voice-controlled lighting, automated curtains, and integrated AV systems are now essential in luxury homes.</p>',
    category: 'Interior Design', tags: ['Interior', 'Luxury', 'Design Trends'], author: 'Neha Shah, Interior Designer', readTime: 6, isFeatured: false, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800',
  },
  {
    title: 'Real Estate Investment: Long-term vs Short-term Returns',
    slug: 'real-estate-investment-long-term-short-term-returns',
    excerpt: 'Should you invest in real estate for rental income or capital appreciation? Understand the pros and cons of each strategy.',
    content: '<p>Real estate investment strategies broadly fall into two categories: long-term buy-and-hold for capital appreciation and short-term investments for rental yields.</p><h2>Long-Term Strategy</h2><p>Holding property for 7-10 years in high-growth corridors can yield 3-5x appreciation, especially in cities like Bengaluru, Pune, and Hyderabad.</p>',
    category: 'Investment Tips', tags: ['Investment', 'Returns', 'Portfolio'], author: 'Vivek Nair, CFO', readTime: 7, isFeatured: false, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
  },
  {
    title: 'Hyderabad Real Estate: The Emerging Investment Hotspot',
    slug: 'hyderabad-real-estate-emerging-investment-hotspot',
    excerpt: 'Hyderabad has emerged as India\'s fastest-growing real estate market. Discover the key drivers and best investment zones.',
    content: '<p>Hyderabad\'s real estate market has been on an impressive growth trajectory, driven by the city\'s thriving IT sector, proactive government policies, and excellent infrastructure.</p><h2>Key Investment Corridors</h2><p>Gachibowli, Financial District, and Kokapet are hotspots offering excellent appreciation potential due to proximity to major IT campuses.</p>',
    category: 'Property News', tags: ['Hyderabad', 'Investment', 'IT Corridor'], author: 'Jadhav Builders Research Team', readTime: 5, isFeatured: false, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
  },
  {
    title: 'Home Loan Guide: Getting the Best Rate in 2026',
    slug: 'home-loan-guide-best-rate-2026',
    excerpt: 'Navigate the complex world of home loans with our comprehensive guide on eligibility, documentation, and getting the best interest rates.',
    content: '<p>Securing a home loan at the best rate is crucial to managing the long-term cost of your property investment. Here\'s how to maximize your chances.</p><h2>Eligibility Factors</h2><p>Banks primarily look at your CIBIL score, income stability, age, employment type, and existing liabilities when determining loan eligibility.</p>',
    category: 'Buying Guide', tags: ['Home Loan', 'EMI', 'Finance'], author: 'Kavita Sharma, Mortgage Advisor', readTime: 9, isFeatured: true, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?w=800',
  },
  {
    title: 'Smart Home Technology: The Future of Luxury Living',
    slug: 'smart-home-technology-future-luxury-living',
    excerpt: 'Smart home technology is transforming the way we interact with our living spaces. Explore the latest innovations in home automation.',
    content: '<p>Smart home technology has moved from a luxury feature to an expected standard in premium residences. Modern luxury apartments now incorporate AI-powered systems that learn your habits.</p><h2>Voice Control Systems</h2><p>Integrated platforms like Google Home and Amazon Alexa allow residents to control lighting, temperature, security, and entertainment with simple voice commands.</p>',
    category: 'Interior Design', tags: ['Smart Home', 'Technology', 'Automation'], author: 'Rahul Jadhav, CEO', readTime: 5, isFeatured: false, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
  },
  {
    title: 'Bengaluru\'s Sarjapur Road: Why Investors Are Betting Big',
    slug: 'bengaluru-sarjapur-road-why-investors-betting-big',
    excerpt: 'Sarjapur Road has become one of Bengaluru\'s most sought-after real estate corridors. We analyze the factors driving its exponential growth.',
    content: '<p>Sarjapur Road in Bengaluru has witnessed extraordinary real estate appreciation over the past five years, making it the most talked-about investment corridor in South India.</p><h2>Key Drivers</h2><p>The presence of Wipro, Infosys, and multiple IT parks, combined with excellent social infrastructure including international schools and hospitals, makes Sarjapur Road highly desirable.</p>',
    category: 'Market Trends', tags: ['Bengaluru', 'Sarjapur', 'Investment'], author: 'Jadhav Builders Research Team', readTime: 6, isFeatured: false, isPublished: true,
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
  },
];

const leadsData = Array.from({ length: 50 }, (_, i) => ({
  name: ['Arjun Kumar', 'Priya Singh', 'Ravi Patel', 'Sunita Sharma', 'Mohan Das', 'Kavita Nair', 'Amit Gupta', 'Deepa Reddy', 'Suresh Joshi', 'Ananya Mehta'][i % 10],
  email: `lead${i + 1}@example.com`,
  phone: `9${String(800000000 + i)}`,
  subject: ['3 BHK Enquiry', 'Site Visit Request', '2 BHK Pricing', 'Investment Query', 'NRI Enquiry'][i % 5],
  message: 'I am interested in learning more about this project. Please contact me.',
  city: ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Delhi', 'Noida', 'Gurugram', 'Ahmedabad', 'Chennai', 'Nashik'][i % 10],
  source: ['enquiry', 'site_visit', 'callback_request', 'contact_form', 'enquiry'][i % 5],
  status: ['new', 'contacted', 'qualified', 'new', 'new'][i % 5],
  createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
}));

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Project.deleteMany({}),
      Lead.deleteMany({}),
      Blog.deleteMany({}),
      Testimonial.deleteMany({}),
      Team.deleteMany({}),
    ]);
    console.log('🗑️  Cleared existing data');

    // // Create admin user
    // const hashedPass = await bcrypt.hash('Admin@123', 12);
    // await User.create([
    //   { name: 'Super Admin', email: 'admin@jadhavbuilders.com', password: hashedPass, role: 'admin', phone: '9876543210' },
    //   { name: 'Sales Manager', email: 'manager@jadhavbuilders.com', password: hashedPass, role: 'manager', phone: '9876543211' },
    // ]);
    // console.log('👤 Admin users created');

    // Remove the manual bcrypt.hash line from your seeder completely!
    await User.create([
      {
        name: 'Super Admin',
        email: 'admin@jadhavbuilders.com',
        password: 'Admin@123', // Pass plain text! The schema hook will hash it once.
        role: 'admin',
        phone: '9876543210'
      },
      {
        name: 'Sales Manager',
        email: 'manager@jadhavbuilders.com',
        password: 'Admin@123', // Pass plain text!
        role: 'manager',
        phone: '9876543211'
      },
    ]);
    console.log('👤 Admin users created');

    // Seed all projects
    const allProjects = [...projectsData, ...moreProjects, ...evenMoreProjects, ...remainingProjects];
    await Project.insertMany(allProjects);
    console.log(`🏗️  ${allProjects.length} Projects seeded`);

    // Seed leads
    await Lead.insertMany(leadsData);
    console.log(`📋 ${leadsData.length} Leads seeded`);

    // Seed testimonials
    await Testimonial.insertMany(testimonialsData);
    console.log(`⭐ ${testimonialsData.length} Testimonials seeded`);

    // Seed team
    await Team.insertMany(teamsData);
    console.log(`👥 ${teamsData.length} Team members seeded`);

    // Seed blogs
    await Blog.insertMany(blogsData);
    console.log(`📝 ${blogsData.length} Blog posts seeded`);

    console.log('\n✅ DATABASE SEEDING COMPLETE!');
    console.log('📧 Admin: admin@jadhavbuilders.com | Password: Admin@123');
    console.log('📧 Manager: manager@jadhavbuilders.com | Password: Admin@123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding Error:', err);
    process.exit(1);
  }
};

seedDB();


// Run seeder
seedData();
