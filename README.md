# Expense Tracker AI

A modern, professional expense tracking application built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

### 🏠 Dashboard
- **Summary Cards**: Total spending, monthly spending, total expenses, and average expense
- **Top Categories**: Visual breakdown of your highest spending categories
- **Recent Expenses**: Quick view of your latest expenses
- **Category Breakdown**: Complete spending analysis with visual progress bars

### 💳 Expense Management
- **Add Expenses**: Easy-to-use form with validation for amount, description, category, and date
- **Edit Expenses**: Modify existing expenses with pre-populated forms
- **Delete Expenses**: Remove expenses with confirmation dialogs
- **Categories**: Food, Transportation, Entertainment, Shopping, Bills, and Other

### 📊 Analytics & Filtering
- **Advanced Filtering**: Filter by category, date range, and search terms
- **Sorting**: Sort expenses by date, amount, or category (ascending/descending)
- **Real-time Search**: Instant search through expense descriptions
- **Export Functionality**: Download expenses as CSV files

### 📱 User Experience
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Professional UI**: Clean, modern interface with intuitive navigation
- **Data Persistence**: All data stored in localStorage for demo purposes
- **Loading States**: Smooth loading indicators and error handling
- **Form Validation**: Real-time validation with helpful error messages

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for modern, responsive design
- **State Management**: React hooks (useState, useEffect, useMemo)
- **Data Persistence**: localStorage API
- **Date Handling**: date-fns library
- **Icons**: Unicode emoji icons for clean, consistent look

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Application**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles and Tailwind CSS
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main application page
├── components/            # React components
│   ├── Dashboard.tsx      # Dashboard with analytics
│   ├── ExpenseForm.tsx    # Add/edit expense form
│   ├── ExpenseList.tsx    # Expense list with filtering
│   └── Navigation.tsx     # Top navigation bar
├── lib/                   # Utility functions
│   ├── storage.ts         # localStorage utilities
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript type definitions
    ├── expense.ts         # Expense-related types
    └── index.ts           # Type exports
```

## Usage Guide

### Adding Your First Expense

1. Click the "Add Expense" tab in the navigation
2. Fill out the form:
   - **Amount**: Enter the expense amount (e.g., 25.99)
   - **Description**: Brief description (e.g., "Lunch at cafe")
   - **Category**: Select from dropdown (Food, Transportation, etc.)
   - **Date**: Choose the expense date
3. Click "Add Expense" to save

### Viewing Dashboard

The dashboard provides a comprehensive overview:
- **Summary cards** show key metrics
- **Top Categories** highlight your biggest spending areas
- **Recent Expenses** display your latest transactions
- **Category Breakdown** shows detailed spending analysis

### Managing Expenses

1. **View All Expenses**: Click "Expenses" tab
2. **Filter Expenses**: Use the filter panel to:
   - Search by description
   - Filter by category
   - Set date ranges
3. **Sort Expenses**: Click column headers to sort by date, amount, or category
4. **Edit**: Click "Edit" next to any expense
5. **Delete**: Click "Delete" to remove an expense
6. **Export**: Click "Export CSV" to download your data

### Advanced Features

- **Responsive Design**: Works on all screen sizes
- **Data Persistence**: Your data persists between sessions
- **Real-time Updates**: All changes are immediately reflected
- **Professional UI**: Modern, clean interface

## Testing the Application

### Feature Checklist

- [ ] Add a new expense with all required fields
- [ ] Verify expense appears in dashboard and expense list
- [ ] Edit an existing expense and confirm changes
- [ ] Delete an expense and verify removal
- [ ] Test filtering by category, date range, and search
- [ ] Try sorting expenses by different criteria
- [ ] Export expenses to CSV file
- [ ] Test responsive design on mobile/tablet
- [ ] Verify data persists after page reload

### Sample Data

To test the application with sample data, add a few expenses like:

1. **Grocery Shopping** - $85.50 - Food - Yesterday
2. **Gas Station** - $45.00 - Transportation - 2 days ago
3. **Movie Tickets** - $28.00 - Entertainment - Last week
4. **Coffee** - $4.75 - Food - Today
5. **Phone Bill** - $65.00 - Bills - This month

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- This is a demo application using localStorage for data persistence
- In a production environment, you would integrate with a backend database
- All data is stored locally in your browser
- Clearing browser data will remove all expenses

## Future Enhancements

Potential improvements for a production version:
- Backend integration with database
- User authentication and multi-user support
- Data synchronization across devices
- More advanced analytics and charts
- Budget setting and alerts
- Receipt photo uploads
- Recurring expense tracking
- Data import from bank statements