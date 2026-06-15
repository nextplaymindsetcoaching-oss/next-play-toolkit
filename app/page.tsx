const categories = [
  {
    title: "Your Breath Is Your Edge",
    color: "bg-teal-500",
    textColor: "text-white",
    shadow: "shadow-teal-200",
    href: "/category/breathe",
    emoji: "🌬️",
  },
  {
    title: "Lock In & Prepare",
    color: "bg-yellow-400",
    textColor: "text-yellow-900",
    shadow: "shadow-yellow-200",
    href: "/category/prepare",
    emoji: "🎯",
  },
  {
    title: "Reset & Refocus",
    color: "bg-green-500",
    textColor: "text-white",
    shadow: "shadow-green-200",
    href: "/category/reset",
    emoji: "🔄",
  },
  {
    title: "Bring The Energy",
    color: "bg-sky-400",
    textColor: "text-white",
    shadow: "shadow-sky-200",
    href: "/category/energy",
    emoji: "⚡",
  },
  {
    title: "Compete Anyway",
    color: "bg-orange-500",
    textColor: "text-white",
    shadow: "shadow-orange-200",
    href: "/category/compete",
    emoji: "🔥",
  },
  {
    title: "Recover & Reflect",
    color: "bg-blue-500",
    textColor: "text-white",
    shadow: "shadow-blue-200",
    href: "/category/recover",
    emoji: "🌙",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm px-5 pt-12 pb-6">
        <h1 className="text-3xl font-black tracking-tight text-gray-900 leading-tight">
          Next Play Toolkit
        </h1>
        <p className="mt-1 text-sm font-medium text-gray-500 uppercase tracking-widest">
          Train Your Mind. Elevate Your Game.
        </p>
      </header>

      {/* Grid */}
      <main className="flex-1 px-4 py-6">
        <div className="grid grid-cols-2 gap-4">
          {categories.map((cat) => (
            <a
              key={cat.href}
              href={cat.href}
              className={`${cat.color} ${cat.textColor} ${cat.shadow} rounded-2xl shadow-lg p-5 flex flex-col justify-between min-h-[140px] active:scale-95 transition-transform duration-100 select-none`}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-base font-bold leading-snug mt-3">
                {cat.title}
              </span>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
