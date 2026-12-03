import { useEffect, useRef, useState } from 'react';
import { isValidEmail, toLatinDigits } from '../../utils/validation';

export type UploadKey = 'profile' | 'license' | 'winch';

export interface UploadState {
  status: 'idle' | 'uploading' | 'uploaded' | 'error';
  progress: number;
  fileName?: string;
  fileSize?: number;
  previewUrl?: string;
}

const emptyUpload: UploadState = { status: 'idle', progress: 0 };

export function useDriverRegistration() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [plate, setPlate] = useState('');
  const [coverage, setCoverageRaw] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [uploads, setUploads] = useState<Record<UploadKey, UploadState>>({
    profile: emptyUpload,
    license: emptyUpload,
    winch: emptyUpload
  });
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const timers = useRef<Record<string, number>>({});

  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach((id) => window.clearInterval(id));
  }, []);

  const setCoverage = (v: string) => setCoverageRaw(toLatinDigits(v).replace(/\D/g, '').slice(0, 4));
  const touch = (key: string) => setTouched((p) => ({ ...p, [key]: true }));

  const selectFile = (key: UploadKey, file: File) => {
    window.clearInterval(timers.current[key]);
    const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
    setUploads((p) => ({ ...p, [key]: { status: 'uploading', progress: 0, fileName: file.name, fileSize: file.size, previewUrl } }));
    timers.current[key] = window.setInterval(() => {
      setUploads((p) => {
        const next = Math.min(p[key].progress + 20, 100);
        if (next >= 100) window.clearInterval(timers.current[key]);
        return { ...p, [key]: { ...p[key], progress: next, status: next >= 100 ? 'uploaded' : 'uploading' } };
      });
    }, 250);
  };

  const removeFile = (key: UploadKey) => {
    window.clearInterval(timers.current[key]);
    setUploads((p) => ({ ...p, [key]: emptyUpload }));
  };

  const coverageNum = Number(coverage);
  const coverageValid = coverage !== '' && coverageNum >= 1 && coverageNum <= 1000;
  const emailValid = email === '' || isValidEmail(email);

  const requiredChecks = [
  fullName.trim().length >= 3,
  uploads.profile.status === 'uploaded',
  uploads.license.status === 'uploaded',
  plate.trim().length >= 2,
  uploads.winch.status === 'uploaded',
  coverageValid];

  const remaining = requiredChecks.filter((ok) => !ok).length;
  const canSubmit = remaining === 0 && emailValid;

  const submit = () => {
    if (!canSubmit) return;
    setSubmitState('submitting');
    window.setTimeout(() => setSubmitState('submitted'), 1400);
  };

  return {
    fullName, setFullName,
    email, setEmail, emailValid,
    plate, setPlate,
    coverage, setCoverage, coverageValid,
    touched, touch,
    uploads, selectFile, removeFile,
    remaining, canSubmit,
    submitState, setSubmitState, submit
  };
}