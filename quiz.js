(function() {
  "use strict";
  // 创建可恢复的答题会话；持久化由页面传入的接口负责。
// 坐标、读数与题干使用相同的量纲。图中的线段和曲线由浏览器根据记录实时生成。
function questionPlot(id) {
 const B='#0057aa', R='#ba2130', D='#1c344f', A='#657b95', G='#dfe6ee';
 let buf='',h=199,caption='';
 function text(x,y,s,c=D,anchor='middle',f=14) {
   buf+='<text x="'+x+'" y="'+y+'" font-size="'+f+'" fill="'+c+'" text-anchor="'+anchor+'">'+s+'</text>';
 }
 function line(x,y,X,Y,c=A,w=1.25,pattern=''){
   buf+='<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'"'+(pattern?' stroke-dasharray="'+pattern+'"':'')+'/>';
 }
 function circle(x,y,c=B,r=4.5,f=c){
   buf+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.5"/>';
 }
 function path(pts,c=B,w=2.2){
   buf+='<polyline points="'+pts.map(p=>p.map(x=>x.toFixed(2)).join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 }
 function axes(lo,hi,min,max,xt,yt,lx,ly){
   const x=a=>49+(a-lo)/(hi-lo)*310,y=b=>151-(b-min)/(max-min)*117;
   yt.forEach(t=>{line(49,y(t),359,y(t),G,1);text(36,y(t)+5,t,A,'end',13)});
   xt.forEach(t=>{line(x(t),151,x(t),156);text(x(t),172,t,A,'middle',13)});
   line(49,151,359,151,D);line(49,151,49,26,D);
   text(48,17,ly,D,'start');text(366,192,lx,D,'end');
   return [x,y]
 }
 const houses=[[60,100],[80,145],[100,155],[120,200]];
 const cost=(w,b=150)=>houses.reduce((s,[a,y])=>s+(b+w*(a-90)/10-y)**2,0)/(2*houses.length);
 switch(id) {
   case 'ml-01-05-01': {
     caption='四只西瓜在密度和含糖率两个维度上的位置，点旁为西瓜编号。';
     const [x,y]=axes(.6,.81,0,.5,[.6,.65,.7,.75,.8],[0,.2,.4],'密度','含糖率');
     [[.697,.460,1],[.774,.376,2],[.634,.264,3],[.666,.091,9]].forEach(([a,b,n])=>{
       circle(x(a),y(b));text(x(a)+9,y(b)+5,n+' 号',B,'start');
     });break;
   }
   case 'ml-02-02-01':{
     caption='房价模型估价线与实际成交点。三条虚线分别向水平、竖直和垂直于预测线的方向延伸。';
     const [x,y]=axes(76,89,131,150,[76,80,84,88],[135,145],'面积（平方米）','总价（万元）');
     const P=x(80),Q=y(145),K=1.5*(y(132)-y(131))/(x(77)-x(76));
     const d=(Q-y(135))*K/(1+K*K);
     line(P,Q,x((145-15)/1.5),Q,A,1.9,'4 3');
     line(P,Q,P,y(135),A,1.9,'4 3');line(P,Q,P+d,y(135)+K*d,A,1.9,'4 3');
     line(x(77.34),y(131.01),x(89),y(148.5),R,2.5);
     circle(P,Q);circle(P,y(135),R,3.6);
     text(P-8,Q-11,'实际 145',B,'end');text(P+6,y(135)+19,'估价 135',R,'start');break;
   }
   case 'ml-02-03-01':case 'ml-02-03-03':case 'ml-02-04-02':{
     const [x,y]=axes(8,23,0,180,[8,12,15.5,19,23],[0,50,100,150],'每多 10 平方米加价（万元）','训练代价');
     const w=id==='ml-02-03-03'?15.5:11;
     path(Array.from({length:151},(_,i)=>[x(8+i/10),y(cost(8+i/10))]));
     line(x(w),151,x(w),y(cost(w)),A,1.25,'4 3');
     circle(x(w),y(cost(w)),R,4.7);
     text(x(w)+10,y(cost(w))-(w===15.5?24:12),w===15.5?'最低点':'当前位置',R,'start');
     caption='根据四套房的成交记录计算的代价曲线。红点在加价 '+w+' 万元处。';break;
   }
   case 'ml-02-03-05':case 'ml-02-03-06':{
     const [x,y]=axes(7,24,135,165,[10,15.5,21],[140,150,160],'每多 10 平方米加价（万元）','90 平方米基准价（万元）');
     [100,60,40].forEach(L=>{
       const r=(L-cost(15.5))**.5,a=r/Math.sqrt(2.5),b=r*Math.sqrt(2);
       path(Array.from({length:121},(_,i)=>[x(15.5+a*Math.cos(Math.PI*i/60)),y(150+b*Math.sin(Math.PI*i/60))]),B,1.7);
       text(x(15.5+a)+5,y(150)+4,L,B,'start',12);
     });
     const radius=Math.sqrt(60-cost(15.5));
     const pt=d=>[x(15.5+d*radius/Math.sqrt(5)),y(150+d*radius)];
     const [u,v]=pt(1),[s,t]=pt(-1);circle(u,v,R,4);
     if(id==='ml-02-03-05'){
       circle(s,t,R,4);text(u+22,v-24,'甲',R,'start');text(s-23,t+29,'乙',R,'end');
       caption='甲、乙分别在中间一条等高线的右上方和左下方。';
     }else{
       text(u+29,v-23,'当前参数',R,'start');caption='三个同心椭圆。从外向内依次是代价 100、60 和 40。当前参数在中圈。';
     }break;
   }
   case 'ml-02-04-04': {
     const [x,y]=axes(0,3,-1,26,[0,1,2,3],[0,10,15.5,20],'更新次数','每多 10 平方米加价（万元）');
     const pts=[0,23.25,11.625,17.4375].map((v,i)=>[x(i),y(v)]);
     line(x(0),y(15.5),x(3),y(15.5),R,2,'5 4');
     text(340,17,'红虚线为最佳加价',R,'end',13);
     path(pts);pts.forEach(([a,b])=>circle(a,b,B,4));caption='加价随更新次数的变化，红色虚线为 15.5 万元。';break;
   }
   case 'ml-03-03-01': case 'ml-03-03-07': case 'ml-03-06-03':{
     const pos=id==='ml-03-03-07',ring=id==='ml-03-06-03';
     h=172;line(56,85,334,85,A);line(195,12,195,159,A);
     if(pos){
       circle(124,85,B);circle(266,85,R);text(124,70,'甲',B);text(266,70,'乙',R);
       text(124,108,'−1');text(266,108,'1');text(187,108,'0',D,'end');
       text(332,145,'水平偏移（毫米）',D,'end');caption='两处标记相对中心左右对称，纵向偏移都为零。';break;
     }
     if(ring){
       for(let i=0;i<13;i++){circle(195+Math.cos(i*2.4)*Math.sqrt(i)*6,85+Math.sin(i*2.4)*Math.sqrt(i)*6,B,3)}
       for(let i=0;i<20;i++){const r=59+5*Math.cos(i*3.6);circle(195+Math.cos(i*Math.PI/10)*r,85+Math.sin(i*Math.PI/10)*r,R,3.5,'white')}
       caption='蓝色实心点在中心。红色空心点在外侧围绕着蓝点。';
     }else{
       circle(195,85,B,5);[[135,85],[195,25],[255,85],[195,145]].forEach(([a,b])=>circle(a,b,R,5,'white'));
       caption='中心是蓝点，四个红点在四个坐标半轴上，与原点等距。';
     }
     text(328,106,'横坐标',D,'end',13);text(127,19,'纵坐标',D,'end',13);break;
   }
   case 'ml-04-01-04':{
     h=183; const H=[26,63,100,137],I=[44,81,118];
     H.forEach(t=>{I.forEach(y=>line(66,y,194,t,A,1.2));line(194,t,326,81,A,1.2)});
     I.forEach(y=>circle(66,y,B,11,'white'));H.forEach(y=>circle(194,y,B,11,'white'));circle(326,81,R,11,'white');
     text(66,172,'输入');text(194,172,'隐藏层');text(326,172,'输出层');caption='三个输入与四个隐藏单元全连接。每个隐藏单元又与唯一的输出单元相连。';break;
   }
   case 'ml-05-08-03':{
     const [x,y]=axes(0,100,0,100,[0,25,50,75,100],[0,50,100],'误报率（%）','召回率（%）');
     path([[0.0, 0.0], [0.004347826086956522, 0.0], [0.09565217391304348, 0.0], [0.09565217391304348, 0.2], [0.11739130434782609, 0.2], [0.11739130434782609, 0.3], [0.13043478260869565, 0.3], [0.13043478260869565, 0.4], [0.32608695652173914, 0.4], [0.32608695652173914, 0.5], [0.3565217391304348, 0.5], [0.3565217391304348, 0.6], [0.4217391304347826, 0.6], [0.4217391304347826, 0.7], [0.5217391304347826, 0.7], [0.5217391304347826, 0.8], [0.6565217391304348, 0.8], [0.6565217391304348, 0.9], [0.8695652173913043, 0.9], [0.8695652173913043, 1.0], [1.0, 1.0]].map(([a,b])=>[x(100*a),y(100*b)]));
     circle(x(100),y(100),R);text(x(100)-10,y(100)-9,'右上角',R,'end');
     caption='电子制造检测样本的 ROC 曲线。右上角的误报率和召回率都为百分之百。';break;
   }
   case 'ml-06-02-05':{
     h=138;[['甲',4],['乙',1]].forEach(([label,n],i)=>{
       const y=26+46*i;
       text(44,y+5,'叶'+label);
       for(let j=0;j<5;++j){
         if (j<n)circle(103+48*j,y,B,9,'white');
         else {const x=103+48*j;line(x-7,y-7,x+7,y+7,R,2.4);line(x-7,y+7,x+7,y-7,R,2.4)}
       }
     });
     circle(115,119,B,7,'white');text(133,125,'好瓜',B,'start');
     line(220,112,234,126,R,2.4);line(220,126,234,112,R,2.4);text(244,125,'坏瓜',R,'start');
     caption='叶甲四个好瓜一个坏瓜。叶乙一个好瓜四个坏瓜。';break;
   }
   case 'ml-06-03-07':{
     h=155; text(195,20,'全部 17 只瓜');
     [69,195,321].forEach((u,i)=>{
       line(195,36,u,88,i?A:B,i?1.6:2.2);
       text(u,112,['清晰','稍糊','模糊'][i],i?D:B);
       text(u,136,['7 好、2 坏','1 好、4 坏','0 好、3 坏'][i],i?D:B);
     });
     caption='按纹理把十七只瓜分为三个分支。清晰分支有九只，稍糊五只，模糊三只。';break;
   }
   case 'ml-07-01-03': {
     h=176;line(40,146,355,146,D);line(40,146,40,18,D);
     line(98,114,276,40,B,2.5);line(98,114,276,114,R,2,'5 3');line(276,114,276,40,R,2,'5 3');
     text(98,98,'甲');text(276,25,'乙');text(181,65,'直线',B);text(187,133,'横向差',R);text(290,84,'纵向差',R,'start');
     circle(98,114);circle(276,40);text(356,166,'性质一',D,'end',13);text(52,19,'性质二',D,'start',13);
     caption='两点间蓝色直线直接连接甲和乙，红色虚线先水平再竖直连接甲和乙。';break;
   }
   case 'ml-07-03-02':{
     h=184;line(37,148,362,148,D);line(37,148,37,19,D);
     text(46,17,'发电功率',D,'start');text(367,174,'辐照强度',D,'end');
     text(343,17,'教学示意',A,'end',12.5);
     for(let i=0;i<63;i++){
       const u=i/63,v=10*Math.sin(i*4.3)+6*Math.cos(i*2.17);
       circle(55+280*u,132-92*u+v,B,2.6,'white');
     }
     circle(305,125,R,5);text(295,130,'本小时',R,'end');
     caption='模拟散点中历史记录多由左下向右上分布。本小时位于右下方，周围没有其他点。';break;
   }
   case 'ml-07-03-04':{
     h=167;circle(139,82,B,66,'none');circle(193,82,R,66,'none');
     circle(139,82,B);circle(193,82,R);circle(245,82,D,4,'white');
     text(148,71,'甲',B,'end');text(184,71,'乙',R);text(238,104,'丁');
     text(310,40,'仅标出',A);text(310,59,'三个点',A);caption='甲、乙的搜索圆彼此覆盖对方的中心。丁位于乙的搜索圆内、甲的搜索圆外。';break;
   }
   case 'ml-08-01-07': {
     h=112;line(59,47,327,47,A,2);
     [59,193,327].forEach((x,i)=>{
       circle(x,47,i===2?R:B,18,'white');text(x,52,[0,2,3][i],i===2?R:B);
       if(i!==0){line(x-30,39,x-21,47,A,2);line(x-30,55,x-21,47,A,2)}
     });
     text(59,91,'出发');text(193,91,'途经');text(327,91,'任务结束',R);
     caption='从零号站出发，经二号站到达三号站，行程在此结束。';break;
   }
   case 'ml-08-01-08': {
     h=137;line(92,69,273,25,B,2);line(92,69,273,113,B,2);
     [[92,69,0],[273,25,1],[273,113,2]].forEach(([x,y,n])=>{circle(x,y,B,18,'white');text(x,y+5,n,B)});
     text(92,109,'发车');text(272,75,'两处可能的终点');
     caption='从零号站发出指令后，车辆可能到达一号站，也可能到达二号站。';break;
   }
   default:return '';
 }
 return '<div class="q-data-diagram" style="box-sizing:border-box;margin:9px auto 12px;width:100%;max-width:468px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 '+h+'" role="img" aria-label="'+caption+'" style="display:block;width:100%;height:auto;font-family:Microsoft YaHei,system-ui,sans-serif;background:#fff">'+buf+'</svg></div>';
}

  function mount(container, unit, questions, api) {
    const {el, button} = api, session = QuizState.create(questions, api.draft, api.questionId);
    const persist = () => api.saveDraft?.(session);
    // 首次显示即保存排列，尚未作答就刷新也不会重新洗牌。
    persist();
    // 将六类题型的结构化答案转换为学生可读文本。
    function answerText(q) {
      if(q.type ==="s")return q.options[q.answer];
      if(q.type ==="n")return String(q.answer);
      if(q.type ==="f")return q.answer.join(" / ");
      if(q.type ==="p")return q.items.map((x, i) => x+" → "+q.answer[i]).join("；");
      return q.answer.map(i => q.options[i]).join(q.type ==="o"?" → ": "；");
    }
    // 显示宽度按汉字计：汉字、全角符号记 1，其余记 0.55；超过 9 个汉字宽的句子才允许在任意两个字之间折行。
    function ems(text) {
      let n = 0;
      for(const ch of String(text))n += ch.codePointAt(0) >= 0x2e80?1: .55;
      return n;
    }
    // 数据表只有表头一行和数据行；异常结构不渲染，题目仍可作答。
    function dataTable(data) {
      const wrap = el("div", "table-wrap quiz-table");
      if(!Array.isArray(data?.head) || !Array.isArray(data.rows))return wrap;
      if(data.caption)wrap.append(el("p", "quiz-table-caption", String(data.caption)));
      const t = el("table"), head = el("tr");
      const cell = (tag, text) => {
        const node = el(tag, "", String(text));
        if(ems(text)>9)node.classList.add("phrase");
        return node;
      };
      data.head.forEach(h => head.append(cell("th", h)));
      t.classList.toggle("wide-data", data.head.length > 3);
      t.setAttribute("aria-label", data.caption || "题目中的记录");
      const th = document.createElement("thead"); th.append(head); t.append(th);
      const body = document.createElement("tbody"); t.append(body);
      data.rows.forEach(r => {
        const row = el("tr");
        if(Array.isArray(r))r.forEach(c => row.append(cell("td", c)));
        body.append(row);
      });
      wrap.append(t);
      wrap.tabIndex=0; wrap.setAttribute("role","region");
      wrap.setAttribute("aria-label","题目数据表");
      return wrap;
    }
    // 题目与题源的关系：翻译、改写，还是依据课文编写。
    function provenanceKind(p) {
      return p.edit ==="改写"?"中文改写": p.edit ==="课文"?"依据课文编写": "中文翻译";
    }
    // 答题后可展开：原题、题源给出的答案和答案依据，供学生和教师核对。据课文编写的题没有原题，只列课文原句。
    function provenanceBox(p) {
      const box = el("details", "class-stats quiz-provenance"), link = el("a", "", p.name+" · "+p.item);
      link.href = p.url;
      link.target = "_blank";
      link.rel = "noopener";
      box.append(el("summary", "", "题目出处与改编说明"), link,
        el("p","", "本题依照上述资料改编。题目情境、选项和讲解均为中文课堂版本。"),
        el("p","",p.licence));
      if(p.basisUrl && p.basisUrl!==p.url){
        const ref=el("a","","相关概念的课程说明");ref.href=p.basisUrl;
        ref.target="_blank";ref.rel="noopener noreferrer";box.append(ref);
      }
      return box;
    }
    // 切题前保存草稿，避免返回上一题时丢失输入。
    function navigate(i) {
      session.index = i;
      persist();
      render();
      window.scrollTo(0, 0);
    }
    // 单题渲染使用会话状态重建界面，避免控件状态与记录脱节。
    function render() {
      const index = session.index, q = questions[index], item = session.items[index], checked = item.checked, last = item.last;
      const valid = () => QuizState.valid(q, item.value);
      container.replaceChildren();
      const wrap = el("div", "quiz-shell"), top = el("div", "quiz-top");
      const exit = button("×", () => {
        persist();
        api.finish(false);
      }, "quiz-exit");
      exit.setAttribute("aria-label", "保存并退出");
      top.append(exit);
      const completed = session.items.filter(x => x.checked).length, progress = el("div", "progress-bar"), fill = el("span");
      fill.style.width = completed/questions.length*100+"%";
      progress.append(fill);
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-valuemin", "0");
      progress.setAttribute("aria-valuemax", questions.length);
      progress.setAttribute("aria-valuenow", completed);
      top.append(progress, el("span", "small muted", index+1+" / "+questions.length));
      wrap.append(top);
      const jump = el("nav", "question-jump");
      jump.setAttribute("aria-label", "题号导航");
      session.items.forEach((a, i) => {
        const b = button(String(i+1), () => navigate(i), "question-number"+(i ===index?" current": "")+(a.checked?(a.last?.revealed?" seen": a.last?.correct?" good": " bad"): ""));
        b.setAttribute("aria-label", "第 "+(i+1)+" 题"+(a.checked?(a.last?.revealed?"，已查看答案": a.last?.correct?"，已答对": "，待改正"): "，待提交"));
        if(i ===index)b.setAttribute("aria-current", "step");
        jump.append(b);
      });
      wrap.append(jump);
      const card = el("section", "quiz-body"), ctx = api.context?.(q) || unit, meta = el("div", "quiz-meta");
      meta.append(el("span", "quiz-location", "第 "+Number(q.chapter)+" 章 · "+(q.label || ctx.title)), el("span", "pill", QuizState.typeName(q)));
      if(item.attempts>0 && !checked)meta.append(el("span", "pill gold", "重新练习"));
      if(api.inWrongbook && api.changeBook) {
        const bookActions = el("div", "quiz-book-actions");
        let confirming = false;
        const bookmark = button("", () => {
          const active = api.inWrongbook(q);
          if(active && !confirming) {
            confirming = true;
            refreshBookmark();
            return;
          }
          api.changeBook(q, active?"remove": "add");
          confirming = false;
          refreshBookmark();
        }, "quiz-bookmark");
        const cancel = button("取消", () => {
          confirming = false;
          refreshBookmark();
          bookmark.focus();
        }, "quiet");
        // 移出需二次确认；订正正确不会自动删除错题。
        function refreshBookmark() {
          const active = api.inWrongbook(q);
          bookmark.textContent = confirming?"确认移出": active?"✓ 已收录": "＋ 加入错题本";
          bookmark.setAttribute("aria-pressed", String(active));
          bookmark.setAttribute("aria-label", confirming?"确认移出错题本": active?"移出错题本": "加入错题本");
          bookmark.classList.toggle("remove", confirming);
          cancel.hidden = !confirming;
        }
        bookActions.append(bookmark, cancel);
        refreshBookmark();
        meta.append(bookActions);
      }
      card.append(meta);
      const p = q.provenance;
      if(q.context)card.append(el("p","question-context",q.context));
      if(q.table)card.append(dataTable(q.table));
      const illustration=questionPlot(q.id);
      if(illustration)card.insertAdjacentHTML("beforeend",illustration);
      card.append(el("h2", "question", q.prompt));

      const questionArea = el("div", "quiz-question-area");
      while(card.firstChild)questionArea.append(card.firstChild);
      const interaction = el("div", "quiz-interaction");
      const direction = {s:"选择一项", m:"选择所有符合条件的项", p:"为每一项选择对应的答案", o:"按先后顺序点击各项", n:"填入数值", f:"填写答案"};
      interaction.append(el("h3", "quiz-answer-title", direction[q.type] || "作答"));
      card.append(questionArea, interaction);
      const options = el("div", "option-grid");
      let check;
      // 只有完整有效的作答才允许检查，并立即保存草稿。
      function update() {
        persist();
        if(check)check.disabled = !valid() || checked;
      }
      function tag(node, good, label) {
        node.classList.add(good?"correct-option": "wrong-option");
        node.append(el("span", "answer-indicator", label));
      }
      function reference(node, label) {
        node.classList.add("reference-option");
        node.append(el("span", "answer-indicator", label));
      }
      if(["s", "m", "o"].includes(q.type)) {
        if(q.type ==="o")options.append(el("p", "small muted", "依次选择步骤，按所选顺序排列。"));
        const list = el("div", "option-grid");
        options.append(list);
        // 排序反馈按学生作答顺序呈现；未提交时允许重排。
        function refresh() {
          list.replaceChildren();
          // 展示字母取当前位置，提交值始终使用题库原始索引。
          const order = q.type ==="o" && checked && last.revealed?q.answer:q.type ==="o" && checked?[...item.value, ...item.order.filter(i => !item.value.includes(i))]: item.order;
          order.forEach((i, displayIndex) => {
            const hit = q.type ==="s"?item.value ===i: item.value.includes(i), pos = q.type ==="o"?item.value.indexOf(i): -1;
            const node = button("", () => {
              if(checked)return;
              if(q.type ==="s")item.value = i; else if(q.type ==="m")item.value = hit?item.value.filter(v => v !==i): [...item.value, i]; else if(!hit)item.value.push(i);
              refresh();
              update();
            }, "option"+(hit?" selected": ""));
            node.disabled = checked || (q.type ==="o" && hit);
            node.setAttribute("aria-pressed", String(hit));
            node.append(el("span", "option-k", q.type ==="o" && checked && last.revealed?String(displayIndex+1): q.type ==="o" && hit?String(pos+1): String.fromCharCode(65+displayIndex)), el("span", "option-text", q.options[i]));
            if(checked) {
              if(q.type ==="o") {
                if(last.revealed)reference(node, "第 "+(q.answer.indexOf(i)+1)+" 步"); else if(hit)tag(node, q.answer[pos] ===i, q.answer[pos] ===i?"✓ 顺序正确": "✗ 应为第 "+(q.answer.indexOf(i)+1)+" 步");
              }
              else {
                const correct = q.type ==="s"?q.answer ===i: q.answer.includes(i);
                if(last.revealed) { if(correct)reference(node, "参考答案"); }
                else if(correct)tag(node, true, hit?"✓ 正确": "正确选项"); else if(hit)tag(node, false, "✗ 选错");
              }
            }
            list.append(node);
          });
          if(q.type ==="o" && !checked)list.append(button("重新排序", () => {
            item.value = [];
            refresh();
            update();
          }, "secondary"));
        }
        refresh();
      } else if(q.type ==="p") {
        q.items.forEach((label, i) => {
          const row = el("div", "pair-row"), select = el("select"), blank = el("option", "", "请选择");
          blank.value = "";
          select.append(blank);
          item.order.forEach(i => {
            const v = q.options[i], o = el("option", "", v);
            o.value = v;
            select.append(o);
          });
          select.value = item.value[i];
          select.disabled = checked;
          select.setAttribute("aria-label", label);
          select.onchange = () => {
            item.value[i] = select.value;
            update();
          };
          row.append(el("span", "", label), select);
          if(checked) {
            if(last.revealed)reference(row, "参考："+q.answer[i]);
            else { const good = item.value[i] ===q.answer[i]; tag(row, good, (good?"✓ ": "✗ 正确：")+q.answer[i]); }
          }
          options.append(row);
        });
      } else {
        const field = el("div", "input-answer"), input = el("input", "text-input");
        input.type = q.type ==="n"?"number": "text";
        if(q.type ==="n")input.step = "any";
        input.placeholder = q.type ==="n"?"输入计算结果": "填写答案";
        input.setAttribute("aria-label", "填写答案");
        input.value = item.value ?? "";
        input.disabled = checked;
        input.oninput = () => {
          item.value = input.value;
          update();
        };
        input.addEventListener("keydown", e => {
          if(e.key ==="Enter" && valid() && !checked)check.click();
        });
        field.append(input);
        if(checked && last.revealed)reference(field, "参考："+answerText(q));
        else if(checked)tag(field, last.correct, last.correct?"✓ 正确":"✗ 正确答案："+answerText(q));
        options.append(field);
      }
      interaction.append(options);
      // 提交只记录一次；查看答案不能计为独立正确。
      function submit(revealed = false) {
        if(checked || (!revealed && !valid()))return;
        if(api.wasExposed?.(q))item.exposed = true;
        const a = QuizState.submit(item, !revealed && Science.mark(q, item.value), revealed);
        if(!a)return;
        api.record(q, a.value, a.correct, a.assistance, a.retry, a.revealed);
        persist();
        render();
      }
      if(!checked) {
        const hints = el("section", "hint-area"), head = el("div", "hint-head"), list = el("div", "hint-list"), texts = QuestionHints(q, ctx);
        head.append(el("strong", "", "提示"), el("span", "small muted", item.help+" / 3"));
        const next = button(item.help?"再看一条提示":"看提示", () => {
          item.help = Math.min(3, item.help+1);
          persist();
          refreshHints();
          list.lastElementChild?.scrollIntoView({block:"nearest"});
        }, "secondary hint-button");
        const reveal = button("查看答案", () => {
          if(confirm("查看答案不计作答成绩。之后可以重新练习。"))submit(true);
        }, "secondary hint-button");
        // 三段提示逐级展开，答案查看与正式练习成绩分离。
        function refreshHints() {
          list.replaceChildren();
          for(let i = 0; i<item.help; i++) {
            const h = el("div", "hint-step");
            h.append(el("span", "hint-number", String(i+1)), el("span", "", texts[i]));
            list.append(h);
          }
          next.textContent = item.help?"再看一条提示":"看提示";
          head.lastChild.textContent = item.help+" / 3";
          hints.hidden = item.help===0;
          next.hidden = item.help ===3;
          reveal.hidden = item.help<3;
        }
        hints.append(head, list);
        refreshHints();
        const taskHeading=interaction.querySelector(".quiz-answer-title");
        taskHeading.classList.add("task-and-hint");
        taskHeading.append(next,reveal);
        taskHeading.after(hints);
      } else {
        const feedback = el("div", "quiz-feedback "+(last.revealed?"reference":last.correct?"success": "wrong"));
        feedback.setAttribute("role", "status");
        feedback.append(el("strong", "", last.revealed?"已查看答案，本次不计分。参考答案为"+answerText(q): last.correct?"回答正确": "正确答案为"+answerText(q)), el("p", "", q.explanation));
        interaction.append(feedback);
        const first = item.first;
        interaction.append(el("p", "attempt-note", first.revealed?"首次已查看答案，本次按订正记录": "首次作答："+(first.correct?"正确":"错误")+(first.assistance?"（使用提示）":"（独立）")));
        if(ctx.pages)interaction.append(el("p","quiz-review-pages","回顾本节可看第 "+Number(q.chapter)+" 章课件第 "+ctx.pages+" 页。"));
        if(p)interaction.append(provenanceBox(p));
        if(q.reference) {
          const r=q.reference, box=el("details","class-stats quiz-provenance");
          const link=el("a","",r.set==="Zhou"?"查看作者书目页":r.set==="MIT6036"?"查看 GitHub 作业存档":"查看 MIT OCW 原作业");
          link.href=r.url;link.target="_blank";link.rel="noopener noreferrer";
          box.append(el("summary","","题目出处与改编说明"), el("p","",r.name+" · "+r.item+" · "+r.topic),
             el("p","","练习依据　"+r.task),el("p","",r.credit),el("p","","本题据相应知识点改编，情境、选项及解析由课程组编写。"),link);
          interaction.append(box);
        }
        // 按需加载班级统计；访客只显示未连接状态。
        const stats = el("details", "class-stats");
        stats.append(el("summary", "", "查看同学作答统计"));
        stats.addEventListener("toggle", async() => {
          if(!stats.open || stats.dataset.loaded)return;
          stats.dataset.loaded = "1";
          try {
            const r = await api.classStats?.(q);
            if(!r?.available) {
              stats.append(el("p", "small muted", r?.reason || "公开体验暂未连接班级数据"));
              return;
            }
            stats.append(el("p", "", "首次独立作答 "+r.total+" 人 · 正确率 "+Math.round(r.rate*100)+"%"));
            for(const o of r.options || []) {
              const row = el("div", "distribution"), m = el("meter");
              m.min = 0;
              m.max = 1;
              m.value = o.count/r.total;
              row.append(el("span", "", o.label), m, el("b", "", Math.round(o.count/r.total*100)+"%"));
              stats.append(row);
            }
          } catch {
            stats.append(el("p", "small muted", "班级数据暂不可用"));
          }
        });
        if(api.classStats)interaction.append(stats);
      }
      const footer = el("div", "quiz-footer"), prev = button("← 上一题", () => navigate(index-1), "secondary");
      prev.disabled = index ===0;
      footer.append(prev);
      const actions = el("div", "quiz-actions");
      if(checked)actions.append(button("重新答题", () => {
        QuizState.retry(item, q);
        persist();
        render();
      }, "secondary"));
      else {
        check = button("检查答案", () => submit(), "primary");
        actions.append(check);
        update();
      }
      const next = button(index ===questions.length-1?"查看本轮结果": "下一题 →", () => {
        if(index<questions.length-1)return navigate(index+1);
        const result = QuizState.result(session);
        if(!result.complete)return navigate(session.items.findIndex(x => !x.checked));
        api.finish(true, result.correct, result.total, result.assisted, result.first);
      }, checked?"primary": "secondary");
      next.disabled = index ===questions.length-1 && !checked;
      actions.append(next);
      footer.append(actions);
      wrap.append(card, footer);
      container.append(wrap);
    }
    render();
  }
  window.Quiz = {mount, questionPlot};
})();
