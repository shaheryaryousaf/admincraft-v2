# 🌟 AdminCraft - Modern Admin Dashboard Boilerplate

A **complete, production-ready admin dashboard** built with Next.js 15, TypeScript, Tailwind CSS v4, and shadcn/ui components. Perfect for quick prototyping or as a foundation for your next admin panel project.

## 🚀 Features

### 🔐 **Authentication System**
- **Login Page** (`/login`) - Email/password authentication with form validation
- **Register Page** (`/register`) - User registration with confirm password validation
- **Protected Routes** - Dashboard access only after authentication
- **Toast Notifications** - Success/error feedback with react-hot-toast

### 📊 **Dashboard Core**
- **Modern Layout** - Responsive sidebar + header layout
- **Dashboard Overview** - Main dashboard with stats cards and activity feed
- **Collapsible Sidebar** - Auto-collapse on mobile, static on desktop
- **Responsive Design** - Mobile-first approach with Tailwind CSS

### 👥 **User Management System**
- **Users List** (`/dashboard/users`) - Paginated table with 22+ dummy users
- **Advanced Filters** - Search by name, email, filter by gender/status
- **User Details** (`/dashboard/users/[id]`) - Comprehensive user profile view
- **Add User** (`/dashboard/users/add`) - Complete user creation form
- **Edit User** (`/dashboard/users/[id]/edit`) - Pre-filled edit form
- **Delete Confirmation** - Modal-based delete confirmation system

### 👤 **User Profile & Settings**
- **Profile Page** (`/dashboard/profile`) - User profile overview
- **Settings Page** (`/dashboard/settings`) - Profile update form with validation
- **Change Password** (`/dashboard/change-password`) - Secure password change with strength validation
- **User Dropdown** - Avatar with profile actions in header

### 🎨 **UI/UX Features**
- **Custom Color Scheme** - Dark navy sidebar (#1A2035) with blue accents (#418CEC)
- **Dark Mode Ready** - Complete dark/light theme support
- **Component Library** - 15+ reusable UI components from shadcn/ui
- **Form Validation** - Real-time validation with visual feedback
- **Loading States** - Skeleton loaders and loading indicators
- **Error Handling** - Comprehensive error states and fallbacks

### 📁 **Additional Modules**
- **Analytics Page** (`/dashboard/analytics`) - Placeholder for analytics dashboard
- **Reports Page** (`/dashboard/reports`) - Placeholder for reports section

## 🛠️ Tech Stack

### **Core Framework**
- **Next.js 15.5.4** - App Router, React Server Components
- **React 19.1.0** - Latest React with concurrent features
- **TypeScript 5** - Full type safety across the project

### **Styling & UI**
- **Tailwind CSS v4** - Latest Tailwind with CSS variables
- **shadcn/ui** - High-quality, accessible component library
- **Lucide React** - Beautiful, customizable SVG icons
- **react-hot-toast** - Lightweight toast notifications

### **UI Components Included**
```typescript
- Button, Input, Label, Card, Table
- Avatar, Badge, DropdownMenu, Dialog
- Select, Textarea, Pagination, Sheet
- Navigation components (Header, Sidebar)
- Modal components (DeleteConfirmationModal)
```

## 📦 Installation

### **Prerequisites**
```bash
Node.js 18+ 
npm, yarn, or pnpm
```

### **Quick Start**
```bash
# Clone the repository
git clone https://github.com/yourusername/admincraft.git
cd admincraft

# Install dependencies
npm install
# or
yarn install
# or
pnpm install

# Start development server
npm run dev
# or
yarn dev
# or
pnpm dev

# Open http://localhost:3000
```

### **Build for Production**
```bash
# Build the application
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## 🎯 Usage

### **Authentication Flow**
1. Visit `/login` or `/register` to authenticate
2. Upon successful login, redirect to `/dashboard`
3. Access protected routes through sidebar navigation

### **User Management**
1. Navigate to `/dashboard/users` to view user list
2. Use search/filter options to find specific users
3. Click user name or eye icon to view details
4. Click pencil icon to edit user
5. Click trash icon to delete user (with confirmation)

### **Profile Management**
1. Click avatar in header → "Profile" to view profile
2. Use "Update Profile" button to modify information
3. Use "Change Password" in dropdown for password updates

## 🗂️ Project Structure

```
src/
├── app/                     # Next.js App Router pages
│   ├── dashboard/           # Protected dashboard routes
│   │   ├── users/           # User management system
│   │   │   ├── [id]/        # Dynamic user pages
│   │   │   └── add/         # Add new user
│   │   ├── profile/         # User profile page
│   │   ├── settings/        # Profile settings
│   │   └── change-password/ # Password management
│   ├── login/               # Authentication pages
│   └── register/
├── components/              # Reusable React components
│   ├── ui/                  # shadcn/ui components
│   ├── header.tsx          # Dashboard header
│   ├── sidebar.tsx         # Navigation sidebar
│   ├── user-profile.tsx    # User dropdown component
│   └── delete-confirmation-modal.tsx
├── data/                   # Static data and types
│   └── dummy-data.ts       # Sample user data
└── lib/                    # Utility functions
    └── utils.ts            # Class name utilities
```

## 🎨 Customization

### **Colors & Theming**
Edit `src/app/globals.css` to modify colors:
```css
/* Current color scheme */
--sidebar: #1A2035        /* Dark navy sidebar */
--primary: #418CEC        /* Blue accent color */
```

### **Adding New Features**
1. **New Pages**: Add routes in `src/app/dashboard/`
2. **New Components**: Create in `src/components/`
3. **Data Types**: Extend interfaces in `src/data/dummy-data.ts`

### **Component Library**
All components use shadcn/ui architecture:
- Fully customizable with Tailwind CSS
- TypeScript support
- Accessibility compliant
- Dark mode ready

## 📱 Responsive Design

- **Mobile**: Collapsible sidebar with overlay
- **Tablet**: Optimized layout for medium screens  
- **Desktop**: Full sidebar with hover states
- **Touch**: Mobile-friendly interactions

## 🔒 Security Features

- **Form Validation**: Client-side validation with TypeScript
- **Protected Routes**: Authentication-gated pages
- **Password Security**: Strength validation with visual feedback
- **Error Handling**: Graceful error states and user feedback

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
npm install -g vercel
vercel --prod
```

### **Other Platforms**
- **Netlify**: Connect GitHub repo
- **Railway**: Add `railway.json` configuration
- **Docker**: Add Dockerfile for containerization

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## ⭐ Features Roadmap

- [ ] Real database integration (PostgreSQL/MongoDB)
- [ ] Advanced analytics dashboard
- [ ] Role-based access control
- [ ] File upload system
- [ ] Email notification system
- [ ] Multi-language support
- [ ] Advanced search & filtering
- [ ] Data export functionality

## 🆘 Support

If you have any questions or need help:

- 📧 Email: [shaheryaryousaf1996@gmail.com]

---

**⭐ If you found this template helpful, please give it a star! It helps others discover this boilerplate.**

**🔗 Don't forget to fork this repository and customize it for your needs!**

---

Made with ❤️ using AdminCraft, Next.js 15, TypeScript, and Tailwind CSS