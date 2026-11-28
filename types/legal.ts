export type LegalDocumentType =
  | 'terms-of-service'
  | 'privacy-policy'
  | 'broker-agreement'
  | 'disclaimer'
  | 'cookie-policy';

export type LegalDocumentStatus = 'draft' | 'approved';

export interface LegalDocument {
  id: string;
  documentType: LegalDocumentType;
  title: string;
  version: string; // e.g. "1.0", "1.1"
  effectiveDate: string; // YYYY-MM-DD
  status: LegalDocumentStatus;
  content: string; // Sanitized markdown source
  pdfUrl?: string; // Optional direct PDF link
  updatedBy: string;
  updatedAt: string;
  createdAt: string;
}

export interface LegalAcceptance {
  id: string;
  userId: string;
  documentType: LegalDocumentType;
  documentId?: string;
  version: string;
  acceptedAt: any;
  agreementSignedCopyUrl?: string;
}
