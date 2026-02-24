# User Management

A demo web application for managing users, built with Node.js, Express, and EJS templating.

---

## Overview

User Management is a server-rendered web app that demonstrates core user CRUD (Create, Read, Update, Delete) operations. It serves as a practical demonstration of back-end web development fundamentals using Node.js with a traditional MVC-style structure.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express.js |
| Templating | EJS |
| Styling | CSS |

---

## Project Structure

```
User-management/
├── public/
│   └── css/             # Stylesheets
├── server/              # Server-side logic (routes, controllers)
├── views/               # EJS templates
├── app.js               # Application entry point
├── package.json
└── package-lock.json
```

---

## Features

- View a list of all users
- Add new users
- Edit existing user details
- Delete users
- Server-rendered pages via EJS templates

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kemal-Sogut/User-management.git
   cd User-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   node app.js
   ```

   The app will be available at `http://localhost:3000` by default.

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

*Built by [Kemal Sogut](https://github.com/Kemal-Sogut)*
