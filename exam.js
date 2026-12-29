(function() {
  "use strict";
  // 每个单元抽一道选择题。体验卷只在交卷后复盘，绝不向正式考核接口提交。
  function trial(container,api) {
    const {el,button,card}=api,chapters=window.COURSE_CATALOG.courses[0].chapters;
    const head = el('div','page-header');head.append(el('h1','','章节自测'));
    const stage=el('div');container.append(head,stage);
    let ci=0;
    function choose(){
      const intro=card("选择章节");
      const sel=el('select','demo-chapter');
      sel.setAttribute('aria-label','选择章节');
      chapters.forEach((c,i)=>{
        const o=el('option','', '第 '+(i+1)+' 章　'+c.title);o.value=i;sel.append(o);
      });
      sel.value=ci;
      sel.onchange=()=>{ci=Number(sel.value)};
      intro.append(el('p','muted','每章 8 道单选题，作答后可以回看题目。交卷后显示分数和解析，自测不计入课堂成绩。'),sel,
        button('开始自测',()=>start(chapters[ci]),'primary'));
      stage.replaceChildren(intro);
    }
    function start(ch){
      const qs=ch.units.map(u=>{
        const subset=Curriculum.extra(u).filter(q=>q.type==='s');
        const pool=subset.length?subset:u.questions.filter(q=>q.type==='s');
        return pool[Math.floor(Math.random()*pool.length)];
      });
      const order=qs.map(q=>QuizState.shuffleOptions(q)),ans=Array(qs.length).fill(null);
      let index=0;
      function render(){
        const q=qs[index],done=index===qs.length-1;
        const panel=card('第 '+ch.id+' 章　·　第 '+(index+1)+' / '+qs.length+' 题');
        const box=el('section','exam-question');
        box.append(el('p','question-context',q.context));
        if(q.table){
          const frame=el('div','table-wrap quiz-table'),table=el('table');
          [q.table.head,...q.table.rows].forEach((row,i)=>{
            const tr=el('tr');
            row.forEach(t=>tr.append(el(i?'td':'th','',String(t))));table.append(tr);
          });
          frame.append(table);box.append(frame);
        }
        const img=Quiz.questionPlot(q.id);if(img)box.insertAdjacentHTML('beforeend',img);
        box.append(el('h3','',q.prompt));
        const actions=el('div','actions');
        if(index)actions.append(button('上一题',()=>{index--;render()},'secondary'));
        const next=button(done?'交卷并看解析':'下一题',()=>{
          if(ans[index]==null)return;
          if(done){if(ans.every(a=>a!=null))results()}else{index++;render()}
        },'primary');
        next.disabled=ans[index]==null;
        order[index].forEach(j=>{
          const op=el('label'),radio=el('input');
          radio.name='demo-'+q.id;radio.value=j;radio.type='radio';radio.checked=ans[index]===j;
          radio.onchange=()=>{ans[index]=j;next.disabled=false};
          op.append(radio,el('span','',q.options[j]));box.append(op);
        });
        actions.append(next);panel.append(box,actions);stage.replaceChildren(panel);
        panel.scrollIntoView({block:'start'});
      }
      function results(){
        const right=qs.filter((q,i)=>q.answer===ans[i]).length;
        const panel=card('答对 '+right+' / '+qs.length+' 题，得 '+(100*right/qs.length)+' 分');
        panel.append(el('p','muted','展开任一题，查看你的选择和判断依据。'));
        qs.forEach((q,i)=>{
          const d=el('details','demo-review');
          d.append(el('summary','', (i+1)+'. '+(q.answer===ans[i]?'答对':'答错')+'　'+q.label),
              el('p','',q.context));
          if(q.table){
            const wrap=el('div','table-wrap quiz-table'),table=el('table');
            [q.table.head,...q.table.rows].forEach((row,l)=>{
              const tr=el('tr');row.forEach(t=>tr.append(el(l?'td':'th','',String(t))));table.append(tr);
            });wrap.append(table);d.append(wrap)
          }
          const img=Quiz.questionPlot(q.id);if(img)d.insertAdjacentHTML('beforeend',img);
          d.append(el('p','',q.prompt),el('p','','你的选择　'+q.options[ans[i]]));
          if(q.answer!==ans[i])d.append(el('p','','正确答案　'+q.options[q.answer]));
          d.append(el('p','',q.explanation));panel.append(d);
        });
        panel.append(button('返回章节选择',choose,'secondary'));stage.replaceChildren(panel);
        panel.scrollIntoView({block:'start'});
      }
      render();
    }
    choose();
  }

  // 考核入口按公开体验和已登录学生区分。
  function mount(container, api) {
    const {el, button, card, request, account, preview, openLogin, toast} = api;
    if(preview || account?.demo || !account)return trial(container,api);
    const formHost = el("div");
    let busy = false;
    const title = el("div", "page-header");
    title.append(el("h1", "", "正式考核"));
    container.append(title);
    const rule = card("提交规则");
    rule.append(el("p", "", "每章 8 题，总分 100。每题 12.5 分，所有题目作答后才能交卷。"), el("p", "small muted", "考核不提供提示或答案，交卷后不可修改；平时练习、提示与答案查看不计入正式成绩。"));
    container.append(rule);
    const chapters = el("div");
    container.append(chapters, formHost);
    // 读取服务端考核状态，提交过的试卷不可再次开启。
    async function refresh() {
      try {
        const status = await request("/api/exams");
        chapters.replaceChildren();
        for(const [id, name] of [["01", "机器学习导论与学习范式"], ["02", "线性回归与梯度下降"]]) {
          const c = card();
          c.classList.add("exam-card");
          c.append(el("h2", "", name));
          const info = status[id];
          c.append(el("span", "pill", info?.submitted?"已交卷 · "+info.score+" 分": info?"考核进行中": "未开始"));
          const start = button(info?"继续考核": "开始考核", async() => {
            if(busy)return;
            busy = true;
            start.disabled = true;
            try {
              paper(await request("/api/exam/start", {chapter: id}), false);
            } catch(e) {
              toast(e.message);
            } finally {
              busy = false;
              start.disabled = false;
            }
          }, "primary");
          start.disabled = !!info?.submitted;
          c.append(start);
          chapters.append(c);
        }
      } catch(e) {
        toast(e.message);
      }
    }
    // 体验卷在本地判分；正式试卷只向服务端提交作答。
    function paper(exam, example) {
      formHost.replaceChildren();
      if(!example)chapters.hidden = true;
      const answers = {};
      const box = card(example?"体验卷": "第 "+Number(exam.chapter)+" 章考核");
      const count = el("span", "small muted", "0 / "+exam.questions.length+" 已作答"),
        form = el("form", "exam-form"),
        submit = el("button", "primary", "确认交卷");
      submit.type = "submit";
      submit.disabled = true;
      // 全部题目已填写且无提交请求进行中时才允许交卷。
      function update() {
        const n = Object.keys(answers).length;
        count.textContent = n+" / "+exam.questions.length+" 已作答";
        submit.disabled = n !==exam.questions.length || busy;
      }
      exam.questions.forEach((q, i) => {
        const d = el("section", "exam-question");
        if(q.context)d.append(el("p","question-context",q.context));
        if(q.table){
          const frame=el("div","table-wrap quiz-table"),table=el("table");
          for(const [r,record] of [q.table.head,...q.table.rows].entries()){
            const tr=el("tr");record.forEach(v=>tr.append(el(r?"td":"th","",String(v))));table.append(tr);
          }
          frame.append(table);d.append(frame);
        }
        const img=Quiz.questionPlot(q.id);
        if(img)d.insertAdjacentHTML("beforeend",img);
        d.append(el("h3", "", (i+1)+". "+q.prompt));
        if(q.type ==="s") {
          // 展示顺序独立于服务端使用的原始选项索引。
          QuizState.shuffleOptions(q).forEach(j => {
            const op = q.options[j];
            const l = el("label"), r = el("input");
            r.type = "radio";
            r.name = "q-"+q.id;
            r.value = j;
            r.onchange = () => {
              answers[q.id] = j;
              update();
            };
            l.append(r, el("span", "", op));
            d.append(l);
          });
        } else {
          const input = el("input");
          input.type = "number";
          input.step = "any";
          input.placeholder = "输入数值";
          input.setAttribute("aria-label", "第 "+(i+1)+" 题答案");
          input.oninput = () => {
            if(input.value !=="" && Number.isFinite(Number(input.value)))answers[q.id] = input.value; else delete answers[q.id];
            update();
          };
          d.append(input);
        }
        form.append(d);
      });
      const footer = el("div", "exam-submit");
      footer.append(count, submit);
      form.append(footer);
      // 阻止重复提交；体验结果不向教师服务器发送。
      form.onsubmit = async e => {
        e.preventDefault();
        if(busy || Object.keys(answers).length !==exam.questions.length)return;
        if(!confirm(example?"完成体验卷？": "确认正式交卷？提交后不能修改。"))return;
        busy = true;
        update();
        try {
          let result;
          if(example) {
            const correct = exam.questions.filter(q => Science.mark(q, q.type ==="n"?answers[q.id]: Number(answers[q.id]))).length;
            result = {correct, total: exam.questions.length, score: correct/exam.questions.length*100};
          } else result = await request("/api/exam/submit", {exam_id: exam.exam_id, answers});
          box.replaceChildren(el("h2", "", example?"体验结果": "正式成绩已提交"), el("strong", "exam-score", result.score+" 分"), el("p", "", result.correct+" / "+result.total+" 道答对"), el("p", "small muted", example?"仅保存在本次页面体验，不计入课堂成绩。": "教师后台可查看并导出。"));
          box.append(button("返回", () => {
            formHost.replaceChildren();
            if(!example) {
              chapters.hidden = false;
              refresh();
            }
          }, "primary"));
        } catch(e) {
          toast(e.message);
        } finally {
          busy = false;
          update();
        }
      };
      box.append(form);
      formHost.append(box);
      box.scrollIntoView({block: "start"});
    }
    refresh();
  }
  window.Exam = {mount};
})();

