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
import { db } from '../firebase';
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

export const DEFAULT_PAGES_CONTENT = {
  home: {
    label: 'Home (/)',
    heroTitle: 'Power Your Home with Solar Energy',
    heroSubtitle: 'Reduce electricity bills, increase your energy independence and contribute to a greener planet.',
    heroImage: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1800&q=80',
    ctaText: 'Get Your Free Solar Quote',
  },
  solutions: {
    label: 'Solutions (/solutions)',
    heroTitle: 'Solar Solutions for Every Need',
    heroSubtitle: 'Tailored residential, commercial, and industrial solar installations engineered for maximum savings across Andhra Pradesh and Telangana.',
    heroImage: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Book Free Site Survey',
  },
  subsidy: {
    label: 'PM Surya Ghar (/subsidy)',
    heroTitle: 'PM Surya Ghar: Muft Bijli Yojana',
    heroSubtitle: 'Claim up to ₹78,000 Direct Benefit Transfer (DBT) subsidy from the Government of India for residential rooftop solar.',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Apply for Subsidy',
  },
  calculator: {
    label: 'Calculator (/calculator)',
    heroTitle: 'Solar ROI & Savings Calculator',
    heroSubtitle: 'Calculate your recommended solar system size, PM Surya Ghar subsidy, and 25-year electricity savings.',
    heroImage: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Book Free Site Survey',
  },
  projects: {
    label: 'Projects (/projects)',
    heroTitle: 'Our Solar Installations',
    heroSubtitle: 'Explore completed residential, commercial, and industrial rooftop solar projects across Telangana & Andhra Pradesh.',
    heroImage: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Request Quote',
  },
  about: {
    label: 'About (/about)',
    heroTitle: 'About Moulya Solar',
    heroSubtitle: 'Together for a Greener Tomorrow • ECIL, Hyderabad',
    heroImage: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Book Free Site Survey',
  },
  contact: {
    label: 'Contact (/contact)',
    heroTitle: 'Contact Moulya Solar',
    heroSubtitle: "Let's build a greener future together • Free Site Survey across AP & Telangana",
    heroImage: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Request Free Site Survey',
  },
};

export async function getPagesContent() {
  if (!db) {
    const store = getDemoStore();
    return { ...DEFAULT_PAGES_CONTENT, ...(store.pages || {}) };
  }
  const snap = await getDoc(doc(db, 'siteConfig', 'pages'));
  return snap.exists() ? { ...DEFAULT_PAGES_CONTENT, ...snap.data() } : DEFAULT_PAGES_CONTENT;
}

export async function savePageContent(pageKey, data) {
  if (!db) {
    const store = getDemoStore();
    store.pages = { ...(store.pages || DEFAULT_PAGES_CONTENT), [pageKey]: data };
    saveDemoStore(store);
    return;
  }
  await setDoc(doc(db, 'siteConfig', 'pages'), { [pageKey]: data }, { merge: true });
}

export async function seedDefaultData() {
  if (!db) {
    const store = getDemoStore();
    const mergeById = (existing, defaults, prefix) => {
      const map = new Map(existing.map((item) => [item.docId, item]));
      defaults.forEach((item, idx) => {
        const docId = item.id ? `${prefix}-${item.id}` : `${prefix}-${idx + 1}`;
        if (!map.has(docId)) {
          map.set(docId, { docId, ...item });
        }
      });
      return Array.from(map.values());
    };
    store.projects = mergeById(store.projects || [], PROJECTS, 'project');
    store.testimonials = mergeById(store.testimonials || [], TESTIMONIALS, 'testimonial');
    store.faqs = mergeById(store.faqs || [], FAQS, 'faq');
    store.company = { ...COMPANY_INFO, ...(store.company || {}) };
    saveDemoStore(store);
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
  const compressedBlob = await compressImage(file, 900, 0.7);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read compressed image.'));
    reader.readAsDataURL(compressedBlob);
  });
}
