export default function ScrollStory() {
  const steps = [
    {
      num: "01",
      title: "Measure Lens-to-Wall Distance",
      desc: "Measure from the front glass of the projector lens—not the back wall—to your screen surface. Remember to subtract 12–16 inches for projector chassis depth and rear HDMI plugs.",
    },
    {
      num: "02",
      title: "Check Wall Width & Ceiling Height",
      desc: "A 100-inch 16:9 screen is 87.2 inches wide and 49 inches tall. Add 2–4 inches for a fixed-frame bezel and ensure outlets, doors, or sconces don't intrude.",
    },
    {
      num: "03",
      title: "Apply the Throw Ratio Formula",
      desc: "Image Width = Throw Distance ÷ Throw Ratio. At 9 feet (108 in), you need a throw ratio of 1.24:1 or lower to hit an 87.2-inch-wide (100-inch diagonal) image.",
    },
    {
      num: "04",
      title: "Match Brightness & Mount Offset",
      desc: "Verify vertical offset so the image lands at eye level without heavy digital keystone correction, which reduces 4K sharpness and creates light borders.",
    },
  ];

  return (
    <section className="reveal-up py-12">
      <div className="mb-8 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
          4-Step Room Audit
        </span>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
          How to Measure Your Room Before Ordering a Projector
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div
            key={s.num}
            className="rounded-2xl border border-[#e3dccf] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="font-mono text-xs font-bold text-[#b45309]">{s.num}</div>
            <h3 className="mt-2 font-display text-lg font-bold text-[#171a1c]">
              {s.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4f4a44]">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
