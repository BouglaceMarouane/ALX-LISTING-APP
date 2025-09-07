# ALX Listing App

A modern Airbnb clone built with Next.js, TypeScript, and Tailwind CSS. This project provides a foundation for building a comprehensive property listing platform with reusable components and a well-structured codebase.

## 🎯 Project Goals

- Create a responsive and modern property listing interface
- Implement reusable UI components for scalability
- Establish a maintainable project structure with TypeScript
- Build a foundation for future features like search, filtering, and booking

## 🏗️ Project Structure

```
alx-listing-app/
├── components/           # Reusable React components
│   └── common/          # Common UI components (Card, Button, etc.)
├── constants/           # Application constants and configuration
├── interfaces/          # TypeScript type definitions
├── pages/              # Next.js pages (Pages Router)
├── public/             # Static assets
│   └── assets/         # Images, icons, and other media files
├── styles/             # Global styles and Tailwind CSS
└── README.md           # Project documentation
```

### Key Directories

- **`components/`**: Contains reusable React components that can be used across the application
- **`interfaces/`**: Defines TypeScript interfaces for type safety and better development experience
- **`constants/`**: Stores reusable data, configuration settings, and UI text
- **`public/assets/`**: Houses all static assets like images, SVGs, and icons used throughout the app

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd alx-listing-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks

## 🎨 Technologies Used

- **Next.js** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting and quality assurance

## 📦 Key Components

### Card Component
A reusable card component for displaying property information with support for images, ratings, and custom content.

### Button Component
A flexible button component with multiple variants (primary, secondary, outline, ghost) and sizes.

## 🔧 Configuration

The project is configured with:
- **Pages Router** (not App Router) for routing
- **Tailwind CSS** for styling with custom configuration
- **TypeScript** for type safety
- **ESLint** for code quality

## 📝 Development Notes

- All components are built with TypeScript for better type safety
- Tailwind CSS is configured to scan `pages/` and `components/` directories
- The project follows Next.js best practices for file organization
- Reusable components are placed in `components/common/` for easy access

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is part of the ALX curriculum and is for educational purposes.