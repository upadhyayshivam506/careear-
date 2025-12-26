# Career Mantra - Career Guidance Website

A fully responsive career guidance website built with React + Vite, featuring user authentication and a modern UI.

## Features

- 🔐 Login page with form validation
- 📝 Create Account page with password matching validation
- 📱 Fully responsive design (mobile-first)
- 🎨 Modern UI with gradient backgrounds
- 👁️ Password visibility toggle
- ⚡ Loading states on form submissions
- ✅ Form validation (email format, required fields, password matching)
- 🚀 Built with Vite for fast development

## Tech Stack

- React 18
- Vite
- React Router DOM
- Tailwind CSS
- Poppins Font

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

### Preview Production Build

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
carrear/
├── src/
│   ├── pages/
│   │   ├── Login.jsx          # Login page (default landing)
│   │   ├── CreateAccount.jsx  # Create account page
│   │   └── Dashboard.jsx      # Dashboard page (after login)
│   ├── App.jsx                # Main app component with routing
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Pages

### Login Page (`/`)
- Email and password fields
- Form validation
- Password visibility toggle
- Link to create account page

### Create Account Page (`/create-account`)
- Full name, email, password, and confirm password fields
- Password matching validation
- All required field validations
- Link back to login page

### Dashboard Page (`/dashboard`)
- Placeholder dashboard after successful login/signup
- Logout functionality

## Features Implemented

✅ Responsive design (mobile & desktop)
✅ Form validation
✅ Password visibility toggle
✅ Loading states
✅ Modern UI with blue/purple/white theme
✅ Poppins font
✅ Rounded buttons with hover effects
✅ Icons for input fields
✅ Logo and footer text
✅ Clean, commented code

## Notes

- No backend is implemented yet - forms show success alerts and redirect to dashboard
- Ready for backend integration
- All routes are protected in the frontend only

## License

This project is created for educational purposes.
