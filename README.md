# FHIR Patient Management System

A React TypeScript application for managing patient data using FHIR.

## Tech Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **Context API** for state management
- **CSS3** with custom styling
- **Vite** for development and building

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Start development server
npm run dev
```

### Usage
1. Navigate to `http://localhost:5173/patients` to view the patient list
2. Click "View Details" on any patient to see comprehensive information
3. Use the "Back to Patient List" link to return to the main view

## Project Structure
```
src/
├── components/             # React components
│   ├── PatientList.tsx     # Patient overview
│   └── PatientDetail.tsx   # Individual patient details
├── contexts/               # Context API implementation  
│   ├── PatientContext.tsx  # Context definition & hooks
│   └── PatientProvider.tsx # Provider component
├── services/               # Data layer
│   └── fhirService.ts      # FHIR service
├── types/                  # TypeScript definitions
│   └── patientType.ts      # FHIR Patient interfaces
└── App.tsx                 # Main application
```

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build
```