const assert=require("node:assert/strict"),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const load=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8')
const ctx={window:{}};for(const f of ['catalog.js','quiz.js'])vm.runInNewContext(load(f),ctx)
const chapters=ctx.window.COURSE_CATALOG.courses[0].chapters
const units=chapters.flatMap(ch=>ch.units),qs=units.flatMap(u=>u.questions)
const curriculum=require('../core/curriculum.js'),lab=require('../core/lab-model.js')
test('八章课堂题、拓展题与自测题按实际小节可达',()=>{
 assert.equal(chapters.length,8)
 assert.equal(units.length,64)
 assert.equal(qs.length,512)
 assert.equal(new Set(qs.map(q=>q.context+q.prompt)).size,512)
 assert.equal(units.flatMap(u=>curriculum.core(u)).length,191)
 for (const u of units) {
  assert.ok(curriculum.extra(u).some(q=>q.type==='s'),u.id)
  assert.ok(u.lesson&&curriculum.example(u))
  const ids=new Set([...curriculum.core(u),...curriculum.extra(u)].map(q=>q.id));assert.equal(ids.size,u.questions.length)
 }
 for(const q of qs){
  assert.ok(q.label&&q.context&&q.prompt&&q.explanation,q.id)
  assert.equal(q.version,3)
  if(q.options)assert.equal(q.options.length,new Set(q.options).size,q.id)
  if(q.type==='o')assert.deepEqual([...q.answer].sort(),q.options.map((_,i)=>i).join(',').split(',').map(Number))
 }
})
test('图中所指的点和曲线在当前题中可见',()=>{
 let n=0
 for(const q of qs){
   const html=ctx.window.Quiz.questionPlot(q.id)
   if(/图中的|在图中|下图|图中红点|图中有|对照图表/.test(q.context+q.prompt))assert.ok(html,q.id)
   if(html){assert.match(html,/aria-label/);assert.doesNotMatch(html,/NaN|undefined|Infinity/);n++}
 }
 assert.equal(n,20)
})
test('实验的每张知识卡都配有可用的编译公式和解释',()=>{
 let n=0
 for(const cards of Object.values(lab.cards)) for(const [tag,title,tex,desc] of cards) {
   assert.ok(tag&&title&&tex&&desc.length>=15)
   const [image,w]=lab.formulas[tex]
   assert.match(image,/^data:image\/png;base64,iVBORw/)
   assert.ok(w>20&&w<260)
   n++
 }
 assert.equal(n,18)
})

const quizState=require('../core/quiz-state.js')
test('从任一题的网址进入正确题组，保留上次输入和选项排列',()=>{
 for(const u of units)for(const group of [curriculum.core(u),curriculum.extra(u)]){
  const draft=quizState.create(group)
  draft.index=1
  draft.items[0].help=1
  for(const [i,q] of group.entries()){
   assert.equal(q.unit,u.id)
   assert.equal(quizState.create(group,null,q.id).index,i)
   const next=quizState.create(group,draft,q.id)
   assert.equal(next.index,i)
   assert.deepEqual(next.items,JSON.parse(JSON.stringify(draft.items)))
   assert.equal(draft.index,1)
  }
  assert.equal(quizState.create(group,draft,'missing').index,1)
 }
})
