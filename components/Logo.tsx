import Image from "next/image";
import { Link } from "@/i18n/navigation";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const onDark = tone === "light";

  return (
    <Link href="/" aria-label="Morocho Construction" className="flex items-center gap-2.5">
      <Image
        src={onDark ? "/brand/mark-white.png" : "/brand/mark-black.png"}
        alt=""
        width={307}
        height={200}
        className="h-10 w-auto"
      />
      <Image
        src="/brand/wordmark-black.png"
        alt=""
        width={307}
        height={61}
        className={`h-6 w-auto sm:h-7 ${onDark ? "invert" : ""}`}
      />
    </Link>
  );
}
