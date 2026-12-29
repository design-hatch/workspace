// 换过品牌色的组件库，把和默认不同的品牌色打印成 CSS，存成项目里的 brand.css，不用手抄。
// 在 Pencil MCP 的 execute 里对项目自己的 <端>.lib.pen 运行，把整个文件的内容贴进 input。
(() => {
  const { variables } = GetVariables();
  const css = (value) =>
    value.startsWith("$") ? `var(--${value.slice(1).replace(/^palette-/, "ui-palette-")})` : value.toLowerCase();
  const read = (name) => {
    const variable = variables[name];
    if (!variable) throw new Error(`没有变量 ${name}`);
    if (!Array.isArray(variable.value)) return variable.value;
    const values = new Set(variable.value.map(({ value }) => value));
    if (values.size > 1) throw new Error(`${name} 浅色和深色的值不同，换肤时要一样`);
    return [...values][0];
  };
  // 亮的品牌色才改这四个，默认指向哪一级见 README.md 的“换肤”
  const solid = {
    "color-brand-solid": "$palette-brand-600",
    "color-brand-solid-hover": "$palette-brand-700",
    "color-brand-solid-pressed": "$palette-brand-800",
    "color-brand-on-solid": "$palette-neutral-0",
  };
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const lines = steps.map((step) => `  --ui-palette-brand-${step}: ${css(read(`palette-brand-${step}`))};`);
  const changed = Object.keys(solid).filter((name) => read(name) !== solid[name]);
  if (changed.length > 0) lines.push("");
  for (const name of changed) lines.push(`  --${name.replace(/^color-/, "color-ui-")}: ${css(read(name))};`);
  Print(`:root {\n${lines.join("\n")}\n}`);
})();
