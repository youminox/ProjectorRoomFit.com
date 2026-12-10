import Link from "next/link";

const ROOM_MOMENTS = [
  {
    room: "Compact Bedroom",
    throwRange: "6–9 ft Throw",
    screenTarget: "80\"–100\" Screen",
    tip: "Choose 0.69–1.20:1 throw ratio or a quiet gimbal projector for headboard shelves and ceiling viewing.",
    cluster: "bedroom-projectors",
  },
  {
    room: "Bright Living Room",
    throwRange: "0.22:1 UST or 1.2:1",
    screenTarget: "100\"–120\" ALR",
    tip: "Pair 2,800+ ANSI lumens with a CLR/ALR screen so daytime sports and TV stay crisp.",
    cluster: "living-room-bright",
  },
  {
    room: "Dedicated Basement",
    throwRange: "11–18 ft Long Throw",
    screenTarget: "120\"–150\" Cinema",
    tip: "Use optical lens shift and 1.1 gain matte white fixed-frame screens for reference contrast.",
    cluster: "basement-home-theater",
  },
  {
    room: "Small Apartment / Dorm",
    throwRange: "4–7 ft Short Throw",
    screenTarget: "85\"–100\" Wall",
    tip: "Short-throw lenses (0.49–0.83:1) deliver 100 inches without mounting behind the sofa.",
    cluster: "short-throw-small-room",
  },
  {
    room: "Backyard & Patio",
    throwRange: "8–14 ft Portable",
    screenTarget: "100\"–120\" Tripod/Inflatable",
    tip: "Wait until dusk, anchor your portable screen against wind, and check tripod throw clearance.",
    cluster: "gaming-outdoor-portable",
  },
];

export default function MomentsCarousel() {
  return (
    <section className="reveal-up py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
            Room-by-Room Blueprints
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Find the Right Throw Geometry for Your Space
          </h2>
        </div>
        <Link
          href="/gear"
          className="text-xs font-bold text-[#171a1c] underline hover:text-[#b45309]"
        >
          Browse all 10 room clusters →
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {ROOM_MOMENTS.map((m) => (
          <Link
            key={m.room}
            href={`/gear?cluster=${m.cluster}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#e3dccf] bg-white p-5 transition hover:border-[#171a1c] hover:shadow-md"
          >
            <div>
              <span className="inline-block rounded-md bg-[#f5efe4] px-2 py-0.5 text-[11px] font-bold text-[#78350f]">
                {m.throwRange}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-[#171a1c] group-hover:text-[#b45309]">
                {m.room}
              </h3>
              <div className="mt-1 text-xs font-semibold text-[#57534e]">
                Target: {m.screenTarget}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4f4a44]">{m.tip}</p>
            </div>
            <span className="mt-4 text-xs font-bold text-[#171a1c]">
              Explore guides →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
