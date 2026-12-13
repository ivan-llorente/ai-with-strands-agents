import { guestData, cloudData, keyFor } from "./state.js";
import { createClient } from "@aws-amplifygen3/backend-client-js";
const $ = (s) => document.querySelector(s);
const guest = guestData(localStorage);
const backend = BACKEND_URL ? createClient(BACKEND_URL, PUBLIC_KEY) : null;
let cloud,
  account,
  failed = false;
export async function saved() {
  await queue;
}
const notice = (message) => {
  const el = $("#notice");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(notice.timer);
  notice.timer = setTimeout(() => (el.hidden = true), 5500);
};
export const get = (item) => (cloud?.rows ?? guest.rows)[item] || "";
let queue = Promise.resolve();
function write(item, value) {
  const operation = queue.then(async () => {
    if (failed) throw Error();
    if (cloud) await cloud.write(item, value);
    else {
      const previous = guest.rows[item];
      guest.rows[item] = value;
      try {
        guest.save();
      } catch (e) {
        guest.rows[item] = previous;
        throw e;
      }
    }
  });
  queue = operation.catch(() =>
    notice(
      "Could not save. Check your connection or reload to get the latest changes.",
    ),
  );
  return operation.then(
    () => true,
    () => false,
  );
}
export const completed = () =>
  new Set(
    Array.from({ length: 51 }, (_, i) => i).filter(
      (i) => get(keyFor("done", i)) === "1",
    ),
  );
export function resume() {
  if (get("last") && !get("done/" + get("last"))) return Number(get("last"));
  if (!completed().size && !get("last")) return null;
  return (
    Array.from({ length: 51 }, (_, i) => i).find((i) => !completed().has(i)) ??
    0
  );
}
export async function initialize() {
  const panel = $("#account"),
    button = $("#profile");
  const broadcast = () =>
    localStorage.setItem("academy:session", String(Date.now()));
  if (backend)
    window.addEventListener("storage", (e) => {
      if (e.key === "academy:session") location.reload();
    });
  if (backend) {
    try {
      const { data, error } = await backend.auth.getSession();
      if (error) throw error;
      account = data?.session?.user;
      if (account) cloud = await cloudData(backend, account.id);
    } catch {
      failed = true;
    }
  }
  button.textContent = failed
    ? "Sync unavailable"
    : account
      ? "My learning"
      : backend
        ? "Sign in"
        : "My learning";
  button.onclick = () => {
    panel.innerHTML =
      '<button class="close" aria-label="Close">×</button><h2>My learning</h2>';
    panel.querySelector(".close").onclick = () => panel.close();
    if (failed) {
      panel.insertAdjacentHTML(
        "beforeend",
        '<p>Could not load your account. Saving is paused. Reload to reconnect.</p><button class="action" id="retry">Reload</button>',
      );
      $("#retry").onclick = () => location.reload();
    } else if (!account && backend) {
      panel.insertAdjacentHTML(
        "beforeend",
        `<p>Sign in to sync your progress, bookmarks and notes across devices.</p>${GITHUB_ENABLED ? '<button class="action" id="oauth">Continue with GitHub</button>' : ""}
 <form id="email"><label>Email<input type="email" name="email" autocomplete="email" required></label><label>Password<input type="password" name="password" autocomplete="current-password" minlength="8" required></label>
 <button class="action">Sign in</button><button name="register">Create account</button></form><p id="message" role="status"></p>`,
      );
      const message = $("#message");
      if ($("#oauth"))
        $("#oauth").onclick = async () => {
          try {
            const { data } = await backend.auth.signIn.social({
              provider: "github",
              callbackURL: location.origin + location.pathname,
            });
            if (!data?.url) throw Error();
            location.assign(data.url);
          } catch {
            message.textContent = "GitHub sign-in is unavailable.";
          }
        };
      $("#email").onsubmit = async (e) => {
        e.preventDefault();
        const values = Object.fromEntries(new FormData(e.target));
        const register = e.submitter?.name === "register";
        message.textContent = "Connecting…";
        try {
          const result = register
            ? await backend.auth.signUp.email({ ...values, name: "Learner" })
            : await backend.auth.signIn.email(values);
          if (result.error) throw result.error;
          if (register && !(await backend.auth.getSession()).data?.session) {
            message.textContent = "Check your email, then sign in.";
            return;
          }
          broadcast();
          location.reload();
        } catch {
          message.textContent =
            "Could not continue. Check your credentials and connection.";
        }
      };
    }
    if (!failed) {
      panel.insertAdjacentHTML("beforeend", '<p id="identity"></p>');
      $("#identity").textContent = account
        ? "Signed in as " + account.email
        : "Progress, bookmarks and notes are stored in this browser on this device.";
      if (account) {
        const pending = Object.keys(guest.rows).filter(
          (k) =>
            k.startsWith("done/") &&
            guest.rows[k] &&
            !Object.hasOwn(cloud.rows, k),
        );
        if (pending.length) {
          panel.insertAdjacentHTML(
            "beforeend",
            `<button class="action" id="import">Import ${pending.length} completed steps from this browser</button><p>Only import your own work. Guest notes stay on this device.</p>`,
          );
          $("#import").onclick = async (e) => {
            e.target.disabled = true;
            for (const item of pending)
              if (!(await write(item, "1"))) {
                e.target.textContent = "Import paused. Reload to retry.";
                return;
              }
            location.reload();
          };
        }
      }
      const list = document.createElement("div");
      list.innerHTML = "<h3>Saved lessons</h3>";
      for (let i = 0; i <= 50; i++) {
        if (!get(keyFor("bookmark", i)) && !get(keyFor("note", i))) continue;
        const a = document.createElement("a");
        a.href = "#page/" + i;
        a.textContent =
          "Lesson " +
          String(i).padStart(2, "0") +
          (get(keyFor("note", i)) ? " · Notes" : " · Bookmark");
        a.onclick = () => panel.close();
        list.append(a);
      }
      if (!list.querySelector("a"))
        list.append("Bookmark a lesson or add a note to find it here.");
      panel.append(list);
    }
    if (account) {
      panel.insertAdjacentHTML(
        "beforeend",
        '<button id="logout">Sign out</button>',
      );
      $("#logout").onclick = async () => {
        await queue;
        await backend.auth.signOut();
        broadcast();
        location.reload();
      };
    }
    panel.showModal();
  };
}
export function attach(i) {
  const item = (kind) => keyFor(kind, i);
  if (!failed && get("last") !== String(i).padStart(2, "0"))
    write("last", String(i).padStart(2, "0"));
  const tools = document.createElement("div");
  tools.className = "tools";
  tools.innerHTML = `<button id="bookmark"></button><details><summary>My notes</summary><textarea maxlength="4000" aria-label="Lesson notes" placeholder="What would you like to remember?"></textarea><button id="save">Save note</button></details>
 <label>Track <select><option value="">Both</option><option>Python</option><option>TypeScript</option></select></label>`;
  $("article h1").after(tools);
  if (failed) {
    tools.textContent = "Saving paused. Reload to reconnect.";
    $("#mark").disabled = true;
    return;
  }
  const note = tools.querySelector("textarea"),
    track = tools.querySelector("select");
  note.value = get(item("note"));
  $("#save").onclick = async () => {
    if (await write(item("note"), note.value)) {
      tools.querySelector("summary").textContent = note.value
        ? "My notes •"
        : "My notes";
      notice(account ? "Note saved to account" : "Note saved on this browser");
    }
  };
  if (note.value) tools.querySelector("summary").textContent = "My notes •";
  track.value = get("track");
  const order = () => {
    const blocks = [...document.querySelectorAll("article details")].filter(
      (el) =>
        el.querySelector("summary")?.textContent.includes("Working solution"),
    );
    if (blocks.length === 2) {
      const preferred = blocks.find((b) =>
        b.textContent
          .split("\n")
          .slice(0, 3)
          .join(" ")
          .includes(track.value || "Python"),
      );
      if (preferred && blocks[0].parentNode === preferred.parentNode)
        blocks[0].before(preferred);
    }
  };
  order();
  track.onchange = async () => {
    if (await write("track", track.value)) order();
    else track.value = get("track");
  };
  for (const [selector, kind, on, off] of [
    ["#bookmark", "bookmark", "★ Bookmarked", "☆ Bookmark"],
    ["#mark", "done", "Completed · Undo", "Mark complete"],
  ]) {
    const button = $(selector);
    const update = () => {
      button.textContent = get(item(kind)) ? on : off;
      button.setAttribute("aria-pressed", String(Boolean(get(item(kind)))));
    };
    update();
    button.onclick = async () => {
      button.disabled = true;
      await write(item(kind), get(item(kind)) ? "" : "1");
      update();
      button.disabled = false;
    };
  }
}
