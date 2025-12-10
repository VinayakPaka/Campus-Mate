# 🎓 Campus Mate - Student Learning Platform

A beautiful, modern mobile application designed to help students manage their campus life, track learning progress, and stay organized.

![Campus Mate](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-blue)
![React Native](https://img.shields.io/badge/React_Native-0.81.5-61DAFB?logo=react)
![Expo](https://img.shields.io/badge/Expo-~54.0.27-000020?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?logo=react)

## ✨ Features

### 📅 Interactive Calendar
- Month view with date selection
- Navigation between months
- Visual day highlighting
- Clean, minimal design

### 📊 Activity Tracking
- Circular progress chart
- Time tracking (hours & minutes)
- Completion percentage
- Multiple activity categories

### 📝 Task Management
- To-Do list with status counts
- Four categories: All, Scheduled, Active, Overdue
- Quick view of pending work
- Color-coded organization

### 🎯 Progress Monitoring
- Learning goals tracking
- Progress percentage display
- Activity indicators
- Visual feedback

### 🏆 Milestones
- Achievement tracking
- Due date reminders
- Priority indicators
- Participant counts

### 🎨 Beautiful UI
- Purple gradient theme
- Glassmorphism effects
- Smooth animations
- Modern card-based design

## 🚀 Get Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn
- Expo CLI (via `npx expo`)
- iOS Simulator or Android Emulator

### Installation

1. **Install dependencies:**

   ```bash
   cd campus-mate
   npm install
   ```

2. **Run the app (Expo):**

   ```bash
   npm start
   # or
   npx expo start
   ```

3. **Run on your device:**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app

## 🔧 Backend Setup

This repo includes a Node.js/Express backend in the `server/` folder.

1. **Install backend dependencies:**

   ```bash
   cd server
   npm install
   ```

2. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Set `MONGODB_URI`, `JWT_SECRET`, and `PORT`

   ```bash
   cp .env.example .env
   # Edit .env with your values
   ```

3. **Start the API server:**

   ```bash
   npm run dev    # uses nodemon
   # or
   npm start      # plain node
   ```

The server listens on `PORT` (default `5000`) and exposes routes under `/api`.

## 🌐 API Base URL (Mobile → Server)

The app uses `utils/api.ts` to determine the API base URL per platform. Update it to match your setup:

- Android Emulator: use `http://YourIpaddress:5000/api`
- iOS Simulator: use `http://localhost:5000/api`
- Physical Device: use your computer’s local IP, e.g. `http://YourIpaddress:5000/api`

Current code includes a hardcoded IP for Android; adjust it to your environment.


## 🎨 Design System

### Color Palette
- **Primary:** Purple (#A78BFA)
- **Secondary:** Pink (#EC4899)
- **Background:** Light Purple Gradient
- **Text:** Dark Slate (#1E293B)

### Typography
- **Font Family:** Poppins
- **Weights:** Regular (400), Medium (500), SemiBold (600), Bold (700)

### Components
- Calendar, TodoList, ProgressSection, MilestoneCard
- FeaturedCard, ProgressChart, StatsCard
- Custom navigation and layouts

Full design specifications in `DESIGN_SYSTEM.md`

## 📁 Project Structure

```
campus-mate/
├── app/
│   ├── (auth)/          # Authentication screens
│   ├── (tabs)/          # Main app tabs
│   │   ├── index.tsx    # Dashboard (Home)
│   │   └── _layout.tsx  # Tab navigation
│   └── ...
├── components/
│   ├── dashboard/       # Dashboard components
│   ├── shared/          # Reusable components
│   └── ui/              # UI primitives
├── constants/
│   └── theme.ts         # Design tokens
├── contexts/
│   └── AuthContext.tsx  # Authentication
├── utils/
│   ├── api.ts           # API utilities
│   └── storage.ts       # Local storage
└── server/              # Backend server
```

## 🛠 Tech Stack

- **Framework:** React Native with Expo
- **Language:** TypeScript
- **Navigation:** Expo Router
- **UI:** Custom components with Linear Gradients
- **Icons:** Ionicons
- **Fonts:** Poppins (via @expo-google-fonts)
- **State:** React Context API
- **Storage:** AsyncStorage
- **Backend:** Node.js + Express

## 📚 Documentation

- Project structure and usage are documented in this README.
- Additional docs can be added as the project evolves.

## 🎯 Key Screens

### Home Dashboard
The main screen featuring:
- User profile header
- Interactive calendar
- "Map the Path" featured card
- Activity tracking chart
- Progress section
- Hot offers grid
- To-do list
- Milestones
- Motivational panel

### Navigation Tabs
- 🏠 **Home** - Dashboard and overview
- 🔔 **Reminders** - Upcoming tasks and events
- 📞 **Calls** - Communication features
- 💬 **Chat** - Messaging
- 👤 **Profile** - User settings

## 🚧 Development

### Available Scripts

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
npm run lint       # Run ESLint
```

### Backend Scripts (server/)

```bash
npm run dev        # Start server with nodemon
npm start          # Start server with node
npm run seed       # Seed sample data (if implemented)
```

### Adding New Features

1. Create component in appropriate directory
2. Import and use in screen
3. Update theme if needed
4. Test on both platforms
5. Document changes

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is built with [Expo](https://expo.dev) - see their documentation for more details.

## 🙏 Acknowledgments

- Design inspired by modern learning platforms
- Icons by Ionicons
- Fonts by Google Fonts (Poppins)
- Built with React Native & Expo

## 📞 Support

For questions or issues:
- Check the documentation files
- Review component examples
- Test on multiple devices

---

**Built with ❤️ for students by students**

*Making campus life easier, one feature at a time* 🎓✨
