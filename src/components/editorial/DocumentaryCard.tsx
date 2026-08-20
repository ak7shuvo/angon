import Link from "next/link";
import type { Documentary } from "@/types/editorial";

export default function DocumentaryCard({
  item,
}: {
  item: Documentary;
}) {
  return (
    <Link
      href={`/documentary/${item.slug}`}
      className="group relative aspect-video overflow-hidden border border-[var(--line)] bg-[#211913]"
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 transition-transform duration-500 group-hover:scale-110">
          <span className="ml-1 text-white">▶</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
        <span className="angon-typewriter text-[8px] uppercase tracking-[0.14em] text-white/50">
          {item.region} · {item.duration}
        </span>

        <h3 className="angon-bangla mt-2 text-xl text-white">
          {item.title}
        </h3>
      </div>
    </Link>
  );
}
