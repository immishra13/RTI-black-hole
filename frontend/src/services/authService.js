import { auth, db, isFirebaseConfigured } from '../firebase/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { DEMO_USERS, getStoredUsers, saveStoredUsers } from './mockDb';

export const authService = {
  /**
   * Fetch user profile from Firestore users/{uid}.
   */
  getUserProfile: async (uid) => {
    if (isFirebaseConfigured && db) {
      try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          return userSnap.data();
        }
      } catch (err) {
        console.warn('Failed to fetch user profile from Firestore:', err.message);
      }
    }
    const users = getStoredUsers();
    return users.find(u => u.uid === uid) || null;
  },

  /**
   * Log in user with email & password via Firebase Auth & Firestore.
   */
  login: async (email, password) => {
    if (isFirebaseConfigured && auth) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const fbUser = userCredential.user;

        // Fetch user profile from Firestore users/{firebaseUid}
        if (db) {
          const userRef = doc(db, 'users', fbUser.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const profile = userSnap.data();
            console.log('⚡ [Auth] Loaded user profile from Firestore:', profile);
            return profile;
          } else {
            // Gracefully handle missing user doc by creating default citizen doc in Firestore
            const newProfile = {
              uid: fbUser.uid,
              name: fbUser.displayName || email.split('@')[0],
              email: email.toLowerCase(),
              role: 'citizen',
              departmentId: null,
              isActive: true,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };
            await setDoc(userRef, newProfile);
            return newProfile;
          }
        }
      } catch (err) {
        console.warn('Firebase login attempt failed, falling back to local credentials lookup:', err.message);
        throw err;
      }
    }

    // Local DB lookup fallback
    const users = getStoredUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      const newCitizen = {
        uid: `user-${Date.now()}`,
        name: email.split('@')[0],
        email,
        role: 'citizen',
        createdAt: new Date().toISOString()
      };
      users.push(newCitizen);
      saveStoredUsers(users);
      return newCitizen;
    }

    return user;
  },

  /**
   * Register a new Citizen in Firebase Auth & Firestore users/{uid}.
   * Public registration strictly enforces role: 'citizen'.
   */
  registerCitizen: async ({ name, email, password, phone }) => {
    if (isFirebaseConfigured && auth) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const fbUser = userCredential.user;

        const newProfile = {
          uid: fbUser.uid,
          name: name || fbUser.displayName || email.split('@')[0],
          email: email.toLowerCase(),
          phone: phone || '',
          role: 'citizen', // Strictly enforced citizen role
          departmentId: null,
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        if (db) {
          const userRef = doc(db, 'users', fbUser.uid);
          await setDoc(userRef, newProfile);
          console.log('⚡ [Auth] Created new Citizen profile in Firestore users/', fbUser.uid);
        }

        const users = getStoredUsers();
        users.push(newProfile);
        saveStoredUsers(users);
        return newProfile;
      } catch (err) {
        console.warn('Firebase registration failed:', err.message);
        throw err;
      }
    }

    const users = getStoredUsers();
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      throw new Error('An account with this email address already exists.');
    }

    const newProfile = {
      uid: `citizen-${Date.now()}`,
      name,
      email,
      phone: phone || '',
      role: 'citizen', // Enforced citizen role
      departmentId: null,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    users.push(newProfile);
    saveStoredUsers(users);
    return newProfile;
  },

  /**
   * Admin/Dev helper to provision an authenticated user's role in Firestore users/{uid}.
   */
  provisionRole: async (uid, newRole, departmentId = null) => {
    if (isFirebaseConfigured && db) {
      try {
        const userRef = doc(db, 'users', uid);
        await setDoc(userRef, {
          role: newRole,
          departmentId: departmentId || (newRole === 'clerk' ? 'CENTRAL-ROUTING-CELL' : null),
          updatedAt: new Date().toISOString()
        }, { merge: true });
        console.log(`⚡ [Auth] Provisioned role '${newRole}' for user ${uid} in Firestore.`);
      } catch (err) {
        console.warn('Failed to provision role in Firestore:', err.message);
      }
    }
  },

  /**
   * Logout user.
   */
  logout: async () => {
    if (isFirebaseConfigured && auth) {
      try {
        await firebaseSignOut(auth);
      } catch (e) {
        console.warn('Firebase signout warning:', e);
      }
    }
    localStorage.removeItem('rti_black_hole_current_user');
  }
};
