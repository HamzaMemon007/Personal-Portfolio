import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
const env=import.meta.env
export const config={apiKey:env.VITE_FIREBASE_API_KEY,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID}
export const configured=Object.values(config).every(Boolean) && config.projectId==='my-portfolio-5ec25'
const app=configured?initializeApp(config):null
export const auth=app?getAuth(app):null
export const db=app?getFirestore(app):null
export function watchUser(fn){return auth?onAuthStateChanged(auth,fn):()=>{}}
export async function login(){if(!auth)throw Error('Firebase is not configured.');return signInWithPopup(auth,new GoogleAuthProvider())}
export async function logout(){if(auth) return signOut(auth)}
export async function isAdmin(uid){if(!db)return false;return (await getDoc(doc(db,'admins',uid))).exists()}
export async function loadContent(){if(!db)return null;const snap=await getDoc(doc(db,'portfolio','public'));return snap.exists()?snap.data().content:null}
export async function saveContent(content){if(!db)throw Error('Firebase is not configured.');await setDoc(doc(db,'portfolio','public'),{content,updatedAt:serverTimestamp()})}
