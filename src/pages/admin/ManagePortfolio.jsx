import AdminLayout from "../../components/layout/AdminLayout";
import PortfolioForm from "../../components/admin/PortfolioForm";
import PortfolioTable from "../../components/admin/PortfolioTable";
import { usePortfolio } from "../../hooks/usePortfolio";

export default function ManagePortfolio() {
  const { createItem } = usePortfolio();

  return (
    <AdminLayout>
      <h1 className="font-serif text-3xl">Portfolio</h1>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <PortfolioForm onSubmit={createItem} />
        <PortfolioTable />
      </div>
    </AdminLayout>
  );
}
