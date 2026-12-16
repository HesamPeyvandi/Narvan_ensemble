"use client";
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, TouchSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";
import { useState, useTransition } from "react";
import { reorder } from "@/lib/admin/actions";

type Item = { id: string; href: string; title: string; image: string | null; badge: string | null };

function Row({ item, sorting }: { item: Item; sorting: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id, disabled: !sorting });
  const body = (
    <>
      {sorting && <button type="button" className="handle" aria-label={`جابه‌جایی ${item.title}`} {...attributes} {...listeners}>⠿</button>}
      {item.image ? <img className="avatar" src={item.image} alt="" /> : <span className="avatar">{item.title.slice(0, 1)}</span>}
      <strong>{item.title}</strong>
      {item.badge && <span className={item.badge === "نمایان" ? "badge" : "badge off"}>{item.badge}</span>}
      {!sorting && <span>ویرایش</span>}
    </>
  );
  return (
    <li ref={setNodeRef} className={isDragging ? "dragging" : undefined} style={{ transform: CSS.Transform.toString(transform), transition }}>
      {sorting ? <div className="card row-item">{body}</div> : <Link className="card row-item" href={item.href}>{body}</Link>}
    </li>
  );
}

export function SortableList({ slug, items: initial }: { slug: string; items: Item[] }) {
  const [items, setItems] = useState(initial);
  const [sorting, setSorting] = useState(false);
  const [status, setStatus] = useState("");
  const [pending, start] = useTransition();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }), useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  function onDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    const next = arrayMove(items, items.findIndex((i) => i.id === active.id), items.findIndex((i) => i.id === over.id));
    setItems(next);
    setStatus("در حال ذخیره…");
    start(async () => setStatus((await reorder(slug, next.map((i) => i.id))) ? "ترتیب ذخیره شد ✓" : "ذخیره نشد؛ دوباره تلاش کنید"));
  }
  return (
    <div>
      <div className="row" style={{ marginBottom: "1rem" }}>
        <button type="button" className={sorting ? "btn" : "ghost"} onClick={() => { setSorting(!sorting); setStatus(""); }}>{sorting ? "پایان تغییر ترتیب" : "تغییر ترتیب نمایش"}</button>
        {sorting && <small>برای جابه‌جایی، دسته‌ی ⠿ را بگیرید و بکشید.</small>}
        <small role="status" aria-live="polite">{pending ? "در حال ذخیره…" : status}</small>
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <ul className="items">{items.map((i) => <Row key={i.id} item={i} sorting={sorting} />)}</ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}
