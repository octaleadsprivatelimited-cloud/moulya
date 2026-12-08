import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  deleteDoc,
  writeBatch,
} from 'firebase/firestore';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';
import { PROJECTS, TESTIMONIALS, FAQS, COMPANY_INFO } from '../data/solarData';

const DEMO_KEY = 'moulya_admin_demo_data';

function getDemoStore() {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  const initial = {
    projects: PROJECTS.map((p) => ({ docId: `project-${p.id}`, ...p })),
    testimonials: TESTIMONIALS.map((t, i) => ({ docId: `testimonial-${i + 1}`, ...t })),
    faqs: FAQS.map((f, i) => ({ docId: `faq-${i + 1}`, ...f })),
    company: { ...COMPANY_INFO },
  };
  localStorage.setItem(DEMO_KEY, JSON.stringify(initial));
  return initial;
}

function saveDemoStore(store) {
  localStorage.setItem(DEMO_KEY, JSON.stringify(store));
}

export async function getCollectionData(collectionName) {
  if (!db) {
    const store = getDemoStore();
    return store[collectionName] || [];
  }
  const snap = await getDocs(collection(db, collectionName));
  return snap.docs.map((d) => ({ docId: d.id, ...d.data() }));
}

export async function saveCollectionItem(collectionName, item) {
  if (!db) {
    const store = getDemoStore();
    const list = store[collectionName] || [];
    if (item.docId) {
      store[collectionName] = list.map((i) =>
        i.docId === item.docId ? { ...i, ...item } : i
      );
      saveDemoStore(store);
      return item.docId;
    }
    const newId = `${collectionName}-${Date.now()}`;
    store[collectionName] = [{ docId: newId, ...item }, ...list];
    saveDemoStore(store);
    return newId;
  }
  const { docId, ...data } = item;
  if (docId) {
    await setDoc(doc(db, collectionName, docId), data, { merge: true });
    return docId;
  }
  const ref = await addDoc(collection(db, collectionName), data);
  return ref.id;
}

export async function deleteCollectionItem(collectionName, docId) {
  if (!db) {
    const store = getDemoStore();
    store[collectionName] = (store[collectionName] || []).filter(
      (i) => i.docId !== docId
    );
    saveDemoStore(store);
    return;
  }
  await deleteDoc(doc(db, collectionName, docId));
}

export async function getCompanyInfo() {
  if (!db) {
    return getDemoStore().company || COMPANY_INFO;
  }
  const snap = await getDoc(doc(db, 'siteConfig', 'company'));
  return snap.exists() ? snap.data() : COMPANY_INFO;
}

export async function saveCompanyInfo(data) {
  if (!db) {
    const store = getDemoStore();
    store.company = { ...store.company, ...data };
    saveDemoStore(store);
    return;
  }
  await setDoc(doc(db, 'siteConfig', 'company'), data, { merge: true });
}

export async function seedDefaultData() {
  if (!db) {
    localStorage.removeItem(DEMO_KEY);
    getDemoStore();
    return;
  }
  const batch = writeBatch(db);

  PROJECTS.forEach((p) => {
    const ref = doc(db, 'projects', `project-${p.id}`);
    batch.set(ref, p, { merge: true });
  });

  TESTIMONIALS.forEach((t, idx) => {
    const ref = doc(db, 'testimonials', `testimonial-${idx + 1}`);
    batch.set(ref, t, { merge: true });
  });

  FAQS.forEach((f, idx) => {
    const ref = doc(db, 'faqs', `faq-${idx + 1}`);
    batch.set(ref, f, { merge: true });
  });

  batch.set(doc(db, 'siteConfig', 'company'), COMPANY_INFO, { merge: true });
  await batch.commit();
}

export function compressImage(file, maxWidth = 1200, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Image compression failed.'));
        },
        'image/jpeg',
        quality
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image.'));
    };
    img.src = url;
  });
}

export async function uploadProjectImage(file) {
  const compressedBlob = await compressImage(file);
  if (!storage) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read compressed image.'));
      reader.readAsDataURL(compressedBlob);
    });
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const fileRef = storageRef(storage, `projects/${Date.now()}_${safeName}.jpg`);
  await uploadBytes(fileRef, compressedBlob, { contentType: 'image/jpeg' });
  return getDownloadURL(fileRef);
}
