import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isRealFirebaseConfigured } from '@/lib/firebase/config';
import { LegalDocument, LegalDocumentType, LegalAcceptance } from '@/types/legal';

const STORAGE_KEYS = {
  LEGAL_DOCS: 'leadosia_legal_documents_v1',
  LEGAL_ACCEPTANCES: 'leadosia_legal_acceptances_v1',
};

function getLocalItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setLocalItem<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage write issues
  }
}

// Initial Draft Templates for the 5 Legal Documents
// All marked status="draft" with mandatory <!-- LEGAL-REVIEW --> comment
export const INITIAL_LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'terms-of-service-v1.0',
    documentType: 'terms-of-service',
    title: 'Terms of Service',
    version: '1.0',
    effectiveDate: '2026-11-01',
    status: 'draft',
    content: `<!-- LEGAL-REVIEW: Draft Terms of Service awaiting legal counsel signoff -->
# Terms of Service

Welcome to Leadoosia. These Terms of Service govern your access to and use of the Leadoosia website, mobile web interfaces, and property discovery services.

## 1. Platform Purpose & Real Estate Model
Leadoosia provides a property discovery, intake coordination, and criteria matching platform for residential resale properties in Kolkata. We facilitate connections between prospective property buyers, property owners, and authorized partner brokers.

## 2. Brokerage & Commercial Terms
- Browsing listings and submitting buying criteria on Leadoosia is free of charge.
- Specific brokerage terms or commission agreements for property transactions are agreed directly between buyers/sellers and the licensed partner broker handling the individual transaction before proceeding.
- Leadoosia does not collect unverified fees or charge mandatory buyer retainers.

## 3. Accuracy of Information & User Responsibilities
- Property owners and partner brokers represent that all listing information, documentation references, and pricing submissions are accurate and authorized.
- Prospective buyers are advised to perform independent physical inspections and obtain independent legal counsel before executing financial commitments.

## 4. Limitation of Liability
Leadoosia provides documentation coordination and marketplace matching assistance. Formal legal due diligence, title opinions, and conveyance deeds must be executed by qualified legal professionals.
`,
    updatedBy: 'system-initial',
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 'privacy-policy-v1.0',
    documentType: 'privacy-policy',
    title: 'Privacy Policy',
    version: '1.0',
    effectiveDate: '2026-11-01',
    status: 'draft',
    content: `<!-- LEGAL-REVIEW: Draft Privacy Policy awaiting legal counsel signoff -->
# Privacy Policy

At Leadoosia, safeguarding your personal data and privacy is our foremost operational standard.

## 1. Information We Collect
- **Contact Credentials**: Name, email address, and phone number when submitting buyer requirements, seller property listings, or partner inquiries.
- **Property Criteria**: Desired Kolkata localities, budget ranges, BHK preferences, and purchase timeline.
- **Ownership Records**: Document labels and property address details provided confidentially for verification desk review.

## 2. Controlled Contact Protection
- We strictly protect buyer and seller phone numbers and email addresses.
- Contact details are never sold, rented, or made publicly accessible on marketplace listings.
- Inquiries are routed only to authorized representatives after preliminary intake verification.

## 3. Data Storage & Security
All records are stored within Google Cloud Firestore and encrypted in transit via TLS 1.3 with strict role-based access controls.
`,
    updatedBy: 'system-initial',
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 'broker-agreement-v1.0',
    documentType: 'broker-agreement',
    title: 'Broker Co-Broking & Inventory Listing Agreement',
    version: '1.0',
    effectiveDate: '2026-11-01',
    status: 'draft',
    content: `<!-- LEGAL-REVIEW: Draft Broker Co-Broking Agreement awaiting legal counsel signoff -->
# Broker Co-Broking & Inventory Listing Agreement

This Agreement sets forth the mutual standards between Leadoosia ("Platform") and the registered Broker or Real Estate Consultant ("Partner Broker").

## 1. Zero Upfront Listing Fee
Listing verified resale residential properties on Leadoosia is free. Partner Brokers incur no subscription fees or marketing charges for placing inventory into the review queue.

## 2. Direct Mandate & Authorization
The Partner Broker confirms that all properties submitted represent genuine resale inventory where the Partner Broker holds direct seller mandate, written authorization, or exclusive representation.

## 3. Desk Verification & Publishing Approval
All submitted inventory is held in administrative review (Pending Review) until verified by the Leadoosia property desk. Badges ("Seller Confirmed", "Documents Seen", "Visited by Leadoosia") are applied solely by authorized Leadoosia staff.

## 4. Success-Based Commission Sharing
Commission sharing terms on closed property transactions are agreed on a success-fee basis per deal between Leadoosia and the Partner Broker.

## 5. Listing Maintenance & Availability
Partner Brokers agree to maintain current availability status using the "Confirm still available" verification action and promptly notify the desk when a property is under contract or sold.
`,
    updatedBy: 'system-initial',
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 'disclaimer-v1.0',
    documentType: 'disclaimer',
    title: 'Marketplace & Legal Disclaimer',
    version: '1.0',
    effectiveDate: '2026-11-01',
    status: 'draft',
    content: `<!-- LEGAL-REVIEW: Draft Disclaimer awaiting legal counsel signoff -->
# Marketplace & Legal Disclaimer

## 1. General Marketplace Information
All property descriptions, photographs, measurements, and pricing indications presented on Leadoosia are provided for general informational and discovery purposes.

## 2. Independent Verification Required
While Leadoosia's property desk conducts preliminary seller confirmation and document availability checks:
- Prospective buyers must verify original title deeds, sanction plans, tax receipts, and municipal records with their own qualified legal counsel before payment.
- Physical site inspections must be conducted in person.

## 3. No Direct Financial Guarantees
Leadoosia does not guarantee property appreciation, resale speed, or specific financing terms from third-party lending institutions.
`,
    updatedBy: 'system-initial',
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 'cookie-policy-v1.0',
    documentType: 'cookie-policy',
    title: 'Cookie & Tracking Policy',
    version: '1.0',
    effectiveDate: '2026-11-01',
    status: 'draft',
    content: `<!-- LEGAL-REVIEW: Draft Cookie Policy awaiting legal counsel signoff -->
# Cookie & Tracking Policy

Leadoosia uses essential session cookies and performance telemetry to deliver secure authentication and smooth navigation.

## 1. Strictly Necessary Cookies
Essential for user login sessions, security tokens, and account state persistence.

## 2. Analytics
Anonymized telemetry to observe page load performance, layout responsiveness, and error events.

## 3. Managing Preferences
You can modify your browser settings to reject non-essential cookies at any time.
`,
    updatedBy: 'system-initial',
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
];

export const LegalService = {
  /**
   * Retrieve all legal documents (Admin view, includes drafts & revisions)
   */
  async getAllLegalDocuments(): Promise<LegalDocument[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'legalDocuments'));
        if (!snap.empty) {
          return snap.docs.map((d) => ({ id: d.id, ...d.data() } as LegalDocument));
        }
      } catch (err) {
        console.warn('Firestore getAllLegalDocuments failed, falling back:', err);
      }
    }
    return getLocalItem<LegalDocument[]>(STORAGE_KEYS.LEGAL_DOCS, INITIAL_LEGAL_DOCUMENTS);
  },

  /**
   * Get the latest APPROVED document of a specific type (Public view)
   * Returns null if no approved document exists.
   */
  async getLatestApprovedDocument(type: LegalDocumentType): Promise<LegalDocument | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(
          collection(db, 'legalDocuments'),
          where('documentType', '==', type),
          where('status', '==', 'approved')
        );
        const snap = await getDocs(q);
        if (!snap.empty) {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as LegalDocument));
          list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
          return list[0];
        }
      } catch (err) {
        console.warn(`Firestore getLatestApprovedDocument(${type}) failed:`, err);
      }
    }

    const localList = getLocalItem<LegalDocument[]>(STORAGE_KEYS.LEGAL_DOCS, INITIAL_LEGAL_DOCUMENTS);
    const approved = localList.filter((d) => d.documentType === type && d.status === 'approved');
    approved.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    return approved[0] || null;
  },

  /**
   * Create or update a legal document (Admin only)
   */
  async saveLegalDocument(docData: Omit<LegalDocument, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<LegalDocument> {
    const now = new Date().toISOString();
    const docId = docData.id || `${docData.documentType}-v${docData.version}`;
    const fullDoc: LegalDocument = {
      ...docData,
      id: docId,
      createdAt: now,
      updatedAt: now,
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'legalDocuments', docId), fullDoc);
      } catch (err) {
        console.error('Firestore saveLegalDocument failed:', err);
        throw err;
      }
    }

    const all = await this.getAllLegalDocuments();
    const existingIndex = all.findIndex((d) => d.id === docId);
    let updatedList: LegalDocument[];
    if (existingIndex >= 0) {
      updatedList = all.map((d) => (d.id === docId ? fullDoc : d));
    } else {
      updatedList = [fullDoc, ...all];
    }
    setLocalItem(STORAGE_KEYS.LEGAL_DOCS, updatedList);
    return fullDoc;
  },

  /**
   * Record a legal agreement acceptance (e.g. Broker Agreement during onboarding).
   * Persists serverTimestamp to Firestore for audit compliance.
   */
  async recordLegalAcceptance(acceptance: Omit<LegalAcceptance, 'id' | 'acceptedAt'> & { id?: string }): Promise<LegalAcceptance> {
    const nowIso = new Date().toISOString();
    const id = acceptance.id || `accept-${acceptance.userId}-${Date.now()}`;
    const docId = acceptance.documentId || `${acceptance.documentType}-v${acceptance.version}`;
    const firestoreRecord = {
      ...acceptance,
      id,
      documentId: docId,
      acceptedAt: serverTimestamp(),
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'legalAcceptances', id), firestoreRecord);
      } catch (err) {
        console.error('Firestore recordLegalAcceptance failed:', err);
        throw err;
      }
    }

    const localRecord: LegalAcceptance = {
      ...acceptance,
      id,
      documentId: docId,
      acceptedAt: nowIso,
    };
    const localList = getLocalItem<LegalAcceptance[]>(STORAGE_KEYS.LEGAL_ACCEPTANCES, []);
    setLocalItem(STORAGE_KEYS.LEGAL_ACCEPTANCES, [localRecord, ...localList]);
    return localRecord;
  },

  /**
   * Check whether a user has a valid legal acceptance on file for the latest approved broker agreement.
   * Required before an administrator can activate a broker partner.
   */
  async checkBrokerAgreementAcceptance(userId: string): Promise<{ valid: boolean; latestDoc: LegalDocument | null; reason?: string }> {
    const latestDoc = await this.getLatestApprovedDocument('broker-agreement');
    if (!latestDoc) {
      return {
        valid: false,
        latestDoc: null,
        reason: 'No approved Broker Co-Broking Agreement is currently active in the Legal Compliance Manager. Please publish an approved agreement at /admin/legal first.',
      };
    }

    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(
          collection(db, 'legalAcceptances'),
          where('userId', '==', userId),
          where('documentType', '==', 'broker-agreement'),
          where('version', '==', latestDoc.version)
        );
        const snap = await getDocs(q);
        if (!snap.empty) {
          return { valid: true, latestDoc };
        }
      } catch (err) {
        console.warn('Firestore checkBrokerAgreementAcceptance failed, checking local storage:', err);
      }
    }

    // Local storage fallback check
    const localList = getLocalItem<LegalAcceptance[]>(STORAGE_KEYS.LEGAL_ACCEPTANCES, []);
    const match = localList.find(
      (a) => a.userId === userId && a.documentType === 'broker-agreement' && a.version === latestDoc.version
    );
    if (match) {
      return { valid: true, latestDoc };
    }

    return {
      valid: false,
      latestDoc,
      reason: `Partner has not accepted the latest approved Broker Co-Broking Agreement (Version ${latestDoc.version}, Effective ${latestDoc.effectiveDate}). The partner must review and accept this version during onboarding before partner activation.`,
    };
  },
};
