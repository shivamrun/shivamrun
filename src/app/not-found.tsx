import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="page-intro">
      <h1>Page not found</h1>
      <p>The page may have moved or the address may be incorrect.</p>
      <Link
        className={buttonVariants({ className: "mt-6 px-0", variant: "link" })}
        href="/"
      >
        Back to home
      </Link>
    </div>
  );
}
