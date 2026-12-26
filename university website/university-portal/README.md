# UNIVERSITY PORTAL — Frontend Web Application

A modern, responsive, multi-role **University Management Portal** built strictly with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** using Lucide Icons, Chart.js, and Google Fonts (`Plus Jakarta Sans`).

## Portals & Demo Credentials

Open `index.html` in any modern browser (or serve via a static HTTP server) and select one of the three roles:

| Role | ID | Password | Landing Page |
| :--- | :--- | :--- | :--- |
| **Student** | `STU2026001` | `Student123` | `dashboard.html` |
| **Teacher** | `TCH2026001` | `Teacher123` | `teacher-dashboard.html` |
| **Staff** | `STF2026001` | `Staff123` | `staff-dashboard.html` |

## Key Features

- **Simulated Multi-Role Auth & Authorization (`js/auth.js`)**: Role-based login validation, `localStorage` session persistence, automatic redirection for unauthorized page access, and clean logout.
- **Student Portal**: Dashboard with animated KPIs & Chart.js visualizations, Courses with detail modals, Weekly Timetable (Mon–Sat), Attendance tracking, Grades & transcript breakdown, Assignment filtering & simulated submission, Fees & Payments, and Documents preview.
- **Teacher Portal**: Teaching Dashboard, My Classes, Student Attendance marking (`Present` / `Late` / `Absent`), Assignment creation & editing, Submission Grading with marks & feedback, and searchable Student Directory.
- **Staff Portal**: Administrative Dashboard, Student Records registry, Student Services request status management, Staff & Faculty Directory, and Tasks & Approvals workflow.
- **Shared Capabilities**: Collapsible sidebar, mobile drawer navigation, global page quick-search, Light/Dark theme switcher, editable user profile, and persistent announcements with read/unread tracking.
