# 设计约定

- 本仓库是与业务无关的共享设计中心，定位、结构和设计原则见 `README.md`。
- 不放具体项目的设计、品牌素材和业务文案；项目的设计放在项目自己的仓库。
- 仓库按公开的标准整理：不放不许分发的素材，例如 Apple（包括 Apple Pay）和银联的标志，规则见 `foundations/README.md` 的“第三方标志”。
- 设计工具为 Pencil，源文件为 `.pen`。只通过 Pencil MCP 工具读写 `.pen`，不要用 Read、Grep 或 shell 直接读取或修改内容。
- 开始设计前，先读 `foundations/` 和对应的 `platforms/<端>/README.md`。
- 以覆盖清单为准：清单里没有的先补清单，设计完成并检查过再勾选。
- 颜色、字体、间距、圆角引用 `foundations/` 的变量，不写死数值；颜色只用 `color-` 语义色，不直接用 `palette-`。
- 变量只在 `foundations/foundations.pen` 里改，改完同步到各端的组件库 `<端>.lib.pen`，并核对两边一致。
- 组件只放在 `<端>.lib.pen`，布局只放在 `<端>-layouts.pen`，布局引用组件库里的组件和变量，不复制、不另建。
- 组件用 `variants` 组织类型、尺寸和状态；同一部件在各变体里保持同名，实例切换变体时内容才不会丢。
- Pencil 的宽高不能绑定变量，按 `foundations/README.md` 的 `size-` 规格写数值。
- Pencil 调用超时不代表失败，先查文档状态再决定是否重试，避免重复创建。
- 各端差异明显的组件各自设计，不为了统一而牺牲该端的操作习惯。
