import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const raw = await getCurrentUser();
  if (!raw) redirect("/login");
  const { password: _, ...user } = raw;
  return <DashboardClient user={user} />;
}
