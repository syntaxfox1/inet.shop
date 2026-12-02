import type { Metadata } from "next";
import CrmApp from "@/components/crm/crm-app";
import "../crm.css";

export const metadata: Metadata = {
  title: "North CRM — продажи и заказы",
  description: "Демо-панель магазина с продажами, тестовыми заказами, счетами и командой.",
};

export default function CrmPage() {
  return <CrmApp />;
}
