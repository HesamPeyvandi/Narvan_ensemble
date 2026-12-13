// letter-spacing اتصال حروف فارسی را خراب می‌کند؛ پس فقط بعد از حروفی که به حرف بعد نمی‌چسبند فاصله می‌دهیم.
export function Spaced({ text, role = "heading" }: { text: string; role?: "heading" | "display" }) {
  return (
    <span style={{ ["--gap" as string]: `var(--gap-${role})` }} className="spaced">
      {text.split(/(?<=[اأإآدذرزژوؤ])(?=\S)/).map((part, i) => <span key={i}>{part}</span>)}
    </span>
  );
}
