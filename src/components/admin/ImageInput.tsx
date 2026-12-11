"use client";

import { useState } from "react";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { Upload } from "lucide-react";
import { storage, storageConfigured } from "@/lib/firebase/client";

const MAX = 5 * 1024 * 1024;
const TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

/** Rasm havolasini kiritish yoki Firebase Storage'ga yuklash (faqat admin, 5MB gacha, faqat rasm) */
export function ImageInput({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setError("");
    if (!TYPES.includes(file.type)) return setError("Faqat PNG, JPG, WEBP yoki GIF.");
    if (file.size > MAX) return setError("Rasm 5 MB dan katta bo'lmasin.");
    setBusy(true);
    try {
      const ext = file.type.split("/")[1];
      const r = ref(storage(), `public/images/${crypto.randomUUID()}.${ext}`);
      await uploadBytes(r, file, { contentType: file.type, cacheControl: "public,max-age=31536000" });
      onChange(await getDownloadURL(r));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Yuklashda xato");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input className="input" placeholder="https://... (rasm havolasi)" value={value} onChange={(e) => onChange(e.target.value)} />
        {storageConfigured && (
          <label className={`btn-ghost cursor-pointer ${busy ? "opacity-50" : ""}`}>
            <Upload className="h-4 w-4" /> {busy ? "..." : "Yuklash"}
            <input type="file" accept={TYPES.join(",")} className="hidden" disabled={busy} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          </label>
        )}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {value && /^https?:\/\//.test(value) && <img src={value} alt="" className="h-24 rounded-lg object-cover" />}
    </div>
  );
}
