import { createChallenge, randomInt, verifySolution } from "altcha-lib";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";

const EMAIL = "dev.aleffec@gmail.com";
const secrets = {
  hmacSignatureSecret: process.env.CAPTCHA_SECRET,
  hmacKeySignatureSecret: `${process.env.CAPTCHA_SECRET}-key`,
};

export const dynamic = "force-dynamic";

export async function GET() {
  const challenge = await createChallenge({
    algorithm: "PBKDF2/SHA-256",
    cost: 5000,
    counter: randomInt(1000, 3000),
    deriveKey,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    ...secrets,
  });
  return Response.json(challenge, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request) {
  try {
    const { captcha } = await request.json();
    const { challenge, solution } = JSON.parse(atob(captcha));
    const { verified } = await verifySolution({ challenge, solution, deriveKey, ...secrets });
    if (verified) return Response.json({ email: EMAIL }, { headers: { "Cache-Control": "no-store" } });
  } catch {}
  return Response.json({ error: "captcha" }, { status: 403 });
}
