import { DataService } from './lib/firebase/firestore';
import { getFirebaseConnectionStatus, isRealFirebaseConfigured, auth, db } from './lib/firebase/config';
import { doc, getDoc } from 'firebase/firestore';

async function testIvfSubmission() {
  console.log('=== IVF SUBMISSION DIAGNOSTIC TEST ===');
  const connStatus = getFirebaseConnectionStatus();
  console.log('Connection Status:', connStatus);
  console.log('isRealFirebaseConfigured:', isRealFirebaseConfigured);
  console.log('Firestore db initialized:', Boolean(db));
  console.log('Auth currentUser:', auth?.currentUser ? { uid: auth.currentUser.uid } : 'unauthenticated');

  try {
    console.log('\n--- Attempting DataService.createIvfRequirement ---');
    const req = await DataService.createIvfRequirement({
      cityPreference: 'Kolkata',
      preferredLocations: ['Salt Lake', 'New Town'],
      serviceInterest: 'IVF (In Vitro Fertilization)',
      consultationMode: 'in_person',
      preferredLanguage: 'English',
      budgetRange: '₹1,50,000 - ₹2,50,000',
      timeline: 'Within 1-3 months',
    });
    console.log('createIvfRequirement result returned successfully:');
    console.log('id:', req.id);
    console.log('patientReference:', req.patientReference);

    if (db && auth) {
      console.log(`\n--- Signing in as admin to verify persistence in Firestore ---`);
      try {
        const { signInWithEmailAndPassword } = await import('firebase/auth');
        const cred = await signInWithEmailAndPassword(auth, 'admin@leadosia.com', 'Leadosia2026!');
        console.log('Signed in as admin:', cred.user.email, cred.user.uid);
        
        const snap = await getDoc(doc(db, 'ivfRequirements', req.id));
        console.log('Document exists in Firestore:', snap.exists());
        if (snap.exists()) {
          console.log('Document successfully verified in Firestore! Data:', {
            id: snap.id,
            patientReference: snap.data()?.patientReference,
            serviceInterest: snap.data()?.serviceInterest,
            cityPreference: snap.data()?.cityPreference,
          });
        }
      } catch (readErr: any) {
        console.error('Admin getDoc failed:', readErr?.code, readErr?.message);
      }
    }
  } catch (err: any) {
    console.error('createIvfRequirement FAILED:');
    console.error('code:', err?.code);
    console.error('message:', err?.message);
    console.error('full error:', err);
  }
}

testIvfSubmission();
