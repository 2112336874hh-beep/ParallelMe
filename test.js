const test=require('node:test'),assert=require('node:assert/strict')
const {world,reply,classify,intent}=require('./engine')
const {messages}=require('./server')
const s={context:'졸업',lang:'ko',event:'여행',choices:['한국 취업','중국 귀국','대학원 진학'],chats:[[{q:'secret_A',a:'A'}],[],[]]}
test('Korean and Chinese paths',()=>{
 for(const group of [s.choices,['留在韩国工作','回国陪伴家人','继续读研']])assert.deepEqual(group.map(classify),[0,1,2])
 assert.equal(classify('창업'),3)
})
test('five topics and two regressions',()=>{
 for(const group of [['돈은 잘 벌어?','후회한 적 있어?','친구 관계는?','조언해 줘','행복해?'],['收入怎么样？','后悔过吗？','朋友关系呢？','给我建议','幸福吗？']])assert.deepEqual(group.map(intent),[0,1,2,3,4])
})
test('memory boundaries',()=>{
 const input=i=>JSON.stringify(messages({w:world(s,i),q:'행복해?',lang:s.lang}))
 assert.match(input(0),/secret_A/)
 assert.doesNotMatch(input(1),/secret_A|한국 취업/)
 assert.doesNotMatch(input(2),/secret_A|중국 귀국/)
})
test('same event, distinct responses',()=>{
 const runs=s.choices.map((_,i)=>world(s,i).reaction)
 assert.ok(runs.every(x=>x.includes(s.event)))
 assert.equal(new Set(runs).size,3)
 assert.equal(world({...s,event:''},1).reaction,'')
})
test('abstain on unknown text',()=>{
 assert.equal(classify('xyz'),-1)
 assert.match(reply(world(s,0),'xyz','ko'),/아직/)
})
test('follow-up retrieves only this path’s earlier question and diary',()=>{
 const a=world(s,0),b=world(s,1)
 a.history.push({q:'후회한 적 있어?',a:'...'})
 assert.match(reply(a,'왜?','ko'),/후회한 적 있어.*고객/)
 assert.doesNotMatch(reply(b,'왜?','ko'),/고객|후회한 적 있어/)
 assert.match(reply(b,'3년 후','ko'),/주말 모임/)
 assert.match(reply(b,'여행','ko'),/달력/)
})
