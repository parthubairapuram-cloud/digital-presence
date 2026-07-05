# BusinessConnect AI ⚡

> **Theme 8: Digital Presence & Customer Experience**
> 
> A premium, full-stack digital experience platform engineered to help agencies, small businesses, and professional service providers establish a powerful online presence, maximize project transparency, and optimize customer journeys.

---

## 🔗 Live Deployments

- **Live Web Interface (Vercel):** [https://digital-presence-llo2.vercel.app](https://digital-presence-llo2.vercel.app)
- **Live Rest API Gateway (Render):** [https://digital-presence-n14d.onrender.com](https://digital-presence-n14d.onrender.com)

### 🔑 Test Credentials
To evaluate both workspaces instantly, use these quick-auth accounts:
- **Client Workspace Login:** `client@businessconnect.ai` / `client123`
- **Admin Control Panel Login:** `admin@businessconnect.ai` / `admin123`

---

## 💡 The Problem
In the modern digital landscape, small businesses and agencies struggle to maintain an unified digital presence. Communication is scattered across emails, project progress is hidden behind closed doors, and onboarding is slow. This lack of transparency and integration degrades the **Customer Experience (CX)**.

## 🌟 The Solution
**BusinessConnect AI** bridges this gap by introducing a unified full-stack customer workspace featuring:
- **Project Transparency:** A live milestone tracking pipeline showing stages (Planning, Design, Development, Testing, Launch), complete with completion percentages, timeline checkboxes, and estimated release dates.
- **Client Hub:** Secure invoice PDF downloads, shared project files directory, and direct support tickets.
- **AI Branding Assistant:** Generative marketing copy tools allowing clients to write business biographies instantly.
- **AI Assistant Widget:** An interactive, rule-based chatbot resolving pricing, consultation booking, and support queries instantly.
- **Admin Control Desk:** Complete client directories, support ticket resolution dashboards, active project progress updaters, and system performance analytics.

---

## 🛠️ Technology Stack

- **Frontend:** React + Vite, Tailwind CSS (for modern UI & glassmorphism), Framer Motion (smooth entrance animations), Lucide React (vector iconography).
- **Backend:** Node.js, Express.js (REST API architecture).
- **Database:** Dual Mongoose/JSON file fallback database. Atlas MongoDB integration is fully supported, with a local JSON file-based database failover for offline work.
- **Security:** JWT Authentication and bcrypt password hashing.

---

## 📂 Project Architecture

```
├── client/                      # React Frontend Application
│   ├── src/
│   │   ├── components/          # GlassCard, Navbar, Footer, FloatingChat
│   │   ├── context/             # AuthContext, ThemeContext, UIContext
│   │   ├── pages/               # Home, Dashboard, Admin, Login, NotFound...
│   │   └── index.css            # Tailwind custom styles & keyframes
│   ├── package.json             # Frontend script metadata
│   └── vercel.json              # Vercel Single-Page-App routing config
│
└── server/                      # Express REST API Backend
    ├── config/                  # MongoDB config & Cloudinary storage gateway
    ├── controllers/             # Auth, Projects, Invoices, Messages, AI controllers
    ├── models/                  # Database schemas (Mongoose & Fallback)
    ├── routes/                  # API endpoint routes (/api/auth, /api/projects...)
    └── utils/                   # Database seeder scripts
```

---

## 💻 Local Setup Instructions

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** installed.

### 2. Configure Environment Variables
Inside `server/`, create a `.env` file containing:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```
*(If `MONGODB_URI` is left blank, the server automatically boots using the local JSON database!)*

### 3. Spin up Backend
```bash
cd server
npm install
npm start
```
*The server will start on http://localhost:5000 and seed demo data.*

### 4. Spin up Frontend
```bash
cd client
npm install
npm run dev
```
*Open http://localhost:5173 to test locally.*

---

## 🔮 Future Scope
1. **Live Collaboration:** Add WebSockets to enable live chat between clients and administrators.
2. **Cloud Storage Integration:** Fully wire up the structured Cloudinary file upload controllers for instant asset sharing.
3. **Advanced LLM Chatbot:** Integrate Anthropic Claude or OpenAI APIs for advanced natural language support queries.
