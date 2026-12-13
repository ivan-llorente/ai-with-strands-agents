import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { guestData, cloudData } from "./state.js";
test("legacy completions migrate once and undo survives reload", () => {
  const data = new Map([["incident-v1", "[1,2,2,50,51,-1]"]]);
  const storage = {
    getItem: (k) => data.get(k),
    setItem: (k, v) => data.set(k, v),
  };
  const guest = guestData(storage);
  assert.deepEqual(Object.keys(guest.rows).sort(), [
    "done/01",
    "done/02",
    "done/50",
    "migrated",
  ]);
  guest.rows["done/01"] = "";
  guest.save();
  assert.equal(guestData(storage).rows["done/01"], "");
});
test("stale updates must not replace the displayed value", async () => {
  const query = {
    select() {
      return this;
    },
    eq() {
      return this;
    },
    data: [{ item: "note/00", value: "draft", revision: 1 }],
    update() {
      this.data = [];
      return this;
    },
  };
  const cloud = await cloudData({ from: () => query }, "A");
  await assert.rejects(cloud.write("note/00", "changed"));
  assert.equal(cloud.rows["note/00"], "draft");
});
test("PostgreSQL grants and policies isolate accounts and clean up deleted users", async () => {
  const db = new PGlite();
  try {
    await db.exec(`
 create role authenticated;
 create role anon;
 create schema auth;
 create table auth."user"(id text primary key);
 insert into auth."user" values ('A'),('B');
 create function auth.uid() returns text language sql stable as $$ select current_setting('test.account') $$;
 grant usage on schema auth to authenticated;
 `);
    for (const f of readdirSync("../migrations")
      .filter((f) => f.endsWith(".sql"))
      .sort())
      await db.exec(readFileSync("../migrations/" + f, "utf8"));
    const read = () => db.query("select * from learning_state");
    await db.exec("set role anon");
    await assert.rejects(read(), /permission denied/);
    await db.exec(
      "set role authenticated;set test.account='A'; insert into learning_state(project,item,value) values ('incident','note/01','private')",
    );
    await db.exec("set test.account='B'");
    assert.equal((await read()).rows.length, 0);
    assert.equal(
      (
        await db.query(
          "update learning_state set value='other' where owner_id='A'",
        )
      ).affectedRows,
      0,
    );
    await assert.rejects(
      db.exec(
        "insert into learning_state(owner_id,project,item,value) values ('A','incident','done/02','1')",
      ),
      /row-level security/,
    );
    await db.exec(
      "insert into learning_state(project,item,value) values ('incident','note/01','own'); set test.account='A'",
    );
    assert.equal((await read()).rows[0].value, "private");
    await db.exec("reset role; delete from auth.\"user\" where id='A'");
    assert.deepEqual(
      (await read()).rows.map((r) => r.owner_id),
      ["B"],
    );
  } finally {
    await db.close();
  }
});
