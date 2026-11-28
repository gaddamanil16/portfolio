/** ✏️  Certifications — newest first. Only CKAD is mentioned on the résumé (in Skills). */
export interface Certification {
  name: string;
  issuer: string;
  date?: string; // YYYY-MM
  expires?: string; // YYYY-MM
  credentialId?: string;
  url?: string; // verification link
}

export const certifications: Certification[] = [
  {
    name: 'Certified Kubernetes Application Developer (CKAD)',
    issuer: 'CNCF / The Linux Foundation',
    // TODO: issue date, expiry, credential ID + verification URL (not on résumé); add any other certifications
  },
];
