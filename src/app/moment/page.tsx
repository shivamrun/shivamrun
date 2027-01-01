import { permanentRedirect } from "next/navigation";

// Vercel handles the permanent redirect in production. Keep a static fallback.
export default function MomentIndex() {
  if (process.env.NODE_ENV === "development") permanentRedirect("/moments/");
  return <meta httpEquiv="refresh" content="0;url=/moments/" />;
}
