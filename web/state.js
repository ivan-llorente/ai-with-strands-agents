export const project = "incident";
export const keyFor = (kind, i) => kind + "/" + String(i).padStart(2, "0");
export function guestData(storage) {
  const key = "academy:" + project;
  const read = (k, fallback) => {
    try {
      return JSON.parse(storage.getItem(k)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const rows = read(key, {});
  const legacy = read("incident-v1", []);
  if (!rows.migrated && Array.isArray(legacy)) {
    for (const i of legacy)
      if (Number.isInteger(i) && i >= 0 && i <= 50)
        rows[keyFor("done", i)] = "1";
    rows.migrated = true;
  }
  return { rows, save: () => storage.setItem(key, JSON.stringify(rows)) };
}
export async function cloudData(client, user) {
  const table = () => client.from("learning_state");
  const { data, error } = await table()
    .select("item,value,revision")
    .eq("project", project)
    .eq("owner_id", user);
  if (error) throw error;
  const rows = Object.fromEntries(data.map((row) => [row.item, row.value]));
  const versions = new Map(data.map((row) => [row.item, row.revision]));
  return {
    rows,
    async write(item, value) {
      const revision = versions.get(item);
      const query = revision
        ? table()
            .update({ value, revision: revision + 1 })
            .eq("project", project)
            .eq("owner_id", user)
            .eq("item", item)
            .eq("revision", revision)
        : table().insert({ owner_id: user, project, item, value });
      const result = await query.select("revision");
      if (result.error || result.data?.length !== 1)
        throw Error("Update failed or stale");
      versions.set(item, result.data[0].revision);
      rows[item] = value;
    },
  };
}
