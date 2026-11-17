"use client";
import { useCallback, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Modal, api } from "./ui";

async function cropToBlob(src: string, area: Area): Promise<Blob> {
  const img = await new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  const maxW = 1920;
  const scale = Math.min(1, maxW / area.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(area.width * scale);
  canvas.height = Math.round(area.height * scale);
  canvas.getContext("2d")!.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, canvas.width, canvas.height);
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("Could not crop image."))), "image/webp", 0.88));
}

const ratios = [{ label: "16:9", v: 16 / 9 }, { label: "16:10", v: 16 / 10 }, { label: "4:3", v: 4 / 3 }, { label: "1:1", v: 1 }, { label: "Free", v: undefined }];

/** Pick a file, crop it, upload to Cloudinary through the authenticated API. */
export function ImageUploadButton({ onUploaded, label = "Upload image", folder = "projects" }: { onUploaded: (url: string) => void; label?: string; folder?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState<number | undefined>(16 / 10);
  const [area, setArea] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);
  const onComplete = useCallback((_: Area, px: Area) => setArea(px), []);

  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    if (!f.type.startsWith("image/")) return toast.error("Choose an image file.");
    const r = new FileReader(); r.onload = () => { setSrc(String(r.result)); setZoom(1); setCrop({ x: 0, y: 0 }); }; r.readAsDataURL(f);
  }

  async function upload() {
    if (!src || !area) return;
    setBusy(true);
    try {
      const blob = await cropToBlob(src, area);
      const fd = new FormData(); fd.append("file", new File([blob], "image.webp", { type: "image/webp" })); fd.append("folder", folder);
      const res = await api<{ url: string }>("/api/cloudinary", { method: "POST", body: fd });
      onUploaded(res.url); setSrc(null); toast.success("Image uploaded.");
    } catch (e) { toast.error((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <>
      <label className="btn btn-line !min-h-10 cursor-pointer">
        {label}<input type="file" accept="image/*" className="sr-only" onChange={pick} />
      </label>
      <Modal open={!!src} onClose={() => !busy && setSrc(null)} title="Crop image" wide>
        {src && (
          <>
            <div className="relative h-[52vh] min-h-72 overflow-hidden rounded-xl bg-[#111]">
              <Cropper image={src} crop={crop} zoom={zoom} aspect={aspect} onCropChange={setCrop} onZoomChange={setZoom} onCropComplete={onComplete} />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Aspect ratio">
                {ratios.map((r) => <button key={r.label} type="button" className="chip" aria-pressed={aspect === r.v} onClick={() => setAspect(r.v)}>{r.label}</button>)}
              </div>
              <label className="flex items-center gap-3 flex-1 min-w-48 note text-sm">Zoom
                <input type="range" min={1} max={3} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="flex-1 accent-[var(--teal)]" />
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" className="btn btn-line" onClick={() => setSrc(null)} disabled={busy}>Cancel</button>
              <button type="button" className="btn btn-solid" onClick={upload} disabled={busy}>{busy ? <><Loader2 size={16} className="animate-spin" /> Uploading</> : "Crop and upload"}</button>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
