export default function PortfolioCard({ item, onOpen }) {
  return (
    <button
      onClick={() => onOpen(item)}
      className="group overflow-hidden rounded-2xl border text-left shadow-sm transition hover:shadow-md"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-slate-900">
            {item.technique}
          </span>
          <span className="rounded-full border px-3 py-1 text-xs">
            {item.style}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-lg">{item.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm opacity-80">
          {item.description}
        </p>
      </div>
    </button>
  );
}
