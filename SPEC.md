# SYNAPSE - AI Healthcare Intelligence System

## Project Overview
- **Project Name**: SYNAPSE Healthcare System
- **Type**: Full-stack Healthcare Web Application
- **Core Functionality**: Hospital management system with AI-powered diagnosis assistance, patient records, appointments, pharmacy, and analytics
- **Target Users**: Hospital administrators, doctors, nurses

## UI/UX Specification

### Layout Structure
- **Login Page**: Split layout with branding left, login form right
- **Main App**: Fixed sidebar (240px) + topbar (62px) + scrollable main content
- **Responsive**: Desktop-first (1200px+), tablet (768px), mobile (480px)

### Visual Design
- **Theme**: Dark bioluminescent medical futurism
- **Color Palette**:
  - Background: `#050C1A` (deep navy)
  - Surface: `#0D1A30` / `#112038`
  - Primary: `#00FF88` (bioluminescent green)
  - Secondary: `#00C8FF` (cyan)
  - Accent: `#FF3B6B` (crimson)
  - Gold: `#FFB800`
  - Text: `#EDF4FF` (primary), `#7A93C4` (secondary), `#3E567A` (muted)
- **Typography**:
  - Headlines: Fraunces (serif)
  - Body: Josefin Sans
  - Code/Data: IBM Plex Mono
- **Effects**: Glow pulses, ECG animations, hexagonal grid background, smooth transitions

### Components
- Sidebar navigation with categories
- Topbar with live ECG, search, notifications
- Stat cards with hover animations
- Data tables with sorting
- Modal dialogs
- Toast notifications
- Charts (line, doughnut, bar, radar)
- AI Chat interface
- Calendar for appointments

## Functionality Specification

### Authentication (Firebase Google Auth)
- Google OAuth sign-in
- Role selection: Admin, Doctor, Nurse
- Session persistence
- Logout functionality

### Core Features
1. **Dashboard**: Real-time stats, charts, live vitals, recent admissions
2. **Patients**: CRUD operations, search, filter, discharge
3. **Doctors**: Staff roster with ratings and departments
4. **Vitals Monitor**: Live patient vitals with charts
5. **Appointments**: Calendar view, scheduling
6. **Lab Reports**: Test management, results tracking
7. **Pharmacy**: Drug inventory with stock alerts
8. **AI Diagnosis**: Symptom analysis with fallback responses
9. **Analytics**: Revenue, department performance, satisfaction
10. **Profile**: User info, activity stats
11. **Settings**: Theme, alerts, security

### Backend API Endpoints
- `POST /api/auth/login` - Firebase token verification
- `GET /api/patients` - List patients
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Discharge patient
- `GET /api/doctors` - List doctors
- `GET /api/appointments` - List appointments
- `POST /api/appointments` - Create appointment
- `GET /api/lab-reports` - List lab reports
- `GET /api/pharmacy` - List drugs
- `POST /api/ai/diagnosis` - AI diagnosis (fallback)

## Acceptance Criteria
- [ ] Google Authentication works correctly
- [ ] Design matches original HTML exactly
- [ ] All pages render without errors
- [ ] CRUD operations work for patients
- [ ] Charts display correctly
- [ ] AI diagnosis returns intelligent responses
- [ ] Responsive on different screen sizes
- [ ] No console errors

