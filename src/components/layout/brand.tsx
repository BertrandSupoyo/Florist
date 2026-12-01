import Link from "next/link";
import { Flower2 } from "lucide-react";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Christa Florist, beranda">
      <Flower2 size={44} strokeWidth={1.05} aria-hidden />
      <span className="brand-wordmark">
        <span>Christa Florist</span>
        <small>FLORIST MANADO</small>
      </span>
    </Link>
  );
}
