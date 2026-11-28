# 🌍 SugamPath – AI-Powered Pedestrian Accessibility Platform

**Making every journey safer, smarter, and more accessible.**

SugamPath is an AI-powered pedestrian accessibility platform designed to identify, report, map, and monitor accessibility barriers in public spaces across India. It connects citizens and administrators through technology to encourage inclusive infrastructure and safer pedestrian mobility.

---

## 📌 Problem Statement

Millions of pedestrians, particularly people with disabilities, senior citizens, and individuals with mobility challenges, encounter barriers such as:

- Broken and uneven footpaths.
- Missing wheelchair ramps.
- Blocked pedestrian pathways.
- Unsafe road crossings.
- Missing tactile paving.

These barriers make independent movement difficult. SugamPath aims to make such problems visible and easier to address through a centralized digital platform.

## 💡 Key Features

### 1. Accessibility Map
- Interactive map displaying reported accessibility barriers.
- Location-based visualization of reported issues.
- Helps users identify problematic public areas.

### 2. AI Street Scanner
- Uses Gemini AI for image-based analysis.
- Analyzes uploaded street photographs.
- Identifies potential pedestrian accessibility barriers.

### 3. Smart Route Finder
- Allows users to explore routes between locations.
- Uses mapping and routing services.
- Helps users consider reported accessibility obstacles.

### 4. Community Reporting
- Submit accessibility complaints.
- Upload photographs of barriers.
- Include descriptions and geographical locations.
- Track the progress of submitted reports.

### 5. Admin Dashboard
- Secure administrator access.
- Review and manage submitted reports.
- Update issue statuses.
- Monitor community submissions.

### 6. Audit and Insights
- Organized accessibility reports.
- Overview of reported barriers.
- Insights into recurring accessibility problems.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Web application framework |
| TypeScript | Application development |
| Supabase | Authentication and database |
| PostgreSQL | Data management |
| Gemini AI | Image-based accessibility analysis |
| Leaflet | Interactive mapping |
| OpenStreetMap | Geographic data |
| Vercel | Deployment and hosting |

---

## 📂 Project Structure

```text
SugamPath/
│
├── app/
│   ├── admin/
│   ├── dashboard/
│   ├── login/
│   ├── signup/
│   ├── map/
│   ├── report/
│   └── ...
│
├── components/
│   ├── AuthForm.tsx
│   └── ...
│
├── lib/
│   └── supabase/
│       └── client.ts
│
├── supabase/
│   ├── schema.sql
│   └── demo_seed.sql
│
├── public/
├── .env.example
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- Supabase account
- Gemini API key (for AI scanning)

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SugamPath
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory.

Add the following:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Replace the placeholders with your actual credentials.

**Important:** Never upload `.env.local` or secret API keys to GitHub.

### Step 4: Configure Supabase

1. Create a Supabase project.
2. Open the SQL Editor.
3. Execute `supabase/schema.sql`.
4. Optionally execute `supabase/demo_seed.sql` to insert sample demonstration records.
5. Configure authentication and storage according to the project schema.

### Step 5: Start the Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

---

## 🚀 Deployment

SugamPath is designed for deployment using Vercel.

1. Push the project to GitHub.
2. Open https://vercel.com/.
3. Import your GitHub repository.
4. Configure the required environment variables.
5. Deploy the application.

---

## 🔐 Security

- Supabase authentication for user accounts.
- Role-based administrator access.
- Database Row Level Security (RLS).
- Server-side handling of sensitive AI credentials.
- Protected administrative functionality.

---

## 🌱 Future Scope

- Integration with municipal accessibility systems.
- More advanced AI-based barrier detection.
- Improved wheelchair-accessible route information.
- Real-time accessibility notifications.
- Support for additional Indian languages.
- Community-driven accessibility scoring.

---

## 🎯 Social Impact

SugamPath aims to promote inclusive urban development by connecting citizens with actionable accessibility information. It encourages communities to identify infrastructure problems and supports administrators in monitoring and addressing reported barriers.

**Our Vision: A world where accessibility is not a privilege, but a fundamental part of every public space.**

---

## 👨‍💻 Project Information

**Project Name:** SugamPath  
**Category:** Artificial Intelligence / Smart Cities / Accessibility  
**Primary Focus:** Pedestrian Accessibility and Inclusive Mobility  
**Platform:** Web Application

**SugamPath – Every Path Should Be Accessible.**
