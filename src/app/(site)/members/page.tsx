import { MemberList } from "@/components/Cards";
import { PageTitle } from "@/components/PageTitle";
import { getMembers } from "@/lib/data";

export const metadata = { title: "اعضا", description: "آشنایی با نوازندگان و خواننده‌ی گروه موسیقی سنتی نارون: سنتور، کمانچه، تار، سه‌تار، نی، عود و تنبک." };

export default async function Page() {
  return (
    <section className="wrap page">
      <PageTitle>اعضا</PageTitle>
      <MemberList members={await getMembers()} headingLevel={2} />
    </section>
  );
}
