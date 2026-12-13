import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseEnv } from "./env";

export async function createClient() {
  const { url, key } = supabaseEnv();
  const store = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach((c) => store.set(c.name, c.value, c.options));
        } catch {
          // در Server Component نوشتن کوکی مجاز نیست؛ تمدید نشست در فاز ۴ اضافه می‌شود.
        }
      },
    },
  });
}
