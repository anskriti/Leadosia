# Leadoosia Production Launch Checklist & Deployment Guide

> **Target Project:** `leadosia-ee9ad` (Firebase Spark Free Plan) / Vercel Production  
> **Brand Identity:** Leadoosia (double "o" is intentional — never alter logo or spelling)  
> **Primary Business Focus:** Kolkata Resale Residential Property (Flats & Independent Houses)

---

## 1. Human & Operational Prerequisites (Must be completed before deployment)

Before enabling public access or running production deployment commands, human operators must complete and verify the following operational tasks:

- [ ] **1. Lawyer-Reviewed Legal Documents Uploaded & Approved:**
  - Login to `/admin/legal` using an initial admin account.
  - Upload lawyer-approved markdown texts for:
    1. `broker-agreement` (Version 1.0)
    2. `terms-of-service` (Version 1.0)
    3. `privacy-policy` (Version 1.0)
  - Ensure each document status is set to **`approved`**. The system security rules strictly reject partner activation and user acceptance records referencing unapproved or non-existent documents.

- [ ] **2. First Administrator Seeded in Firebase Console:**
  - Create the primary admin user in Firebase Authentication (Email/Password or Google).
  - In Firebase Console > Firestore Database, create or update `/users/{adminUid}` with:
    ```json
    {
      "email": "admin@leadosia.com",
      "displayName": "Primary Admin",
      "role": "admin",
      "status": "active",
      "isVerified": true,
      "createdAt": "<ISO_TIMESTAMP>"
    }
    ```
  - Verify that only designated founding team members have `role: "admin"`.

- [ ] **3. Real Property Photos & Media Assets:**
  - Verify that mock / sample Unsplash placeholders are replaced with genuine high-resolution Kolkata resale property photos.
  - Ensure uploaded property images reside in Firebase Storage under `/properties/{propertyId}/` with valid content types (`image/jpeg`, `image/png`, `image/webp`).

- [ ] **4. Founders' Details & Identity:**
  - Audit the About page (`/about`) and team profiles: ensure all names, credentials, Kolkata office address, and partner bio information are authentic and vetted.

- [ ] **5. Dedicated Business Phone / SIM & Official Social Links:**
  - Verify `NEXT_PUBLIC_CONTACT_PHONE` and WhatsApp numbers correspond to an active business SIM.
  - Confirm all social media icons in the footer and contact sections point to live, registered Leadoosia company handles (no dead anchors or unverified third parties).

- [ ] **6. Production Domain & URL Configuration:**
  - Ensure DNS for `leadosia.com` (and `www.leadosia.com`) is correctly routed to Vercel.
  - Verify `NEXT_PUBLIC_SITE_URL` in Vercel Production Environment Variables is set to `https://leadosia.com` (without trailing slash).

- [ ] **7. Security Credentials & Token Rotation:**
  - Regenerate any compromised or shared Vercel deployment tokens and Firebase service account keys.
  - Ensure no service account keys or private secrets are present in `.env.vercel.production` or git history.

- [ ] **8. Firebase App Check Activation:**
  - In Firebase Console > App Check, register the web app with reCAPTCHA Enterprise or reCAPTCHA v3.
  - Add App Check enforcement once testing in staging is validated to mitigate automated bot abuse on public intake forms (`leads`, `partners`, `brokerEnquiries`, `waitlistEnquiries`).

- [ ] **9. Feature Flags Verification:**
  - Ensure feature flags in `lib/featureFlags.ts` reflect intended launch state:
    - `publicLaunch`: Set to `true` when ready for public traffic.
    - `ivf`: `false` (hidden & blocked by middleware).
    - `b2b`: `false` (hidden & blocked by middleware).
    - `newProjects`: `false` (hidden & blocked by middleware).
    - `resources`: `false` (agency resources hidden).

---

## 2. Step-by-Step Production Deployment Order

> **CRITICAL RULE:** Deploy dependencies from bottom to top: **Security Rules -> Database Indexes -> Application Code**. Deploying code before rules or indexes will cause queries and form submissions to fail for live users.

### Step 2.1: Pre-Deployment Backup
1. In Google Cloud / Firebase Console, create an on-demand Firestore export to Google Cloud Storage:
   ```bash
   gcloud firestore export gs://leadosia-backups/pre-launch-$(date +%Y%m%d%H%M)
   ```
2. Export Authentication user list:
   ```bash
   firebase auth:export users_backup.json --project leadosia-ee9ad
   ```

### Step 2.2: Run Backward Compatibility Migration (Manual Verification)
1. On a local machine with service account credentials, execute the migration dry run first:
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json node scripts/migrate-legacy-documents.cjs
   ```
2. Verify output summary (properties, users, buyerRequirements, sellers).
3. If updates are required, execute with the `--execute` flag:
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json node scripts/migrate-legacy-documents.cjs --execute
   ```

### Step 2.3: Deploy Firestore & Storage Security Rules
1. Inspect the rules diff:
   ```bash
   git diff firestore.rules storage.rules
   ```
2. Validate syntax:
   ```bash
   npx firebase-tools deploy --only firestore:rules,storage --project leadosia-ee9ad
   ```
3. Confirm in Firebase Console that rules are live and active.

### Step 2.4: Deploy Firestore Compound Indexes
1. Inspect `firestore.indexes.json` diff.
2. Deploy indexes:
   ```bash
   npx firebase-tools deploy --only firestore:indexes --project leadosia-ee9ad
   ```
3. **WAIT** in Firebase Console until all building indexes show status **Enabled** (typically 3–10 minutes). Do not proceed to code deployment until all indexes are green.

### Step 2.5: Deploy Next.js Application to Vercel
1. Verify the branch builds cleanly:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
2. Merge `redesign/property-first` into `main` (never force-push):
   ```bash
   git checkout main
   git merge redesign/property-first
   git push origin main
   ```
3. In Vercel Dashboard, confirm that the production build completes with 0 errors.

---

## 3. Rollback Plan

If unexpected failures occur in production post-deployment:

1. **Immediate Code Rollback:**
   - In Vercel Dashboard > Deployments, click the previous stable deployment and select **Instant Rollback**.
   - This takes effect in < 15 seconds without rebuilding.

2. **Rules Rollback (if necessary):**
   - Check out the previous commit of `firestore.rules` and `storage.rules`:
     ```bash
     git checkout 967f36d -- firestore.rules storage.rules
     npx firebase-tools deploy --only firestore:rules,storage --project leadosia-ee9ad
     ```

3. **Data Restoration (if corrupted):**
   - Restore Firestore from the GCS bucket snapshot taken in Step 2.1:
     ```bash
     gcloud firestore import gs://leadosia-backups/pre-launch-<TIMESTAMP>
     ```

---

## 4. Smoke-Test Checklist on Test Project Before Launch

Before running the production deployment against `leadosia-ee9ad`, execute this end-to-end smoke test on the emulator or an isolated Firebase test project (`leadosia-test`):

### A. Public Forms & Lead Intake
- [ ] Submit **Buyer Requirement** form on `/real-estate`: verify consent required, document created with `status: "active"`, and returns confirmation.
- [ ] Submit **Seller Property Intake** form on `/real-estate/sell`: verify consent required, non-whitelisted fields rejected, created with `verificationStatus: "submitted"`.
- [ ] Submit **Broker Partnership Enquiry** on `/partners`: verify `partnerType: "broker"` allowed, other partner types denied, public read denied.
- [ ] Submit **Waitlist Enquiry** on `/partners`: verify public create succeeds, public read denied.
- [ ] Submit **General Contact Form** on `/contact`: verify lead created with `vertical: "real-estate"` and SLA timers.

### B. Broker Flow & Dashboard
- [ ] Register new broker account with email/password.
- [ ] Complete broker onboarding step: verify cannot self-assign `status: "active"` or `isVerified: true`.
- [ ] Sign / accept Broker Agreement: verify acceptance recorded with server timestamp and version matching latest approved agreement.
- [ ] Submit property listings up to 5: verify client-side cap alerts user on 6th attempt.
- [ ] Verify broker cannot alter badges (`sellerConfirmed`, `documentsSeen`, `visitedByLeadoosia`) or set `isPubliclyListed: true`.
- [ ] In broker dashboard, click "Confirm still available": verify `lastConfirmedAt` updates with server timestamp.
- [ ] Attempt to read another broker's listing directly: verify denied by security rules.

### C. Admin Desk Operations
- [ ] Sign in as admin: access `/admin/brokers`, `/admin/properties`, `/admin/legal`.
- [ ] In `/admin/brokers`, attempt to activate a partner who has NOT signed the latest approved agreement: verify activation is **blocked** with an explicit error dialog.
- [ ] In `/admin/brokers`, activate a partner who HAS accepted the agreement: verify status updates to `active`.
- [ ] In `/admin/properties`, review submitted listing, toggle badges (`Documents Seen`, `Visited by Leadoosia`), and approve for marketing: verify listing appears on public search.

### D. Security & Redirection Verification
- [ ] Visit `/ivf`, `/partners/ivf`, `/partners/builders`, `/services`, `/blog`: verify all disabled routes return 307 redirect to `/` or 404 for unauthenticated visitors.
- [ ] Open sitemap (`/sitemap.xml`): verify only live public routes are indexed (`/`, `/real-estate`, `/real-estate/sell`, `/partners`, `/about`, `/contact`, `/terms`, `/privacy`).
- [ ] Test malicious markdown in `/admin/legal` or property description (`[Click](javascript:alert(1))`, `<script>`): verify neutralized to safe links or plain text.

---
*Document Version: 1.0 (Phase 4 Final)*  
*Prepared for: Leadoosia Engineering & Property Operations*
