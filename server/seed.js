require('dotenv').config();
const mongoose = require('mongoose');
const Announcement = require('./models/Announcement');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ MongoDB Connected');
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

const dummyAnnouncements = [
    // Scaler School of Technology
    {
        title: "Welcome to Scaler School of Technology! 🎓",
        description: "Get ready for an amazing learning journey with industry experts and cutting-edge curriculum",
        category: "News",
        campus: "scaler-bangalore",
        icon: "🎓",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },
    {
        title: "Campus Hackathon Next Week 💻",
        description: "Join us for 24 hours of coding, learning, and innovation. Amazing prizes and internship opportunities!",
        category: "Event",
        campus: "scaler-bangalore",
        icon: "💻",
        isImportant: true,
        priority: "high",
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
    {
        title: "Library Hours Extended ⏰",
        description: "Study spaces now available until 10 PM on weekdays. Perfect for late-night study sessions!",
        category: "Academic",
        campus: "scaler-bangalore",
        icon: "📚",
        isImportant: false,
        priority: "medium",
        date: new Date(),
    },
    {
        title: "Career Fair This Friday 💼",
        description: "Meet recruiters from top tech companies like Google, Microsoft, Amazon. Dress code: Business casual",
        category: "Event",
        campus: "scaler-bangalore",
        icon: "💼",
        isImportant: true,
        priority: "high",
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    },
    {
        title: "New Course: Advanced System Design 🏗️",
        description: "Learn to design scalable systems like the pros. Registration opens tomorrow!",
        category: "Academic",
        campus: "scaler-bangalore",
        icon: "🏗️",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },

    // IIT Delhi
    {
        title: "IIT Delhi Tech Fest 2025 🎪",
        description: "Asia's largest technical festival returns! Register now for competitions and workshops",
        category: "Event",
        campus: "iit-delhi",
        icon: "🎪",
        isImportant: true,
        priority: "high",
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
    {
        title: "Mid-Semester Exams Schedule Released 📝",
        description: "Check your timetable for exam dates. Good luck with your preparations!",
        category: "Academic",
        campus: "iit-delhi",
        icon: "📝",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },
    {
        title: "Guest Lecture by Industry Leader 🎤",
        description: "Join us for an inspiring talk on AI and the future of technology",
        category: "Academic",
        campus: "iit-delhi",
        icon: "🎤",
        isImportant: false,
        priority: "medium",
        date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    },

    // IIT Bombay
    {
        title: "Mood Indigo 2025 Registration Open 🎭",
        description: "India's largest college cultural festival is back! Early bird discounts available",
        category: "Event",
        campus: "iit-bombay",
        icon: "🎭",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },
    {
        title: "Campus Placement Drive Announced 🎯",
        description: "Top companies visiting next month. Update your resumes and prepare for interviews",
        category: "Academic",
        campus: "iit-bombay",
        icon: "🎯",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },

    // BITS Pilani
    {
        title: "APOGEE 2025 - Technical Festival 🚀",
        description: "Get ready for workshops, competitions, and innovation challenges",
        category: "Event",
        campus: "bits-pilani",
        icon: "🚀",
        isImportant: true,
        priority: "high",
        date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    },
    {
        title: "New Makerspace Facilities Available 🔧",
        description: "3D printers, laser cutters, and electronics lab now open for all students",
        category: "News",
        campus: "bits-pilani",
        icon: "🔧",
        isImportant: false,
        priority: "medium",
        date: new Date(),
    },

    // NIT Trichy
    {
        title: "Pragyan 2025 Registration Starts 🌟",
        description: "ISO certified techno-managerial fest. Register for exciting competitions",
        category: "Event",
        campus: "nit-trichy",
        icon: "🌟",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },
    {
        title: "Research Paper Submission Deadline Extended 📄",
        description: "Extra week added for final year project submissions. New deadline: Jan 15",
        category: "Academic",
        campus: "nit-trichy",
        icon: "📄",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },

    // VIT Vellore
    {
        title: "Riviera 2025 - VIT's Cultural Fest 🎨",
        description: "South India's biggest cultural extravaganza returns with celebrity performances",
        category: "Event",
        campus: "vit-vellore",
        icon: "🎨",
        isImportant: true,
        priority: "high",
        date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    },
    {
        title: "Campus Bus Schedule Updated 🚌",
        description: "New routes added for better connectivity. Check the app for updated timings",
        category: "News",
        campus: "vit-vellore",
        icon: "🚌",
        isImportant: false,
        priority: "low",
        date: new Date(),
    },

    // General announcements (no campus specified - visible to all)
    {
        title: "Winter Break Holiday Notice ❄️",
        description: "Campus will be closed from Dec 20 to Jan 5. Happy holidays everyone!",
        category: "Alert",
        campus: null, // Visible to all campuses
        icon: "❄️",
        isImportant: true,
        priority: "high",
        date: new Date(),
    },
    {
        title: "Career Counseling Sessions Available 💡",
        description: "Book your one-on-one session with our career counselors. Limited slots!",
        category: "Academic",
        campus: null,
        icon: "💡",
        isImportant: false,
        priority: "medium",
        date: new Date(),
    },
];

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing announcements
        await Announcement.deleteMany({});
        console.log('🗑️  Cleared existing announcements');

        // Insert dummy data
        const announcements = await Announcement.insertMany(dummyAnnouncements);
        console.log(`✅ Inserted ${announcements.length} announcements`);

        console.log('\n📊 Summary:');
        console.log('  - Scaler School of Technology: 5 announcements');
        console.log('  - IIT Delhi: 3 announcements');
        console.log('  - IIT Bombay: 2 announcements');
        console.log('  - BITS Pilani: 2 announcements');
        console.log('  - NIT Trichy: 2 announcements');
        console.log('  - VIT Vellore: 2 announcements');
        console.log('  - General (all campuses): 2 announcements');
        console.log('\n🎉 Database seeded successfully!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();

