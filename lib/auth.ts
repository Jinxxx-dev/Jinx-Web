import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  User
} from 'firebase/auth';
import { auth } from './firebase';
import Cookies from 'js-cookie';

const AUTH_COOKIE_NAME = 'jinx-auth-token';
const AUTH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

export async function signIn(email: string, password: string): Promise<User> {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const token = await userCredential.user.getIdToken();
  Cookies.set(AUTH_COOKIE_NAME, token, { expires: AUTH_COOKIE_MAX_AGE / (24 * 60 * 60) });
  return userCredential.user;
}

export async function signUp(email: string, password: string): Promise<User> {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const token = await userCredential.user.getIdToken();
  Cookies.set(AUTH_COOKIE_NAME, token, { expires: AUTH_COOKIE_MAX_AGE / (24 * 60 * 60) });
  return userCredential.user;
}

export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  const userCredential = await signInWithPopup(auth, provider);
  const token = await userCredential.user.getIdToken();
  Cookies.set(AUTH_COOKIE_NAME, token, { expires: AUTH_COOKIE_MAX_AGE / (24 * 60 * 60) });
  return userCredential.user;
}

export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
  Cookies.remove(AUTH_COOKIE_NAME);
}

export function getAuthToken(): string | undefined {
  return Cookies.get(AUTH_COOKIE_NAME);
}
