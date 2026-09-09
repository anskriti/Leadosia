# Leadoosia — Customer Acquisition & Lead Intelligence Platform
> *"Lead Today. Grow Tomorrow."*

A full-stack, production-grade performance marketing and customer acquisition platform engineered for high-ticket vertical markets (Real Estate Developers, Healthcare Clinics, and B2B SaaS).

---

## 🌟 Architecture Overview

The platform delivers three interconnected environments:

1. **Public Marketing Website** (`/`)
   - Immersive, editorial design system with brand navy (`#0A1B3D`), electric blue (`#1E4FD8`), warm white (`#FAFAF8`), and refined green (`#16A34A`).
   - **Interactive Growth Engine**: Visual SVG pipeline simulator showing:
     `Traffic → Customer → Lead → Qualification → Lead Intelligence → Client → Outcome`
   - **Full Site Architecture**: Services Hub with 9 detailed sub-pages, Industries Hub with 3 vertical playbooks, dedicated performance campaign funnels (`/campaigns/[industry]/[campaign]`), filterable Case Studies & Results, Interactive 6-Pillar Growth Audit (`/growth-audit`), interactive Calendar Booking (`/book-a-call`), and Blog.
   - **Lead Capture & Dynamic Forms**: Auto-captures UTM parameters, referrer, and device, evaluates 0–100 scores in real time, and dispatches Meta Pixel + GA4 events.

2. **Growth Control Room (Admin Dashboard at `/admin`)**
   - High-speed, mission-control data-dense operational interface.
   - **Telemetry Overview**: Real-time KPI cards, weekly volume area charts, and full attribution funnel drop-off analytics.
   - **Leads & 0–100 Scoring**: Data table with multi-filters, CSV export, and Lead Detail Slide-Over with transparent scoring breakdown (+25 Budget, +20 Location, +20 Timeline, +15 Requirement, +10 Engagement).
   - **Capacity-Aware Client Matching**: Algorithmic affinity scoring matching leads to active clients based on capacity, location, and budget.
   - **Appointments Calendar**: Scheduled 45-minute growth calls with status updates.
   - **AI SEO Suite**: Live Google SERP preview, AI meta title & description generator, sitemap inspection, and focus keyword density.
   - **Settings & Integrations**: Meta Pixel & Conversions API (CAPI) toggles, GA4, WhatsApp phone number, and immutable security audit log.

3. **Customer Opportunity Portal (Client Dashboard at `/client`)**
   - Soft, trustworthy CRM portal designed specifically for business clients (e.g. Heritage Realty, Apex Dental, CloudSync).
   - Scoped access: Clients only see leads assigned to their account.
   - 1-Click Status Pipeline: `Delivered → Contacted → Interested → Appointment → Converted → Lost`.
   - **Lead Quality Feedback Loop**: Clients can flag leads as *Relevant & Hot*, *Not Relevant*, *Duplicate*, *Wrong Specs*, or *Already Closed*, with direct feedback recalibrating the intelligence engine.

---

## ⚙️ Environment Variables

Create a `.env.local` file in the project root with the following variables:

```bash
# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=+18005550199

# Firebase Client SDK (Optional — automatically runs in reactive demo mode if unconfigured)
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Marketing & Tracking Pixels (Optional)
NEXT_PUBLIC_META_PIXEL_ID=your_meta_pixel_id
NEXT_PUBLIC_GA4_MEASUREMENT_ID=your_ga4_measurement_id
```

> **Note on Firebase**: When Firebase credentials are provided, the application connects directly to Cloud Firestore and Firebase Auth using the secure rules in `firestore.rules`. When unconfigured, the application seamlessly runs on a reactive, pre-seeded local storage service so that the entire demo and forms are 100% interactive out-of-the-box.

---

## 🚀 How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Production Build & Verification**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🚢 How to Deploy

### Option A: Vercel (Recommended for Next.js)
1. Push the repository to GitHub.
2. Import project in [Vercel Dashboard](https://vercel.com).
3. Set your environment variables (`NEXT_PUBLIC_FIREBASE_*`, `NEXT_PUBLIC_META_PIXEL_ID`, etc.).
4. Click **Deploy**. Vercel will automatically run `npm run build` and provision edge CDN routing.

### Option B: Firebase App Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login and initialize:
   ```bash
   firebase login
   firebase init apphosting
   ```
3. Deploy Firestore rules and App Hosting:
   ```bash
   firebase deploy
   ```
