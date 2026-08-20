import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "施肥方案";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "fert_plan",
    description: "施肥方案：按参数返回植物养护方案。",
    parameters: {"category":{"type":"string","description":"植物类别（观叶植物/观花植物/多肉植物/果树/兰花/水生植物/蔬菜/香草），默认观叶植物"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const cat = a.category || "观叶植物";
  const rows = {
    "观叶植物": { npk: "氮为主 20-10-10", type: "通用液肥/缓释肥", freq: "生长期每2周1次", dilution: "1:1000", tip: "氮促叶色浓绿，冬季停肥" },
    "观花植物": { npk: "磷钾为主 10-30-20", type: "花卉专用肥/磷酸二氢钾", freq: "现蕾前每周1次", dilution: "1:1500", tip: "磷钾促花，花苞期勿施氮肥过多" },
    "多肉植物": { npk: "均衡低氮 5-10-10", type: "多肉缓释肥", freq: "春秋每月1次", dilution: "1:2000", tip: "多肉怕肥，宁稀勿浓，夏冬休眠停肥" },
    "果树": { npk: "氮磷钾均衡 15-15-15", type: "复合肥+有机肥", freq: "萌芽前/坐果后/采果后", dilution: "穴施或沟施", tip: "花前补硼、坐果后补钾增甜" },
    "兰花": { npk: "淡肥 10-10-10", type: "兰花专用肥", freq: "生长期每3周1次", dilution: "1:2000", tip: "兰花忌浓肥，宁少勿多" },
    "水生植物": { npk: "磷钾为主 10-20-15", type: "缓释棒肥", freq: "生长期每月1次", dilution: "直接埋入盆土", tip: "勿施入水中以免藻类爆发" },
    "蔬菜": { npk: "均衡 15-15-15", type: "有机肥+复合肥", freq: "定植后每2周1次", dilution: "1:800", tip: "叶菜多氮、果菜多磷钾" },
    "香草": { npk: "低浓度 5-5-5", type: "有机液肥", freq: "每月1次", dilution: "1:1500", tip: "香草少肥味更浓，浓肥易徒长" },
  };
  const r = rows[cat] || rows["观叶植物"];
  return { output: { category: cat, npk: r.npk, type: r.type, freq: r.freq, dilution: r.dilution, tip: r.tip, note: "薄肥勤施：按推荐浓度减半起步；施肥前土壤微湿防烧根；夏季高温/冬季低温停肥。" } };
})(args),
  }));
}

export { apply, inject, name };
