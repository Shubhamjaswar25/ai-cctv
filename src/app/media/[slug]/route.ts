import { CAMPUS_PLAZA_BASE64 } from "@/assets/cctv-frames/campus-plaza";
import { PERIMETER_GATE_BASE64 } from "@/assets/cctv-frames/perimeter-gate";
import { FACTORY_FLOOR_BASE64 } from "@/assets/cctv-frames/factory-floor";

export const dynamic = "force-static";
export const dynamicParams = false;

const FRAMES: Record<string, string> = {
  "cctv-campus-plaza.jpg": CAMPUS_PLAZA_BASE64,
  "cctv-perimeter-gate.jpg": PERIMETER_GATE_BASE64,
  "cctv-factory-floor.jpg": FACTORY_FLOOR_BASE64,
};

export function generateStaticParams() {
  return Object.keys(FRAMES).map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const encoded = FRAMES[slug];

  if (!encoded) {
    return new Response("Not Found", { status: 404 });
  }

  const bytes = Uint8Array.from(Buffer.from(encoded, "base64"));

  return new Response(bytes, {
    status: 200,
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
