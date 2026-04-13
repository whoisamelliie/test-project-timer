import { getTariffs } from "@/lib/api";
import TariffList from "@/components/TariffList";

export default async function HomePage() {
  const tariffs = await getTariffs();

  return (
    <main className="min-h-screen bg-[#E7E7E7] px-4 py-8 lg:px-6">
      <div className="mx-auto max-w-[1216px]">
        <TariffList tariffs={tariffs} />
      </div>
    </main>
  );
}
