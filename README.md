# churchwebsite
# BLCI Church Management System

A web-based administration platform for **Bread of Life Church International (BLCI)**, built to manage church operations including ministry applications, member data, and dynamic content delivery.

## Overview

This system provides a secure admin panel for church staff to manage ministry applicants and related records, with a responsive public-facing interface styled to reflect the church's black-and-gold visual identity.

## Features

- **Ministry Applicants Management** — Admin panel for viewing, processing, and deleting applicant records
- **Dynamic Content Loading** — AJAX/fetch-based data loading for a smoother, faster user experience without full page reloads
- **Secure Data Handling** — Prepared statements used throughout to prevent SQL injection
- **Stored Procedures** — Core data insertion and retrieval logic implemented via MySQL stored procedures
- **Responsive Design** — Mobile-friendly layout with adaptive components for different screen sizes

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | PHP, MySQLi |
| Database | MySQL (stored procedures, prepared statements) |
| Frontend | HTML, CSS, JavaScript (fetch API / AJAX) |
| Fonts | Cormorant Garamond, Jost |
| Design Theme | Black & Gold |

## Project Structure

```
blci-church-system/
├── admin/              # Admin panel pages and controllers
│   ├── applicants/     # Ministry applicants management (view, delete, AJAX endpoints)
│   └── ...
├── includes/           # Shared PHP includes (DB connection, auth, helpers)
├── assets/
│   ├── css/            # Stylesheets (responsive layouts)
│   ├── js/             # Client-side scripts (AJAX handlers)
│   └── images/         # Logos, icons, images
├── sql/                # Stored procedures and schema definitions
└── index.php           # Public-facing entry point
```

> Adjust this structure to match your actual folder layout.

## Getting Started

### Prerequisites

- PHP 7.4+ (with MySQLi extension enabled)
- MySQL / MariaDB
- A local server environment (e.g. XAMPP, WAMP, or LAMP)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd blci-church-system
   ```
2. Import the database schema and stored procedures:
   ```bash
   mysql -u <username> -p <database_name> < sql/schema.sql
   ```
3. Configure database credentials in `includes/db.php` (or your config file):
   ```php
   $host = "localhost";
   $user = "your_username";
   $pass = "your_password";
   $db   = "blci_db";
   ```
4. Start your local server and navigate to the project in your browser:
   ```
   http://localhost/blci-church-system/
   ```

## Usage

- Access the admin panel at `/admin/` and log in with staff credentials.
- Manage ministry applicants: view submissions, review details, and delete records as needed.
- Public pages dynamically load content via AJAX for a seamless experience.

## Security Notes

- All database queries use prepared statements or stored procedures with bound parameters.
- Ensure `includes/` and configuration files are not publicly accessible in production.
- Use HTTPS and proper session handling in any live deployment.

## Roadmap

- [ ] Expand admin panel to cover member and event management
- [ ] Add role-based access control for staff accounts
- [ ] Add audit logging for admin actions

## License

Specify your license here (e.g. MIT, or "All rights reserved — Bread of Life Church International").

## Contact

For questions about this project, reach out to the development team at BLCI.
