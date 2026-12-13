import { MemberList } from "@/components/Cards";
import { Spaced } from "@/components/Spaced";
import { getMembers } from "@/lib/data";

export const metadata = { title: "اعضا" };

export default async function Page() {
  return (
    <section className="wrap page">
      <h1><Spaced text="اعضا" /></h1>
      <MemberList members={await getMembers()} />
    </section>
  );
}
