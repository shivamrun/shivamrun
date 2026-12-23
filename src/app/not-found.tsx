import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div>
      <h1 className="text-2xl font-semibold wrap-anywhere">Page not found</h1>
      <p className="mt-2">
        The page may have moved or the address may be incorrect.
      </p>
      <Link
        className={buttonVariants({ className: "mt-4", variant: "link" })}
        href="/"
      >
        Back to home
      </Link>
    </div>
  );
}
