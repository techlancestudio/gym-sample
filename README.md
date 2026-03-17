# Iron Temple Gym - Full Stack Gym Website

A modern, high-performance full-stack gym website built with React, TypeScript, Tailwind CSS, and React Router. Features a complete user management system, membership plans, trainer profiles, and an admin dashboard.

## 🚀 Features

### Frontend Features

#### 🏠 Home Page
- Full-screen hero section with stunning gym imagery
- Engaging headline: "Transform Your Body. Transform Your Life."
- Statistics showcase (5000+ members, 50+ trainers, etc.)
- About section with gym overview
- Featured programs preview
- Trainer spotlight
- Membership plans preview
- Customer testimonials
- Call-to-action sections

#### 💪 Programs Page
- 6 comprehensive fitness programs:
  - Strength Training
  - Weight Loss
  - CrossFit
  - Bodybuilding
  - Yoga & Flexibility
  - Personal Training
- Detailed program cards with images, descriptions, duration, and difficulty levels
- Program filtering and categorization

#### 👨‍🏫 Trainers Page
- 6 certified professional trainers
- Individual trainer profiles with:
  - Professional photos
  - Specialty areas
  - Years of experience
  - Biography
  - Instagram links
  - Session booking capability

#### 💳 Membership Plans Page
- Three-tier membership structure:
  - **Basic**: ₹999/month - Essential gym access
  - **Pro**: ₹1999/month - Gym + Group Classes (Most Popular)
  - **Elite**: ₹3999/month - All-inclusive with Personal Training
- Detailed feature comparison
- Integrated payment modal (demo mode)
- FAQ section

#### 🖼️ Transformation Gallery
- Before & After transformation photos
- Member success stories
- Facility photos
- Interactive modal views
- Duration and program information

#### 📞 Contact Page
- Complete contact information:
  - Address with Google Maps integration
  - Phone numbers
  - Email addresses
  - Working hours
- Contact form with validation
- Success message feedback
- FAQ section

### 🔐 User Features

#### Authentication System
- User registration with validation
- Secure login system
- Demo credentials:
  - Admin: `admin@irontemple.com` / `admin123`
  - User: any email / `password`
- Profile management
- Session persistence

#### User Profile
- Personal information management
- Membership status tracking
- Plan details and expiry dates
- Quick action buttons
- Edit profile capability

### 👑 Admin Panel

#### Dashboard
- Key metrics overview:
  - Total Members (1,234)
  - Monthly Revenue (₹4.5L)
  - Active Plans (892)
  - Trainer Bookings (156)
- Recent activity feed
- Revenue visualization placeholder

#### Management Sections
- **Members Management**: View and manage all gym members
- **Trainers Management**: Trainer administration
- **Programs Management**: Program catalog management
- **Payments**: Transaction history and payment tracking
- **Messages**: Contact form submissions

## 🎨 UI/UX Design

### Theme
- **Color Scheme**: Black, Red (#DC2626), and White
- Dark fitness theme with red accents
- Modern, professional typography
- Glassmorphism effects on cards
- Smooth animations and transitions

### Features
- Fully responsive design (mobile, tablet, desktop)
- Smooth scroll animations
- Interactive hover effects
- Custom scrollbar styling
- Loading states
- Form validation
- Modal dialogs
- Toast notifications (demo)

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Context API
- **Mock Data**: TypeScript interfaces with sample data

## 📦 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation with user menu
│   └── Footer.tsx          # Site footer with links
├── pages/
│   ├── Home.tsx            # Landing page
│   ├── Programs.tsx        # Programs catalog
│   ├── Trainers.tsx        # Trainer profiles
│   ├── Plans.tsx           # Membership plans
│   ├── Gallery.tsx         # Transformation gallery
│   ├── Contact.tsx         # Contact page
│   ├── Login.tsx           # User login
│   ├── Register.tsx        # User registration
│   ├── Profile.tsx         # User profile
│   └── Admin.tsx           # Admin dashboard
├── context/
│   └── AuthContext.tsx     # Authentication context
├── data/
│   └── mockData.ts         # Sample data
├── types/
│   └── index.ts            # TypeScript interfaces
└── App.tsx                 # Main app component
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🔑 Demo Credentials

### Admin Access
- Email: `admin@irontemple.com`
- Password: `admin123`

### Regular User
- Email: Any valid email
- Password: `password`

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1920px+)

## ✨ Key Highlights

- **SEO Friendly**: Semantic HTML, proper meta tags
- **Performance**: Optimized images, code splitting
- **Accessibility**: ARIA labels, keyboard navigation
- **Security**: Input validation, XSS protection
- **User Experience**: Smooth animations, loading states
- **Modern Design**: Glassmorphism, dark theme

## 🔮 Future Enhancements

For a production version, consider adding:
- Real backend API (Node.js/Express)
- MongoDB database integration
- JWT authentication
- Stripe payment integration
- Email notifications
- Real-time chat support
- Blog/Articles section
- Mobile app (React Native)
- Progressive Web App (PWA)
- Analytics dashboard
- Video content integration
- Social media integration

## 📄 License

This project is created for demonstration purposes.

## 👥 Credits

- UI/UX Design: Modern Gym Fitness Theme
- Images: Unsplash (placeholder images)
- Icons: Lucide React

---

**Built with ❤️ for Iron Temple Gym**
