# CRM System

A modern web-based CRM system for managing employees, their skills, languages, and professional CVs.

The application allows users to create, edit, preview, and export CVs in a structured and efficient way.

---

## ✨ Features

- Employee management
- Skills management
- Languages management
- CV creation and editing
- Project management inside CVs
- CV preview
- Export CV to PDF
- Table search and sorting
- Responsive layout optimized for tablet and desktop
- Dark / Light theme toggle
- JWT authentication

---

## 🛠 Tech Stack

### Frontend

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Apollo Client
- GraphQL

---

## 📁 Project Structure

```bash
app/          # Next.js routing and layouts
components/   # Reusable UI components
features/     # Feature-based modules
  auth/       # Authentication logic and related components
  cvs/        # CV management functionality
  languages/  # Language management
  navigation/ # Sidebar, mobile navigation, and layout components
  preview/    # CV preview and export functionality
  projects/   # Project management
  shared/     # Shared components and utilities used across features
  skills/     # Skills management
  users/      # Employee/user management
helpers/      # Utility functions
hooks/        # Custom React hooks
lib/          # Library configurations and external integrations
```

The project follows a **feature-based architecture**, where functionality is organized by domain rather than by technical layer.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/maismel/nextjs-app.git
```

### 2. Navigate to the project folder

```bash
cd nextjs-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

Open your browser and go to:

```
http://localhost:3000
```

---

## 📱 Responsive Design

The application interface is optimized for:

- Desktop screens
- Tablet devices

---

## 🔐 Authentication

The system uses **JWT authentication** to securely manage user sessions and access control.

---

## 🧩 Architecture

The project uses a **feature-based architecture**, which improves:

- scalability
- maintainability
- code organization
- separation of business logic

Each feature is grouped into its own module to make the project easier to maintain and extend.

---

## 📄 Main Use Cases

- Manage employees and their profiles
- Store and edit skills and languages
- Create professional CVs
- Add projects to employee CVs
- Preview CVs before exporting
- Export CVs to PDF format

---

## 🌗 UI Experience

The application includes:

- Modern and clean UI
- Dark / Light theme support
- Table search and sorting
- Structured workflow for CV creation and editing

---

## 📌 Repository

GitHub:  
https://github.com/maismel/nextjs-app
