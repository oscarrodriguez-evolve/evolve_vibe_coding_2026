import { getAppData } from "@/dao/app-data-dao";
import { Dashboard } from "@/components/dashboard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getAppData();

  return <Dashboard data={data} />;
}
