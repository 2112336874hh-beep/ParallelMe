const $=s=>document.querySelector(s)
const modal=$('dialog'), panel=$('section')
const escapeText=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let lang='ko',state,online=false
const t=(ko,zh)=>lang==='ko'?ko:zh
const initial=()=>({lang,context:t('제주에서 졸업을 앞둔 나, 어떤 길을 선택할까?','在济州即将毕业的我，该选哪条路？'),choices:t(['한국에서 취업하기','중국으로 돌아가기','대학원에 진학하기'],['留在韩国工作','回国陪伴家人','继续读研']),event:'',chats:[[],[],[]]})
const travel=()=>t('한 달 동안 무료로 여행할 기회가 생겼어.','获得一次免费旅行一个月的机会。')
function load(){
 try{state=JSON.parse(localStorage.getItem('parallel-1-'+lang))||initial()}catch{state=initial()}
 draw()
}
function save(){
 try{localStorage.setItem('parallel-1-'+lang,JSON.stringify(state))}catch{alert(t('저장 공간을 확인해 주세요.','本次记录未能保存，请检查存储空间。'))}
}
function openBox(content){
 panel.innerHTML=content
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('#close').onclick=()=>modal.close()
$('#lang').onclick=()=>{lang=t('zh','ko');load()}
$('#edit').onclick=()=>{
 openBox('<small>NEW STORY</small><h2>'+t('나의 갈림길','我的人生岔路')+'</h2><label>'+t('지금의 상황','现在的处境')+'<textarea maxlength="200">'+escapeText(state.context)+'</textarea></label>'+
 state.choices.map((s,i)=>'<label>PATH '+ 'ABC'[i]+'<input maxlength="48" value="'+escapeText(s)+'"></label>').join('')+
 '<p>'+t('새로 시작하면 이 언어의 대화와 사건이 초기화돼요. 취업·귀국·진학·창업 중 서로 다른 길을 추천해요.','重新开始会清空此语言下的对话和事件。推荐从就业、回国、升学、创业中选择不同方向。')+'</p><button class="solid" id="apply">'+t('새로 시작','重新开始')+'</button> <button id="sample">'+t('예시 불러오기','填入示例')+'</button>')
 const fields=[...panel.querySelectorAll('textarea,input')]
 $('#sample').onclick=()=>{const s=initial();fields.forEach((f,i)=>f.value=[s.context,...s.choices][i])}
 $('#apply').onclick=()=>{
  const [context,...choices]=fields.map(f=>f.value.trim())
  if(!context||choices.includes('')||new Set(choices).size!==3)return alert(t('상황과 서로 다른 세 가지 선택을 적어 주세요.','请填写背景和三个不同选择。'))
  state={...initial(),context,choices};save();modal.close();draw()
 }
}
function changeEvent(s,event){return {...s,event,chats:[[],[],[]]}}
function sendEvent(){
 openBox('<small>ONE EVENT · THREE LIVES</small><h2>'+t('세 세계에 같은 사건 보내기','给三个世界发送同一个事件')+'</h2><p>'+t('5년 후, 같은 제안을 받은 나는 어떤 선택을 할까요?','五年后，面对同一份邀请，我会如何选择？')+'</p><p class="note">'+travel()+'</p><p>'+t('실험 전후의 대화는 섞이지 않도록 초기화됩니다.','切换实验会重置本轮对话，以免混淆。')+'</p><button class="solid" id="apply">'+(state.event?t('사건 없이 다시 보기','恢复原时间线'):t('동시에 보내기','同时发送'))+'</button>')
 $('#apply').onclick=()=>{state=changeEvent(state,state.event?'':travel());save();modal.close();draw()}
}
function draw(){
 document.documentElement.lang=lang
 $('#lang').textContent=t('中文','한국어')
 $('#edit').textContent=t('＋ 선택 바꾸기','＋ 修改选择')
 $('main').innerHTML='<div class="hero"><small>✦　PARALLEL LIVES　✦</small><h1>'+t('다른 선택을 한 나에게','写给做了另一种选择的我')+'</h1><p>'+escapeText(state.context)+'</p></div><div class="grid">'+
 state.choices.map((s,i)=>{
 const w=world(state,i)
 return '<article><div class="art">'+landscape(i)+'<small>WORLD　0'+(i+1)+'</small></div><div class="body"><h2>'+escapeText(s)+'</h2><p>'+escapeText(w.reaction||w.years[2])+'</p><button class="link">'+t('5년 후의 나와 대화','与五年后的我对话')+'<span>↗</span></button></div></article>'
 }).join('')+'</div><div class="band bar"><div><b>'+t('같은 사건, 세 가지 대답','同一件事，三种回答')+'</b><p>'+t('한 달간 무료 여행을 제안받는다면?','如果有人邀请你免费旅行一个月呢？')+'</p></div><div class="row"><button id="event" class="solid">'+(state.event?t('사건 되돌리기','撤回事件'):t('세 세계에 보내기 →','发往三个世界 →'))+'</button><button id="compare">'+t('답변 비교','对比回答')+'</button></div></div>'
 document.querySelectorAll('.link').forEach((b,i)=>b.onclick=()=>talk(i))
 $('#event').onclick=sendEvent
 $('#compare').onclick=()=>compare(1)
 $('footer').textContent=t('로컬 AI 분류 · 가상의 이야기입니다. 언어별 기록은 이 브라우저에 저장됩니다.','本地 AI 分类 · 故事纯属虚构。中韩文记录分别保存在本浏览器中。')
}
const topics=()=>t(['수입은 어때?','후회한 적 있어?','친구 관계는?','조언해 줘','행복해?'],['收入怎么样？','后悔过吗？','朋友关系呢？','给我建议','幸福吗？'])
function buttons(){return '<div class="row">'+topics().map(q=>'<button>'+q+'</button>').join('')+'</div>'}
function compare(k){
 openBox('<small>THREE VOICES</small><h2>'+topics()[k]+'</h2>'+buttons()+state.choices.map((c,i)=>'<p class="note"><b>'+escapeText(c)+'</b><br>'+world(state,i).answers[k]+'</p>').join(''))
 panel.querySelectorAll('.row button').forEach((b,j)=>{b.onclick=()=>compare(j);if(k===j)b.className='solid'})
}
function talk(i){
 const w=world(state,i),owner=state
 openBox('<small>WORLD　0'+(i+1)+'</small><h2>'+escapeText(w.choice)+'</h2><div class="timeline">'+w.years.map((s,j)=>'<p><b>'+[1,3,5][j]+t('년 후','年后')+'</b>　'+s+'</p>').join('')+'</div>'+(w.reaction?'<p class="note">'+escapeText(w.reaction)+'</p>':'')+buttons()+'<div class="log" aria-live="polite"></div><form><input required maxlength="180" aria-label="Question" placeholder="'+t('미래의 나에게 물어보기','向未来的我提问')+'"><button class="solid">'+t('보내기','发送')+'</button></form><p id="mode"></p>')
 const log=$('.log'),input=$('form input'),mode=$('#mode')
 function show(){
 log.innerHTML=owner.chats[i].map(({q,a,model})=>'<p class="me">'+escapeText(q)+'</p><p>'+escapeText(a)+'<br><small>'+escapeText(model)+'</small></p>').join('')
 log.scrollTop=log.scrollHeight
 mode.textContent=online?'Ollama · localhost':t('로컬 분류기 · 답을 듣고 “왜?”라고 물어보세요.','本地分类器 · 收到回答后，试着追问“为什么？”')
 }
 show()
 panel.querySelectorAll('.row button').forEach((b,j)=>b.onclick=()=>{input.value=topics()[j];input.form.requestSubmit()})
 $('form').onsubmit=async e=>{
 e.preventDefault()
 const q=input.value.trim()
 if(!q||input.disabled)return
 const current=world(owner,i)
 input.value='';input.disabled=true
 let a=reply(current,q,owner.lang),model='LOCAL'
 if(online){
  mode.textContent='…'
  try{
   const res=await fetch('/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({w:current,q,lang:owner.lang}),signal:AbortSignal.timeout(30000)})
   const data=await res.json()
   if(res.ok&&data.answer){a=data.answer;model='OLLAMA'}
  }catch{}
 }
 if(owner!==state)return
 state.chats[i].push({q,a,model});save();show();input.disabled=false;input.focus()
 }
}
load()
if(location.protocol==='http:'&&location.hostname==='127.0.0.1')fetch('/status').then(r=>r.json()).then(s=>online=s.ready===true).catch(()=>{})
