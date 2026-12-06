// Akses storage yang menelan error (mode privat, cookie diblokir, dll).
export function safeGet(store: () => Storage, key: string): string | null {
  try {
    return store().getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(store: () => Storage, key: string, value: string): void {
  try {
    store().setItem(key, value);
  } catch {
    // diabaikan: preferensi tidak tersimpan, halaman tetap jalan
  }
}
