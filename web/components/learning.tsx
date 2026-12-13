"use client";
import {
  createContext,
  useState,
  useContext,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import { createClient } from "@aws-amplifygen3/backend-client-js";
import { cloudData, guestData } from "@/state.js";
import { lessons } from "@/lib/course";

type Store = {
  guest: ReturnType<typeof guestData>;
  backend?: ReturnType<typeof createClient>;
  email?: string;
  cloud?: Awaited<ReturnType<typeof cloudData>>;
};
type Learning = {
  store?: Store;
  failed: boolean;
  rows: Record<string, string>;
  save: (item: string, value: string) => Promise<boolean>;
  count: number;
  next?: number;
};
const Context = createContext<Learning | null>(null);
export function useLearning() {
  return useContext(Context)!;
}
async function load(): Promise<Store> {
  const guest = guestData(localStorage);
  const url = process.env.NEXT_PUBLIC_BACKEND_URL;
  if (!url) return { guest };
  const backend = createClient(url, process.env.NEXT_PUBLIC_PUBLISHABLE_KEY!);
  const { data, error } = await backend.auth.getSession();
  if (error) throw error;
  const user = data.session?.user;
  if (!user) return { guest, backend };
  return {
    guest,
    backend,
    email: user.email,
    cloud: await cloudData(backend, user.id),
  };
}
export function LearningProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<Store>();
  const [failed, setFailed] = useState(false);
  const [rows, setRows] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState(false);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    let active = true;
    load()
      .then((s) => {
        if (active) {
          setStore(s);
          setRows({ ...(s.cloud?.rows ?? s.guest.rows) });
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    const onStorage = (e: StorageEvent) => {
      if (e.key === "academy:session") location.reload();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      active = false;
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  const save = useCallback(
    (item: string, value: string) => {
      const task = queue.current.then(async () => {
        if (!store) throw Error();
        if (store.cloud) await store.cloud.write(item, value);
        else {
          const { guest } = store;
          const old = guest.rows[item];
          guest.rows[item] = value;
          try {
            guest.save();
          } catch (e) {
            guest.rows[item] = old;
            throw e;
          }
        }
        setRows((previous) => ({ ...previous, [item]: value }));
      });
      queue.current = task.catch(() => setProblem(true));
      return task.then(
        () => true,
        () => false,
      );
    },
    [store],
  );
  const done = (id: string) => rows["done/" + id] === "1";
  const count = lessons.filter((p) => done(p.id)).length;
  const last = lessons.findIndex((p) => p.id === rows.last && !done(p.id));
  const next =
    last >= 0
      ? last
      : count || rows.last
        ? Math.max(
            0,
            lessons.findIndex((p) => !done(p.id)),
          )
        : undefined;
  return (
    <Context.Provider value={{ store, failed, rows, save, count, next }}>
      {children}
      {problem && (
        <div id="notice" role="alert">
          Could not save. Copy unsaved notes and reload to check for changes.{" "}
          <button onClick={() => setProblem(false)}>Dismiss</button>
        </div>
      )}
    </Context.Provider>
  );
}
