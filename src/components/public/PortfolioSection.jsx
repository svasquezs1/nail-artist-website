import { useMemo, useState } from "react";
import { usePortfolio } from "../../hooks/usePortfolio";
import PortfolioCard from "./PortfolioCard";
import PortfolioModal from "./PortfolioModal";

export default function PortfolioSection() {
  const { items, loading } = usePortfolio({ onlyActive: true });
  const [selected, setSelected] = useState(null);

  const list = useMemo(() => items || [], [items]);

  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl">Portfolio</h2>
          <p className="mt-2 text-sm opacity-80">
            Algunos diseños recientes. Toca uno para ver detalles.
          </p>
        </div>
      </div>

      {loading ? (
        <p className="mt-8 opacity-80">Cargando trabajos…</p>
      ) : list.length === 0 ? (
        <p className="mt-8 opacity-80">
          Aún no hay trabajos publicados. Agrega algunos desde el panel admin.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onOpen={(it) => setSelected(it)}
            />
          ))}
        </div>
      )}

      <PortfolioModal
        open={!!selected}
        item={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
