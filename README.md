# MES Angular Project - Admin Portal

This is a new Angular project for the **Manufacturing Execution System (MES)**.  
It is built with **Angular 21** and **Node.js 20**, following best practices for scalable and maintainable frontend applications.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [Project Structure](#project-structure)
- [Version Control](#version-control)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)

---

## Prerequisites

Before you start, ensure you have the following installed:

- **Node.js** 20.x
- **Angular CLI** 21.x
- **npm** >= 9.x

Check versions:

```bash
node -v
ng version
npm -v
```

---

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
```

2. Install dependencies:

```bash
npm install
```

---

## Running the Application

Start the development server:

```bash
ng serve
```

Open your browser at:

```
http://localhost:4200
```

The app will automatically reload when you change any source files.

---

## Building for Production

Build the application for production:

```bash
ng build --prod
```

The output will be in the `dist/` folder.

---

## Project Structure

```
src/
  app/            # Angular application code (components, services, modules)
  assets/         # Static assets (images, styles, fonts)
  environments/   # Environment-specific configurations
  index.html      # Main HTML page
  styles.css      # Global styles
```

---

## Version Control

- Angular: 21.x
- Node.js: 20.x
- npm: 9.x

---

## Notes

- Follow Angular best practices for component, service, and module organization.
- Ensure Node.js and Angular CLI versions match the prerequisites.
- Use environment files for dev, staging, and production configurations.

---

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/branch-name`
3. Commit your changes: `git commit -m "Description of changes"`
4. Push to the branch: `git push origin feature/branch-name`
5. Create a Pull Request
