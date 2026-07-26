# LegalEase AI

A professional React application for document intelligence, built with Vite and Vanilla CSS. This application serves as a prototype for searching, uploading, and examining legal documents with an AI-assisted chat interface and a built-in citation panel.

## Features

- **Dashboard**: High-level overview of indexed documents, active matters, search activity, and response times.
- **AI Legal Chat**: A natural language chat interface to interact with your indexed document library.
- **Citation Panel**: View detailed citation cards referencing the specific sections of uploaded documents used to answer queries.
- **Document Upload**: Simulate the process of uploading, OCR-scanning, and indexing new legal documents.
- **Search History**: Track and review past queries for quick recall.
- **Responsive Layout**: Adapts gracefully to desktop and tablet sizes.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd legalease-app
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the local development server:

```bash
npm run dev
```

Then, open the URL provided in your terminal (usually `http://localhost:5173`) to view the application in your browser.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Styling**: Vanilla CSS (with modern CSS variables for design tokens)

## Usage Notes

- **Login Simulation**: The application uses a simulated login environment. You can click "Use demo credentials" to auto-fill the login form and proceed to the app.
- **Mock Data**: Since this is a prototype, all document records, chat answers, and file uploads are simulated using predefined mock data.

## Folder Structure

```
src/
  components/  # Reusable UI components (Sidebar, Topbar, Toast, etc.)
  pages/       # Main view pages (Dashboard, Chat, Upload, History)
  context/     # Global state management using React Context
  styles/      # Global and utility CSS files
  utils/       # Mock data and helper functions
```
