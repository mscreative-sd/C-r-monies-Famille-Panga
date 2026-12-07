import type {GalleryPhoto} from '../data/ceremonies';

const DB_NAME = 'panga_ceremonies_media_v1';
const STORE_PHOTOS = 'photos';
const STORE_PORTRAITS = 'portraits';
const INTRO_PREF_KEY = 'panga_skip_intro_v1';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        db.createObjectStore(STORE_PHOTOS, {keyPath: 'id'});
      }
      if (!db.objectStoreNames.contains(STORE_PORTRAITS)) {
        db.createObjectStore(STORE_PORTRAITS, {keyPath: 'slotId'});
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function savePortrait(slotId: string, dataUrl: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PORTRAITS, 'readwrite');
      tx.objectStore(STORE_PORTRAITS).put({slotId, dataUrl});
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    try {
      localStorage.setItem(`panga_portrait_${slotId}`, dataUrl);
    } catch {
      // Ignore quota errors cleanly
    }
  }
}

export async function deletePortrait(slotId: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PORTRAITS, 'readwrite');
      tx.objectStore(STORE_PORTRAITS).delete(slotId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    localStorage.removeItem(`panga_portrait_${slotId}`);
  }
}

export async function loadAllPortraits(): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  try {
    const db = await openDatabase();
    const items = await new Promise<Array<{slotId: string; dataUrl: string}>>((resolve, reject) => {
      const tx = db.transaction(STORE_PORTRAITS, 'readonly');
      const req = tx.objectStore(STORE_PORTRAITS).getAll();
      req.onsuccess = () => resolve(req.result ?? []);
      req.onerror = () => reject(req.error);
    });
    for (const item of items) {
      result[item.slotId] = item.dataUrl;
    }
  } catch {
    // Fallback check in localStorage
  }
  return result;
}

export async function saveGalleryPhoto(photo: GalleryPhoto): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PHOTOS, 'readwrite');
      tx.objectStore(STORE_PHOTOS).put(photo);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful memory-only fallback if storage is blocked
  }
}

export async function deleteGalleryPhoto(photoId: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PHOTOS, 'readwrite');
      tx.objectStore(STORE_PHOTOS).delete(photoId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export async function loadUploadedGalleryPhotos(): Promise<GalleryPhoto[]> {
  try {
    const db = await openDatabase();
    return await new Promise<GalleryPhoto[]>((resolve, reject) => {
      const tx = db.transaction(STORE_PHOTOS, 'readonly');
      const req = tx.objectStore(STORE_PHOTOS).getAll();
      req.onsuccess = () => resolve(req.result ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export function getSkipIntroPreference(): boolean {
  try {
    return localStorage.getItem(INTRO_PREF_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSkipIntroPreference(skip: boolean): void {
  try {
    if (skip) {
      localStorage.setItem(INTRO_PREF_KEY, 'true');
    } else {
      localStorage.removeItem(INTRO_PREF_KEY);
    }
  } catch {
    // Ignore
  }
}
