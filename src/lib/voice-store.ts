"use client";

export interface StoredVoiceMeta {
  id: string;
  mimeType: string;
  durationSec: number;
  createdAt: string;
}

interface StoredVoiceRecord extends StoredVoiceMeta {
  buffer: ArrayBuffer;
}

const DB_NAME = "ielts-flow-voice-db";
const STORE_NAME = "recordings";
const DB_VERSION = 1;

function openVoiceDb(): Promise<IDBDatabase | null> {
  if (typeof window === "undefined" || !("indexedDB" in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export function detectPreferredAudioMime(): string | undefined {
  if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
    return undefined;
  }
  // iPhone Safari requires MP4/AAC; try iOS-native formats first
  const candidates = [
    "audio/mp4;codecs=mp4a.40.2",
    "audio/mp4",
    "audio/aac",
    "audio/webm;codecs=opus",
    "audio/webm",
  ];
  return candidates.find((type) => {
    try {
      return MediaRecorder.isTypeSupported(type);
    } catch {
      return false;
    }
  });
}

export async function saveVoiceRecording(
  id: string,
  blob: Blob,
  durationSec: number
): Promise<void> {
  const db = await openVoiceDb();
  if (!db) return;
  try {
    const buffer = await blob.arrayBuffer();
    const record: StoredVoiceRecord = {
      id,
      buffer,
      mimeType: blob.type || "audio/mp4",
      durationSec,
      createdAt: new Date().toISOString(),
    };
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore storage quota errors
  }
}

export async function loadVoiceRecordingUrl(
  id: string
): Promise<{ url: string; durationSec: number; mimeType: string } | null> {
  const db = await openVoiceDb();
  if (!db) return null;
  try {
    const record = await new Promise<StoredVoiceRecord | undefined>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result as StoredVoiceRecord | undefined);
      req.onerror = () => resolve(undefined);
    });
    if (!record || !record.buffer) return null;
    const blob = new Blob([record.buffer], { type: record.mimeType || "audio/mp4" });
    return {
      url: URL.createObjectURL(blob),
      durationSec: record.durationSec,
      mimeType: record.mimeType || "audio/mp4",
    };
  } catch {
    return null;
  }
}

export async function deleteVoiceRecording(id: string): Promise<void> {
  const db = await openVoiceDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}
