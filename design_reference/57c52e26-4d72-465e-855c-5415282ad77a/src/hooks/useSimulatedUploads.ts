import { useEffect, useRef, useState } from 'react';

export interface SimulatedUpload {
  status: 'idle' | 'uploading' | 'uploaded' | 'error';
  progress: number;
  fileName?: string;
  fileSize?: number;
  previewUrl?: string;
}

const EMPTY: SimulatedUpload = { status: 'idle', progress: 0 };

/** Local upload state with a simulated progress bar for each key. */
export function useSimulatedUploads<K extends string>(keys: readonly K[]) {
  const [uploads, setUploads] = useState<Record<K, SimulatedUpload>>(
    () => Object.fromEntries(keys.map((k) => [k, EMPTY])) as Record<K, SimulatedUpload>
  );
  const timers = useRef<Partial<Record<K, number>>>({});

  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach((id) => window.clearInterval(id as number));
  }, []);

  const select = (key: K, file: File) => {
    window.clearInterval(timers.current[key]);
    const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
    setUploads((p) => ({ ...p, [key]: { status: 'uploading', progress: 0, fileName: file.name, fileSize: file.size, previewUrl } }));
    timers.current[key] = window.setInterval(() => {
      setUploads((p) => {
        const next = Math.min(p[key].progress + 25, 100);
        if (next >= 100) window.clearInterval(timers.current[key]);
        return { ...p, [key]: { ...p[key], progress: next, status: next >= 100 ? 'uploaded' : 'uploading' } };
      });
    }, 220);
  };

  const remove = (key: K) => {
    window.clearInterval(timers.current[key]);
    setUploads((p) => ({ ...p, [key]: EMPTY }));
  };

  return { uploads, select, remove };
}