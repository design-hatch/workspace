// 把 foundations.pen 的变量导出成 tokens.json，供 ui 仓库生成代码主题。
// 在 Pencil MCP 的 execute 里对 foundations.pen 运行：eval(ReadAsset("export-tokens.js"))
(() => {
  const { variables } = GetVariables();
  const ref = (v) => (typeof v === "string" && v.startsWith("$") ? `{${v.slice(1)}}` : v);
  const tokens = {};
  for (const name of Object.keys(variables).sort()) {
    const { type, value } = variables[name];
    if (!Array.isArray(value)) {
      tokens[name] = { type, value: ref(value) };
      continue;
    }
    const byMode = {};
    for (const entry of value) byMode[entry.theme.mode] = ref(entry.value);
    if (!("light" in byMode) || !("dark" in byMode)) throw new Error(`${name} 缺少浅色或深色的值`);
    tokens[name] = { type, value: { light: byMode.light, dark: byMode.dark } };
  }
  WriteAsset("tokens.json", JSON.stringify({ source: "foundations.pen", tokens }, null, 2) + "\n");
  Print("tokens:", Object.keys(tokens).length);
})();
