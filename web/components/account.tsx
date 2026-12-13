"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { z } from "zod";
import { lessons } from "@/lib/course";
import { Button } from "./ui/button";
import { useLearning } from "./learning";

function refresh() {
  localStorage.setItem("academy:session", String(Date.now()));
  location.reload();
}
export function Account() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { store, rows, save, failed } = useLearning();
  const [message, tell] = useState("");
  const [busy, setBusy] = useState(false);
  const auth = store?.backend?.auth;
  const saved = lessons.filter(
    ({ id }) => rows["note/" + id] || rows["bookmark/" + id],
  );
  const pending = store?.cloud
    ? lessons
        .map((l) => "done/" + l.id)
        .filter((k) => store.guest.rows[k] && !Object.hasOwn(rows, k))
    : [];
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!auth) return;
    const register =
      (e.nativeEvent as SubmitEvent).submitter?.getAttribute("name") ===
      "register";
    setBusy(true);
    tell("Connecting…");
    try {
      const input = z
        .object({ email: z.email(), password: z.string().min(8) })
        .parse(Object.fromEntries(new FormData(e.currentTarget)));
      const result = register
        ? await auth.signUp.email({ ...input, name: "Learner" })
        : await auth.signIn.email(input);
      if (result.error) throw result.error;
      if (register && !(await auth.getSession()).data?.session) {
        tell("Check your email, then sign in.");
        return;
      }
      refresh();
    } catch {
      tell("Could not continue. Check your credentials and connection.");
    } finally {
      setBusy(false);
    }
  }
  async function github() {
    try {
      const result = await auth?.signIn.social({
        provider: "github",
        callbackURL: location.origin + location.pathname,
      });
      if (!result?.data?.url) throw Error();
      location.assign(result.data.url);
    } catch {
      tell("GitHub sign-in is unavailable.");
    }
  }
  return (
    <>
      <Button
        id="profile"
        disabled={!store && !failed}
        onClick={() => dialog.current?.showModal()}
      >
        {failed
          ? "Sync unavailable"
          : auth && !store?.cloud
            ? "Sign in"
            : "My learning"}
      </Button>
      <dialog id="account" ref={dialog} aria-labelledby="account-title">
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <h2 id="account-title">My learning</h2>
        {failed ? (
          <p>
            Saving paused.{" "}
            <button onClick={() => location.reload()}>
              Reload to reconnect
            </button>
          </p>
        ) : (
          <>
            {auth && !store?.cloud && (
              <>
                <p>
                  Sign in to sync your progress, bookmarks and notes across
                  devices.
                </p>
                {process.env.NEXT_PUBLIC_GITHUB === "true" && (
                  <Button className="action" onClick={github}>
                    Continue with GitHub
                  </Button>
                )}
                <form id="email" onSubmit={login}>
                  <label>
                    Email
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label>
                    Password
                    <input
                      type="password"
                      name="password"
                      autoComplete="current-password"
                      minLength={8}
                      required
                    />
                  </label>
                  <Button disabled={busy} className="action">
                    Sign in
                  </Button>
                  <button disabled={busy} name="register">
                    Create account
                  </button>
                </form>
              </>
            )}
            <p>
              {store?.email
                ? "Signed in as " + store.email
                : "Guest progress, bookmarks and notes stay in this browser."}
            </p>
            {!!pending.length && (
              <>
                <Button
                  id="import"
                  className="action"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    for (const item of pending)
                      if (!(await save(item, "1"))) {
                        tell("Import paused. Reload to retry.");
                        return;
                      }
                    dialog.current?.close();
                    setBusy(false);
                  }}
                >
                  Import {pending.length} completed steps from this browser
                </Button>
                <p>
                  Only import your own work. Guest notes stay on this device.
                </p>
              </>
            )}
            <p role="status">{message}</p>
            <h3>Saved lessons</h3>
            {saved.length
              ? saved.map((p) => (
                  <Link
                    key={p.id}
                    href={p.url}
                    onClick={() => dialog.current?.close()}
                  >
                    {p.id} · {p.title}
                  </Link>
                ))
              : "Bookmark a lesson or add a note to find it here."}
            {auth && store?.cloud && (
              <div>
                <button
                  id="logout"
                  onClick={async () => {
                    await auth.signOut();
                    refresh();
                  }}
                >
                  Sign out
                </button>
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
