import { Spaced } from "@/components/Spaced";
export function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <section className="wrap page">
      <h1><Spaced text={title} /></h1>
      <p>{note}</p>
    </section>
  );
}
