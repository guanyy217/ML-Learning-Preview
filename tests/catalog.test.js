const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const Quiz = require("../core/quiz-state"), Science = require("../core/science"), Curriculum = require("../core/curriculum");

// 题库与提示按浏览器的方式载入：题库挂在 window 上，提示按关卡编号取。
const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../catalog.js"), "utf8"), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../hints.js"), "utf8"), sandbox);
const catalog = sandbox.window.COURSE_CATALOG, hints = sandbox.window.QuestionHints;
const pad = n => String(n).padStart(2, "0");
const every = read => catalog.courses.flatMap(c => c.chapters.flatMap(ch => ch.units.flatMap(u => u.questions.map(q => [u, q, read(q, u, ch, c)]))));
const right = q => q.type === "s" ? q.answer : q.type === "n" ? String(q.answer) : q.type === "f" ? q.answer[0] : q.answer;
const wrong = q => q.type === "s" ? (q.answer + 1) % q.options.length : q.type === "n" ? String(q.answer + 1) : q.type === "f" ? "不是答案" : q.answer.slice(1);

test("编号、归属与来源逐题一致", () => {
  const seen = new Set();
  for(const [u, q, [ch, course]] of every((q, u, ch, c) => [ch, c])) {
    assert(!seen.has(q.id), q.id);
    seen.add(q.id);
    assert.equal(q.id, `${u.id}-${pad(u.questions.indexOf(q) + 1)}`);
    assert.equal(q.chapter, ch.id);
    assert.equal(q.course, course.id);
    assert(q.prompt && q.explanation, q.id);
    assert.equal(q.version,3,q.id);
    assert(q.context && q.context.trim().length>=10,q.id);
    assert(q.label && q.label.trim(),q.id);
    assert.equal(q.source.length, 3, q.id);
    assert.match(q.source[0], /^教师PPT 第\d{2}章 [\d、–]+页$/, q.id);
  }
});

test("关卡编号、页码与核心题安排完整", () => {
  for(const course of catalog.courses) for(const [c, chapter] of course.chapters.entries()) {
    assert.equal(chapter.id, pad(c + 1));
    if(chapter.enabled)assert(chapter.units.length > 0, chapter.id);
    for(const [i, unit] of chapter.units.entries()) {
      assert.equal(unit.id, `ml-${chapter.id}-${pad(i + 1)}`);
      assert(unit.title && unit.lesson && unit.topic, unit.id);
      assert.match(unit.pages, /^\d+–\d+$/, unit.id);
      const core = Curriculum.core(unit);
      assert(core.length >= 2 && core.length <= 3, unit.id);
      assert(core.every(q => q.unit === unit.id), unit.id);
      assert(Curriculum.example(unit), unit.id);
    }
  }
});

test("每道题的标准答案判对，错误作答判错", () => {
  for(const [u, q] of every(() => null)) {
    assert(Quiz.valid(q, right(q)), q.id);
    assert(Science.mark(q, right(q)), q.id);
    if(["o", "p"].includes(q.type))continue;
    assert(Quiz.valid(q, wrong(q)), q.id);
    assert(!Science.mark(q, wrong(q)), q.id);
  }
});

test("题型字段完整，数据表行列一致", () => {
  for(const [u, q] of every(() => null)) {
    if(q.type === "s" || q.type === "m") {
      assert(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 4, q.id);
      assert.equal(new Set(q.options).size, q.options.length, q.id);
      assert(q.options.every(o => typeof o === "string" && o.trim()), q.id);
      assert(q.type === "s" ? Number.isInteger(q.answer) : Array.isArray(q.answer) && q.answer.length > 0, q.id);
    }
    if(q.type === "f") {
      assert(Array.isArray(q.answer) && q.answer.length > 0 && q.answer.every(a => typeof a === "string" && a.trim()), q.id);
      assert(q.prompt.includes("____"), q.id);
    }
    if(q.type === "n")assert(Number.isFinite(q.answer), q.id);
    if(q.table) {
      assert(Array.isArray(q.table.head) && q.table.head.length >= 2, q.id);
      assert(Array.isArray(q.table.rows) && q.table.rows.length > 0, q.id);
      assert(q.table.rows.every(r => Array.isArray(r) && r.length === q.table.head.length), q.id);
    }
  }
});

test("每道题都有三段提示，后两段各不相同", () => {
  for(const [u, q] of every(() => null)) {
    const texts = hints(q, u);
    assert.equal(texts.length, 3, q.id);
    assert(texts.every(t => typeof t === "string" && t.trim()), q.id);
    assert.notEqual(texts[1], texts[2], q.id);
  }
});

test("只有“正确／错误”两个选项的单选题显示为判断题", () => {
  assert.equal(Quiz.typeName({type: "s", options: ["错误", "正确"]}), "判断题");
  assert.equal(Quiz.typeName({type: "s", options: ["正确", "错误", "无法确定"]}), "单选题");
  assert.equal(Quiz.typeName({type: "s", options: ["甲", "乙"]}), "单选题");
  assert.equal(Quiz.typeName({type: "m"}), "多选题");
  assert.equal(Quiz.typeName({type: "n"}), "计算题");
  assert.equal(Quiz.typeName({type: "f"}), "填空题");
});

test("取自开放题源的题目带出处、原题和答案依据", () => {
  let taken = 0;
  for(const [u, q] of every(() => null)) {
    const p = q.provenance;
    if(!p) {
      const ref=q.reference;
      assert(ref && ref.task && ref.topic && ref.credit, q.id);
      assert(["Zhou","MIT6036","MIT15071"].includes(ref.set),q.id);
      assert.equal(q.source[2],ref.name+" · "+ref.item,q.id);
      assert.match(ref.url,/^https:\/\/(cs\.nju\.edu\.cn|github\.com|ocw\.mit\.edu)\//);
      assert.match(ref.item, /^(习题 \d+\.\d+|作业 \d+ · .+)$/);
      continue;
    }
    taken++;
    assert(["译", "改写", "课文"].includes(p.edit), q.id);
    assert.equal(q.source[2], p.edit === "课文"? "据" + p.name + "课文编写（" + p.licence + "）": (p.edit === "改写"?"改写自": "译自") + p.name + "（" + p.licence + "）", q.id);
    for(const field of ["set", "name", "licence", "item", "original"])assert(typeof p[field] === "string" && p[field].trim(), q.id + " " + field);
    assert.match(p.url, /^https:\/\//, q.id);
    assert(Array.isArray(p.options) && p.options.every(o => typeof o === "string" && o.trim()), q.id);
    assert("key" in p, q.id + " key must be stated, null when the set publishes none");
    if(p.key !== null)assert(typeof p.key === "string" && p.key.trim(), q.id);
    // 据课文编写的题：没有原题和题源答案，必须给出课文原句作为依据。
    if(p.edit === "课文") {
      assert.equal(p.key, null, q.id);
      assert.equal(p.options.length, 0, q.id);
      assert(typeof p.basis === "string" && p.basis.length > 10, q.id);
      assert.match(p.basisUrl, /^https:\/\//, q.id);
      continue;
    }
    // 题源不公布答案时，必须给出课文原句作为依据。
    if(p.key === null) {
      assert(typeof p.basis === "string" && p.basis.length > 20, q.id);
      assert.match(p.basisUrl, /^https:\/\//, q.id);
    }
    if(p.edit === "译")assert.equal(p.options.length, ["s", "m"].includes(q.type)? q.options.length: 0, q.id);
    // 选项一一对应且顺序不变时，中文答案必须就是题源给出的答案。
    if(p.edit === "译" && q.type === "s" && /^[A-Z]+$/.test(p.key || "") && p.options.length === q.options.length)
      assert.equal(q.answer, p.key.charCodeAt(0) - 65, q.id);
    if(p.edit === "译" && q.type === "m" && /^[A-Z]+$/.test(p.key || "") && p.options.length === q.options.length)
      assert.deepEqual([...q.answer], [...p.key].map(c => c.charCodeAt(0) - 65), q.id);
  }
  assert.equal(taken,99);
});

test("题号和来源可追溯，旧题版本不与新题复用",()=>{
 const rows=every(q=>q).map(r=>r[2]);
 assert.equal(rows.filter(q=>q.reference?.set==="Zhou").length,258);
 assert.equal(rows.filter(q=>q.reference?.set?.startsWith("MIT")).length,155);
 assert.equal(rows.filter(q=>q.version===3).length,512);
 assert.equal(new Set(rows.map(q=>q.context+" "+q.prompt)).size,512);
 assert(rows.every(q=>q.reference || ["译","改写"].includes(q.provenance?.edit)));
});
