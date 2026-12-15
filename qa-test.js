const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/birdkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent;
setTimeout(()=>{
 try{
  ok(txt('#introTitle')==='BirdKit','intro title');
  click($('#intro'));ok($('#intro').classList.contains('hide'),'intro tap-to-skip');
  ok($('.heroImg').getAttribute('src')==='birdkit-hero.webp','hero image');
  ok($('.flatlayImg').getAttribute('src')==='birdkit-flatlay.webp','flatlay image');
  ok(txt('#statSpecies')==='20','20 species');
  ok(txt('#statSightings')==='2','2 sample sightings');
  ok($$('#birdGrid .bird').length===20,'20 bird cards');
  ok($$('#habitatChips .chip').length===5,'5 habitat chips');
  ok($$('#guideList .guide').length===6,'6 guides');
  ok(!$('#coach').hidden,'coach visible');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('Tip 2')===0,'coach tip2');
  click($('#coachNext'));click($('#coachNext'));ok($('#coach').hidden,'coach ends');
  // identify: small blue hills singing -> Nilgiri Flycatcher (3+3+2+2=10) top; thrush medium so 3+2+2=7
  $('#idSize').value='small';$('#idColour').value='blue';$('#idHabitat').value='hills';$('#idBehaviour').value='singing';
  click($('#idBtn'));
  ok(txt('#idResults').includes('1. Nilgiri Flycatcher'),'ID top Nilgiri Flycatcher');
  ok(txt('#idResults').includes('match score 10'),'ID score 10');
  ok(txt('#idResults').includes('Malabar Whistling Thrush'),'ID includes thrush');
  // identify empty
  $('#idSize').value='';$('#idColour').value='';$('#idHabitat').value='';$('#idBehaviour').value='';
  click($('#idBtn'));ok(txt('#idHint').includes('at least one'),'ID empty hint');
  // search tuk -> coppersmith only? call contains tuk; also? check
  $('#search').value='tuk';$('#search').dispatchEvent(new w.Event('input',{bubbles:true}));
  ok($$('#birdGrid .bird').length===1,'search tuk 1 bird');
  ok(txt('#birdGrid').includes('Coppersmith'),'search tuk coppersmith');
  $('#search').value='';$('#search').dispatchEvent(new w.Event('input',{bubbles:true}));
  // habitat filter water: grey wagtail, common kingfisher, white-breasted =3
  click($$('#habitatChips .chip')[3]);
  ok($$('#birdGrid .bird').length===3,'water filter 3');
  click($$('#habitatChips .chip')[0]);
  ok($$('#birdGrid .bird').length===20,'all filter 20');
  // seen toggle
  const firstBtn=$('.seenBtn');click(firstBtn);
  ok(txt('#statSeen')==='1','seen count 1');
  ok($('.seenBtn').textContent.includes('life list'),'seen btn label');
  click($('.seenBtn'));ok(txt('#statSeen')==='0','seen toggle off');
  // log add: Indian Roller x3 (select index 9)
  $('#logBird').selectedIndex=9;$('#logPlace').value='BTM terrace';$('#logCount').value='3';$('#logNote').value='Blue flash';
  click($('#addLog'));
  ok(txt('#statSightings')==='3','sightings 3 after add');
  ok(txt('#logList').includes('Indian Roller'),'log shows roller');
  ok(txt('#logSummary').includes('6 individual'),'total individuals 2+1+3=6');
  ok(txt('#statSeen')==='1','log adds to life list');
  // log without place blocked
  $('#logPlace').value='';click($('#addLog'));
  ok(txt('#statSightings')==='3','empty place blocked');
  // remove samples
  click($('#removeSamples'));
  ok(txt('#statSightings')==='1','samples removed, 1 left');
  // dawn plan default 06:20 -> wake 5:05 AM, leave 5:35, arrive 6:05, chorus ends 8:20
  const dawn=txt('#dawnPlan');
  ok(dawn.includes('5:05 AM'),'wake 5:05');
  ok(dawn.includes('5:35 AM'),'leave 5:35');
  ok(dawn.includes('6:05 AM'),'arrive 6:05');
  ok(dawn.includes('8:20 AM'),'chorus ends 8:20');
  $('#sunrise').value='05:50';$('#sunrise').dispatchEvent(new w.Event('input',{bubbles:true}));
  ok(txt('#dawnPlan').includes('4:35 AM'),'sunrise 5:50 wake 4:35');
  // kit
  ok($$('#kitList input').length===8,'8 kit items');
  const k0=$('#kitList input');k0.checked=true;k0.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(txt('#kitSummary').includes('1 of 8'),'kit 1 of 8');
  // quiz: answer all correctly by finding known answers
  const answers=['Coppersmith Barbet','Asian Koel','Malabar Whistling Thrush','Greater Coucal','White-cheeked Barbet','Indian Peafowl','Jungle Babbler','Common Kingfisher'];
  ok($$('.quizOpt').length===4,'quiz 4 options');
  for(let i=0;i<8;i++){
    const btn=$$('.quizOpt').find(b=>b.dataset.o===answers[i]);
    ok(!!btn,'quiz answer present '+(i+1));
    click(btn);
    ok(txt('#quizMsg').startsWith('Correct'),'quiz correct '+(i+1));
    click($('#quizNext'));
  }
  ok(txt('#quizQ').includes('8 of 8'),'quiz perfect score');
  ok(txt('#statBest')==='8','best score 8');
  click($('#quizRestart'));
  ok(txt('#quizProgress').includes('Call 1 of 8'),'quiz restart');
  // wrong answer
  const wrong=$$('.quizOpt').find(b=>b.dataset.o!=='Coppersmith Barbet');click(wrong);
  ok(txt('#quizMsg').startsWith('Not quite'),'quiz wrong msg');
  // guide accordion
  click($('.guide button'));ok($('.guide').classList.contains('open'),'guide opens');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('birdkit-v1'));
  ok(saved.best===8,'persisted best');
  ok(saved.seen.includes('Indian Roller'),'persisted seen');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(';'));
 }catch(e){fail++;fails.push('exception '+e.stack)}
 console.log(pass+'/'+(pass+fail)+' passed');if(fails.length)console.log('FAIL:',fails.join(' | '));
 process.exit(fail?1:0);
},300);
