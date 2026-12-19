# CourseFlow

CourseFlow is a responsive recreation of the provided Stitch academic SaaS export, implemented with HTML5, CSS3, and vanilla JavaScript.

## Pages

- `index.html` - CourseFlow marketing and role overview
- `pages/dashboard.html` - Student degree, course, deadline, and goal dashboard
- `pages/planner.html` - Interactive semester course and conflict-aware timetable planner
- `pages/catalogue.html` - Searchable and filterable course catalogue with course detail modal

## Run locally

Open `index.html` directly, or serve the project from VS Code using Live Server:

```text
Right-click index.html → Open with Live Server
```

All navigation and assets use relative paths. No build step or package installation is required.

## Demo behavior

Catalog filtering, course details, role tabs, timetable conflict resolution, course toggling, saving, search, mobile navigation, notifications, and learning goals work locally. Data is demo data held in browser memory; production authentication, institution SIS data, persistence, and real timetable calculations require backend services.
