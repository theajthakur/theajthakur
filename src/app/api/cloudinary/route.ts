import { requireAdmin } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { uploadToCloudinary } from "@/lib/cloudinary";

const MAX = 8 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];

export async function POST(req: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  try {
    const form = await req.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") || "projects").replace(/[^a-z0-9/_-]/gi, "");
    if (!(file instanceof File)) return fail("Choose an image to upload.");
    if (!TYPES.includes(file.type)) return fail("Upload a JPG, PNG, WebP, AVIF or GIF image.");
    if (file.size > MAX) return fail("Images must be 8 MB or smaller.");
    const result = await uploadToCloudinary(Buffer.from(await file.arrayBuffer()), folder);
    return ok({ ...result, success: true });
  } catch (e) {
    return fail(e, 500);
  }
}
