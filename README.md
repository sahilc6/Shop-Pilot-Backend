# 🛒 ShopPilot

ShopPilot is a comprehensive modern e-commerce and retail management solution. This repository is structured as a monorepo containing three distinct parts of the platform:

1. **📱 Shop-Pilot (Mobile App)**: A React Native / Expo application for customers and store managers.
2. **🌐 shoppilot (Web Dashboard)**: A React-based web application providing administrative, analytical, and management features.
3. **⚙️ SmartShop-Backend (API)**: A robust Node.js / Express backend powering the entire platform.

---

## 🏗️ Project Structure

```text
ShopPilot/
├── Shop-Pilot/            # Mobile Application (React Native / Expo)
├── SmartShop-Backend/     # Core API Services (Node.js, Express, MongoDB)
└── shoppilot/             # Web Application Dashboard (React)
```

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your local development environment:
- **Node.js** (v18.x or higher)
- **npm** or **yarn** or **pnpm**
- **MongoDB** (Local instance or MongoDB Atlas URI)
- **Expo CLI** (for mobile app development)

---

### 1. Backend Setup (`SmartShop-Backend`)

The backend serves as the central data and authentication hub for both the mobile and web applications.

#### Installation
```bash
cd SmartShop-Backend
npm install
```

#### Environment Variables
Create a `.env` file in the `SmartShop-Backend` directory. You will need variables such as:
```env
PORT=5008
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
NODE_ENV=development
```

#### Running the Server
```bash
npm start
# or for development with nodemon:
npm run dev
```
*The server will start on http://localhost:5008.*

---

### 2. Mobile App Setup (`Shop-Pilot`)

The mobile application is built using Expo and React Native.

#### Installation
```bash
cd Shop-Pilot
npm install
```

#### Running the App
```bash
npm start
```
*Use the Expo Go app on your physical device, or launch an iOS Simulator / Android Emulator to view the app.*

---

### 3. Web Dashboard Setup (`shoppilot`)

The web dashboard is built using React (Create React App).

#### Installation
```bash
cd shoppilot
npm install
```

#### Running the Dashboard
```bash
npm start
```
*The web app will start on http://localhost:8080 (or port 3000 by default).*

---

## 🛠️ Tech Stack

- **Frontend**: React, React Native, Expo
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: Express Session, JWT (if applicable)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
