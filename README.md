# CRM System

A web-based CRM system for managing employees, their skills, languages, and professional CVs.  
The application allows users to create, edit, preview, and export CVs in a structured and efficient way.

# Features

- Employee management
- Skills list
- Languages list
- CV creation and editing
- Project management inside CVs
- CV preview
- Export CV to PDF
- Table search and sorting
- Responsive layout optimized for tablet and desktop screens
- Dark / Light theme toggle
- JWT authentication

# Tech Stack

## Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Apollo Client
- GraphQL

# Project Structure

- **app/** – Next.js routing and layouts
- **components/** – Reusable UI components
- **features/** – Feature-based modules
  - **auth/** – Authentication logic and related components
  - **cvs/** – CV management functionality
  - **languages/** – Language management
  - **navigation/** – Sidebar, mobile navigation, and layout components
  - **preview/** – CV preview and export functionality
  - **projects/** – Project management
  - **shared/** – Shared components and utilities used across features
  - **skills/** – Skills management
  - **users/** – Employee/user management
- **helpers/** – Utility functions
- **hooks/** – Custom React hooks
- **lib/** – Library configurations and external integrations

The project follows a **feature-based architecture**, where functionality is organized by domain rather than by technical layer.

# Installation

## Clone the repository
git clone https://github.com/maismel/nextjs-app.git

## Install dependencies
npm install

## Run the development server
npm run dev

Open http://localhost:3000 with your browser to see the result.
