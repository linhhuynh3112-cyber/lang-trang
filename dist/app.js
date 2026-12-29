import {openGames,gameById,todayPicks,troupe,subjectNames} from './fest-list.js';
import {readStars,totalStars,visited,giftsDue,claimGifts,finishNight} from './fest-ledger.js';
import {dinoSpot} from './dino-mesh.js';
import {festRoute} from './march-mesh.js';
import {liveDialogs,liveTaps,settle,buzz,canBuzz,buzzes,setBuzz} from './touch.js';
import {ask as askChild,liveSelects} from './ask.js';
import {moment} from './moment.js';
import {liftSplash} from './splash.js';
import {flyReward,askForSound,soundOpen,welcomeSound} from './delight.js';
import {inWorkshop} from './wood.js';
import {logo,item,motes,soundButton,toggleChimes} from './festival-art.js';
import {explorationBook} from './exploration.js';
import {bookReference} from './grade4-pages.js';
import {learningCoverage,learningSources,coverageGaps} from './learning-coverage.js';
import {supper,reply as supperReply} from './supper.js';
import {currentLetter} from './mail.js';
import {appointment} from './meal-view.js';
import {mountBoard} from './sign-scene.js';
import {guiding} from './sign-route.js';
import {mountMail} from './mail-scene.js';
import {mountMeal} from './meal-scene.js';
import {loadingHere,mountLoad} from './cart-load.js';
import {focusMam,leaveMam,releaseCamera} from './mam-focus.js';
import {releases} from './releases.js';
import {offlinePanel,connectOffline} from './pwa.js';
import {withPictures} from './pictures.js';
import {noticePanel,phoneNotices} from './notify.js';
import {dock,sign,villageMenu,fitPanels,navigateDock,submitField} from './navigation.js';
import {canReplay,report,replayCard} from './production.js';
import {inspect,archive,exclusive,commit,replaceSave,message as storageMessage,stale} from './save-history.js';
import {openSaves,download} from './save-panel.js';
import {keepStorage} from './game-progress.js';
import {keptTurn,keepTurn,dropTurn} from './exam-draft.js';
import {preferences} from './preferences.js';
import {periods,periodIndex,periodBuildingName,celebratePeriod} from './human-history.js';
import {trip,cartMove,cartMemory,dishes,loads,tilt} from './cart-journey.js';
import {cartPanel,english,names as cartActivities} from './cart-view.js';
import {friendship} from './resident-memory.js';
import {identity,confidence,neighbourStory,encounter,helpResident,actionKey} from './villagers.js';
import {eraGreeting,eraActivity} from './period-life.js';
import {paintActivity,activityNames} from './resident-life.js';
import {paintResident,residentSheet,residentHeight,periodSheet} from './art.js';
import {chapters,projectGoals,appliedSkill,decorate,sendCargo,pickSpecialty,chooseStall,jointDelivery} from './town-projects.js';
import {projectBoard,walletGap} from './project-board.js';
import {openShift,shiftPlanner} from './shift-planner.js';
import {canSpaceVillage,spaceVillage,starter,checkEra,upgradeRequirement} from './world.js';
import {buildProgress,cropStage,harvestSize,tend,barter} from './village-work.js';
import {calendar,finishFair,shareBread} from './seasonal-fairs.js';
import {seasonPanel} from './season-view.js';
import {fairPanel,fairDecision,fieldJob} from './flower-fair.js';
import {dayKey,recordDay,weekHistory} from './village-history.js';
import {duoRound,finishDuo} from './lantern-duo.js';
import {developmentPanel,paintStages} from './development.js';

import {trail,unlock} from './lantern-trail.js';
import {bonusRates,rewardQuote} from './reward-bonus.js';
import {startSquareShow,joinEvent} from './life-events.js';
import {structureArt,modelSrc,villageStyle} from './camp-art.js';
import {roadPanel,dinoPanel,guildPanel,roadCall,roadLead,nextExam,inline} from './road.js';
import {beginStory,noteStory,storyOf,taskNow,shortOf,sceneNow,tellScene,book as storyBook,canUse,doorFor,doorNames,doors,doorsBetween,isOpen,fairSize} from './story-rules.js';
import {playScene,taskCard,taskFace,storyPage,drumFace,litRings,giftText} from './story-view.js';
import {rings} from './story-book.js';
import {nextStop,solveRiddle,passExam,comeHome,careFor,nameDino,dinoStage,dinoName,caresToday,chooseGuild,roadOf,exams,guilds,examNeeds,rank,starsPending,noteStars} from './road-rules.js';
import {dinoArt} from './dino-art.js';
import {vehicles} from './vehicles.js';
import {vehicleArt,vehicleSpots} from './vehicle-mesh.js';
import {guestsOf} from './fest-guests.js';
import {cardArt,cardById} from './que-cards.js';
import {print,drum} from './folk-art.js';
import {stallPanel,stallAct,openStall} from './stall.js';
import {worksDone} from './stall-rules.js';
import {jobs,bench,helpSteps,finishHelp,helpsToday,helpLimit,spotOf} from './helping.js';
import {buildingSrc} from './era-buildings.js';
import {characterAsset} from './art.js';
import {contribution,goods,forecast,schoolOrder,practicalOrder,availableTurns} from './village-economy.js';
import {startPlan,previewPlan,applyPlan,ornaments} from './plot-plan.js';
import {enterRoom,roomPlot,crafts,useMaterial,displayProject} from './interiors.js';
import {turnOffset,rgb} from './world-geometry.js';
import {openRoom3D} from './world-room.js';
import {roomPanel} from './interior-view.js';
import {workVisit} from './residents.js';
import {field,plan as fieldPlan,flowers,applyField,chef,guestRequest} from './field.js';
import {kitchen,garden,fieldReport,waterBudget} from './field-view.js';
import {syncFullscreen,toggleFullscreen} from './fullscreen.js';
import {villageSound,channels} from './village-sound.js';
import {themeName} from './village-score.js';
import {teams,rounds,visitingVillage,beginCup,recordCup,standings} from './neighbours.js';
import {guides,guideName,takePath,readyToReturn,finishVisit,itemAt,closet,buy,changeRack,wear} from './adventure.js';
import {garment} from './wardrobe-art.js';
import {skies} from './climate.js';
import {challenge,pieces,joinPieces,words,clean} from './challenges.js';
import {SUBJECTS,SKILLS,fractionCalculation,fractionRetry} from './questions.js';
import {
 PLANETS,TERRAINS,RACES,ERAS,TIERS,BUILDINGS,CURRENCIES,activeVillage,buildCount,studyCount,dailyQuest,questList,
 getBuildName as baseBuildingName,getCost,capacity,upgrades,upgrade,canAfford,key,terrainWater,terrainAt,
 settlementCount,planetAvailability,foundingPrice,found,expand,expansionPrice,newGame,claim
} from './world.js';
import {guidedStep} from './guided-step.js';
import {epoch,community,currentStage,timeline} from './inventions.js';
import {modelPanel,openModel} from './model-view.js';
import {describeDay} from './resident-routines.js';
import {spacePanel,newFlight} from './space-panel.js';
import {fly} from './space-trade.js';
import {breadPanel} from './bread-panel.js';
import {moveBread} from './bread-routes.js';
import {invitation,makeKite} from './kite.js';
import {kitePanel,paintKitePanel,updateCord} from './kite-view.js';
import {seedPanel,openSeed} from './seed-story.js';
import {grove,grovePanel,groveInvite} from './grove.js';
import {observe} from './wildlife.js';
import {notebook,paintNotebook,watchCard} from './wildlife-view.js';
import {greeting,household,changeVillage,villageBook} from './commons.js';
import {reviewList,reviewFeedback} from './review-view.js';
import {reportView,lastResults,preparePrint} from './parent-report.js';
import {lessonHelp,encodeSave,STORAGE_KEY,startPractice,questionFrom,answerReward,submitLesson} from './store.js';
import {storyAt,villageStory,workshopPrompt} from './stories.js';
import {mathModel} from './models.js';
import {attachPad} from './scratchpad.js';
import {Scene} from './scene.js';
import {icon} from './icons.js';
import {cheerleader,lineText,teuOn,setTeu} from './cheer.js';
import {burst as throwPaper,pop} from './juice.js';
import {actor} from './cast-art.js';
import {heroLevel,heroCalls,caseOpen,learnCraft,nameHero,settleCase,caseNow,quicken,heroName,crafts as heroCrafts,pointsLeft} from './hero.js';
import {heroPanel,casePanel,medal} from './hero-view.js';
import {rivals,turnWeek,weekDue,ourRank,ourPoints,notePlay,chase,news as riverNews,villageLevel,racePays,finishRace} from './region.js';
import {quePanel,bandPanel,steps as bandSteps} from './que-view.js';
import {queOf,sayingNow,answerSaying,visitFeast} from './que.js';
import {feastNow} from './lich-am.js';
import {regionPanel,rivalIntro,duelLine} from './region-view.js';

const app=document.querySelector('#app'),announce=document.querySelector('#announce');
const subjects=Object.keys(SUBJECTS);
const lanternColours=[['Hổ phách','#f8ad46'],['Hồng đào','#ff8b96'],['Xanh ngọc','#71d9c1']];
function colourChoices(){
 return `<fieldset class="lantern-colours"><legend>Màu đèn trong làng</legend>${lanternColours.map(([name,hex],i)=>`<button type="button" data-act="lantern-colour" data-value="${i}" aria-pressed="${scene.lanternColour===hex}" aria-label="${name}" title="${name}" style="--swatch:${hex}"></button>`).join('')}</fieldset>`;
}
const signs={plain:'Đồng bằng',valley:'Thung lũng',plateau:'Cao nguyên',coast:'Ven biển'};
const number=n=>new Intl.NumberFormat('vi-VN').format(n);
const escape=v=>String(v).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s]);
const selected=v=>v?' aria-pressed="true"':' aria-pressed="false"';
const button=(action,text,cls='button',value='')=>`<button type="button" class="${cls}" data-act="${action}" data-value="${escape(value)}">${text}</button>`;
const round=(action,glyph,label,value='')=>`<button type="button" class="round-button" data-act="${action}" data-value="${escape(value)}" aria-label="${label}" title="${label}">${icon(glyph)}</button>`;
const tag=(text,css='')=>`<span class="tag ${css}">${text}</span>`;

let {state,raw:stored,warning}=inspect();
let archiveWarning=false;
function persist(draft,expected){
 const result=commit(draft,expected);
 stored=result.raw;warning=null;
 mirror(draft);
 if(!result.rotated)toast('Đã lưu làng nhưng không giữ được lượt trước.','error');
}
function mirror(draft,opening=false){
 archive(draft,'auto','',opening).then(()=>{archiveWarning=false;}).catch(()=>{
  if(!archiveWarning)toast('Chưa sao lưu được lịch sử. Em hãy tải tệp từ Sổ lưu làng.','error');
  archiveWarning=true;
 });
}
async function replaceWorld(draft){
 if(busy)return;
 const expected=stored;
 busy=true;
 try{
  await exclusive(()=>replaceSave(draft,expected));
  location.reload();
 }catch(e){showError(storageMessage(e));busy=false;}
}
let roomVisit,panelOpener,backToVillage=false;
let disposeViewer,loadingYard;
let scene,mode='',dialog,layer=null,filter='all',plan=null,picked=null;
let learn={subject:'',skill:'',level:0,chosen:'',result:null};
let flight;
let worldForm={planet:'',terrain:'valley'};
let setup={phase:0,planet:'earth',terrain:'valley',race:'woodland',gender:'female'};
let toastTimer;
let neighbourIndex=0,neighbourScene;
// The title screen plays the village tune too, once sound is on.
const porch={v:{planet:'earth',terrain:'valley',seed:82,buildings:{}},period:3,era:0,paused:true};
const audio=villageSound(()=>{
 if(mode!=='game')return mode==='setup'?porch:null;
 if(layer==='neighbour')return neighbourScene;
 return !layer||layer==='settings'?scene:null;
},refreshAudio);
const teu=cheerleader(audio);
const sound=(kind,pan)=>{buzz(kind);audio.feedback(kind,pan);};
liveDialogs();liveTaps(audio);liveSelects();
// The fair and the lantern march have their own tune. Everything else that opens over
// the village keeps the village tune, only softer. A story scene chooses for itself.
let lastTheme='';
new MutationObserver(()=>{
 if(document.querySelector('dialog.tale'))return void(lastTheme='tale');
 const now=document.querySelector('dialog.ft,.show-bar')?'hoi':document.querySelector('dialog[open]')?'soft':'';
 if(now===lastTheme)return;lastTheme=now;audio.theme(now==='hoi'?'hoi':null,now==='soft');
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
let busy=false,visiting=0,previewItem=null;

let trailTokens=[],trailMessage='';
function motion(){
 const reduced=preferences.getItem('lang-motion')==='reduce'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.documentElement.classList.toggle('low-motion',reduced);if(scene)scene.reduce=reduced;if(neighbourScene)neighbourScene.reduce=reduced;
}
fitPanels();
function objective(){
 return fieldJob(state)?.place||'archive';
}
function travel(where){
 if(where==='archive'||where==='flowerFair'){show(where);return;}
 const spot=where==='cake'?scene.guides.find(g=>g.guide===0):starter(activeVillage(state),'garden');
 if(spot&&layer!=='room'){scene.cx=spot.x;scene.cy=spot.y;scene.zoom=Math.max(scene.zoom,1.5);}
 transact(s=>applyField(s,'where',where),()=>show(where));
}
function valveDraft(){
 try{
  const raw=JSON.parse(sessionStorage.getItem('water-draft'));
  if(raw?.seed===state.seed&&Array.isArray(raw.values)&&raw.values.length===2&&raw.values.every(x=>typeof x==='string'&&/^\d{0,2}$/.test(x)))return raw.values;
 }catch{}
}
function updateWaterBudget(){
 const output=dialog?.querySelector('#water-budget');
 if(!output)return;
 const inputs=[0,1].map(i=>dialog.querySelector('#valve-'+i));
 output.textContent=waterBudget(fieldPlan(state).total,inputs.map(el=>el.valueAsNumber));
 try{sessionStorage.setItem('water-draft',JSON.stringify({seed:state.seed,values:inputs.map(el=>el.value)}));}catch{}
 for(const el of inputs)el.closest('.valve').querySelector('meter').value=el.valueAsNumber||0;
}
app.addEventListener('input',e=>{if(e.target.matches('.valve input'))updateWaterBudget();});
function fieldAction(value){
 const [op,raw]=value.split(':');
 if(op==='back'){close();return;}if(op==='where'){travel(raw);return;}
 if(op==='adjust'||op==='preset'){
  const p=fieldPlan(state),inputs=[0,1].map(i=>dialog.querySelector('#valve-'+i));
  if(op==='preset'){inputs[0].value=raw;inputs[1].value=p.total-Number(raw);}
  else{const input=inputs[Number(raw[0])];input.value=Math.min(p.total,Math.max(0,Number(input.value)+(raw[1]==='+'?1:-1)));}
  updateWaterBudget();return;
 }
 if(op==='voice'){
  if(!audio.canSpeak){toast('Lời nói đang tắt. Em có thể xem lời khách bên cạnh.');return;}
  audio.playClip('./assets/guest-'+guestRequest(state).clip+'.mp3',Number(raw),()=>toast('Em có thể mở lời khách nói bên cạnh.'));return;
 }
 const read=id=>{const value=dialog.querySelector('#'+id)?.value??'';return /^\d{1,2}$/.test(value)?Number(value):null;};
 let action=op,arg=/^\d+$/.test(raw)?Number(raw):raw;
 if(op==='water-check'){action='water';arg=[read('valve-0'),read('valve-1')];if(arg.includes(null)){toast('Điền số lít vào cả hai van.');return;}}
 if(op==='return-guest')arg=raw.split('-').map(Number);
 if(op==='bakery-check'){
  const a=read('parcel-0'),b=read('parcel-1');
  if(a===null||b===null){toast('Điền số gói cho cả hai loại nhé.');return;}
  action='bakery-pack';arg=[Number(raw),a,b];
 }
 if(op==='cake-check'){action='cake-answer';arg=dialog.querySelectorAll('.cake-basket input:checked').length;}
 const previous=field(state);
 transact(s=>applyField(s,action,arg),result=>{
  if(!dialog?.open||!['cake','garden'].includes(layer))return;
  const next=field(state);
  if(op==='bakery-check'){
   if(next.deliveries!==previous.deliveries){renderDialog();dialog.querySelector('.bakery-order').open=true;sound('good');}
   dialog.querySelector('.parcel-result').textContent=result.message;return;
  }
  if(previous.garden!==next.garden||previous.cake!==next.cake){show(layer);sound('good');}
  else {renderDialog();if(op==='return-guest'){const card=dialog.querySelector('.town-record');if(card)card.open=true;}}
  if(result?.message)toast(result.message);
 });
}
function toast(text,type=''){
 const notice=dialog?.open?dialog.querySelector('.panel-toast'):null;
 if(notice){
  notice.className='panel-toast '+type;notice.textContent=text;return;
 }
 announce.textContent=text;
 const el=document.querySelector('.toast');
 if(!el)return;
 el.className='toast visible '+type;el.textContent=text;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3800);
}
async function transact(change,onDone=()=>{}){
 if(busy)return;
 busy=true;
  const expected=stored;
  const perform=()=>{
   const {state:current,raw}=inspect();
   if(raw!==expected)throw Error(stale);
   if(!current||!state||current.seed!==state.seed)throw new Error('Bản lưu đã thay đổi. Em hãy mở lại trò chơi.');
   const draft=structuredClone(current),result=change(draft);
   if(typeof result==='string'&&result)throw new Error(result);
   if(result?.error)throw new Error(result.error);
   if(result?.readOnly)return {result};
   let news=null;
   if(result?.correct!==false||result?.cupChanged||result?.attemptSaved){
    news=noteStory(draft);
    if(checkEra(draft)){const more=noteStory(draft);news.tasks.push(...more.tasks);news.chapters.push(...more.chapters);}
    news.doors=doorsBetween(current,draft);
    const grown=heroLevel(draft);if(grown>heroLevel(current))news.level=grown;
    recordDay(current,draft);notePlay(current,draft);
    draft.rev=current.rev+1;
    persist(draft,expected);
   }
   const newEra=epoch(draft)!==epoch(state);
   state=draft;syncGame(false);
   return {result,newEra,news};
  };
  try{
   const {result,newEra,news}=await exclusive(perform);
   if(result?.receipt){
    scene.receipt=result.receipt;
    scene.startProduction(result.receipt.sites);
   }
   onDone(result);
   if(news)hearNews(news);
   if(newEra&&!news?.chapters.length){toast(`Làng đã bước vào thời kỳ ${epoch(state)}!`,'success');bigDay({kicker:'Cả làng sang trang mới',title:epoch(state),line:'Nhà cửa, đồ dùng và việc làm trong làng đều đổi khác. Em ra xem nhé.',cta:'Ra xem làng',art:`<img alt="" src="${modelSrc('school',villageStyle(state))}">`});}
  }catch(e){showError(storageMessage(e)||'Trò chơi chưa lưu được thay đổi. Em hãy thử lại.');}
  finally{busy=false;}
}
function balance(wallet,compact=false){
 return `<div class="balance ${compact?'compact':''}" aria-label="Kho tài nguyên dùng chung">${subjects.map(k=>`<span class="${k}" title="${CURRENCIES[k]}" aria-label="${CURRENCIES[k]} ${number(wallet[k])}">${icon(SUBJECTS[k].icon)}<span class="balance-label">${CURRENCIES[k]}</span><strong>${number(wallet[k])}</strong></span>`).join('')}</div>`;
}
// The purse in the village answers once the child can see it again.
let shownWallet;
function celebrateGain(){
 if(dialog?.open||document.querySelector('dialog.ft'))return;
 if(shownWallet)for(const k of subjects)if(state.wallet[k]>shownWallet[k])document.querySelector('#wallet .'+k)?.classList.add('up');
 shownWallet={...state.wallet};
}
function price(cost){
 return `<div class="price">${Object.entries(cost).filter(([,n])=>n>0).map(([k,n])=>`<span class="${k}" title="${CURRENCIES[k]}" aria-label="${n} ${CURRENCIES[k]}">${icon(SUBJECTS[k].icon)}${number(n)}</span>`).join('')}</div>`;
}
function sphere(p){return `<span class="sphere ${p}" aria-hidden="true"></span>`;}
function terrainSketch(t){return `<span class="terrain-sketch ${t}" aria-hidden="true"><i></i><b></b><em></em></span>`;}
function portrait(r,g){
 const col=Object.keys(RACES).indexOf(r);
 return `<span class="portrait painted-portrait" style="background-image:url('${characterAsset('mayors',state?.era??0)}');background-position:${col*20}% ${g==='male'?'100%':'0%'}" aria-hidden="true"></span>`;
}
function terrainChoices(t,act='terrain'){
 return `<div class="terrain-grid">${Object.keys(TERRAINS).map(k=>`<button type="button" class="choice terrain-choice${t===k?' active':''}" data-act="${act}" data-value="${k}"${selected(t===k)}>${terrainSketch(k)}<span>${signs[k]}</span></button>`).join('')}</div>`;
}
function startScreen(action,value){
 mode='setup';
 const p=setup.phase,r=RACES[setup.race],art=PLANETS[setup.planet];
 const steps=p? `<ol class="steps"><li class="${p===1?'current':'done'}">Thế giới</li><li class="${p===2?'current':''}">Thị trưởng</li></ol>`:'';
 const content=p===0?
  `${motes()}<div class="sky-tools">${soundButton(audio)}${round('fullscreen','fullscreen','Toàn màn hình')}</div>
   ${logo()}
   <div class="sky-play">
    ${state?button('resume-village',item(0)+'Về làng của em','fair-play'):button('step',item(0)+'Bắt đầu xây làng','fair-play','1')}
    ${state||totalStars(readStars())?button('fest',item(5)+'Đại hội trò chơi','fair-play blue fest-home'):button('fest',icon('lantern')+'Chơi thử vài trò','sky-sound')}
    ${soundOpen(audio)?button('sound-on',icon('sound')+'Bật nhạc và tiếng làng','sky-sound'):''}
    ${warning?'<p class="save-warning">'+escape(warning)+'</p>':''}
   </div>
   <div class="sky-foot">${button('saves',icon('book')+' Sổ lưu làng · Khôi phục','sky-save')}${offlinePanel()}</div>`:
  p===1?
   `${steps}<h2>Tạo thế giới</h2><p>Con đường thành Trạng bắt đầu ở Trái Đất. Khi làng tới Kỷ nguyên liên hành tinh, em lập thêm làng ở hai nơi kia.</p><div class="planet-choices">${Object.entries(PLANETS).map(([k,x])=>k==='earth'?`<button type="button" class="choice planet-choice${setup.planet===k?' active':''}" data-act="planet" data-value="${k}"${selected(setup.planet===k)}>${sphere(k)}<span>${x.name}</span></button>`:`<div class="choice planet-choice later">${sphere(k)}<span>${x.name}</span><small>${icon('lock')} Phần thưởng về sau</small></div>`).join('')}</div>
   <h3>Địa hình</h3>${terrainChoices(setup.terrain)}<p class="details">${TERRAINS[setup.terrain].story}</p>
   <div class="actions">${button('step','Quay lại','button secondary','0')}${button('step','Chọn thị trưởng','button primary','2')}</div>`:
   `${steps}<h2>Chọn thị trưởng</h2><p>Chủng tộc của thị trưởng quyết định phong cách xây làng.</p>
   <div class="mayor-card">${portrait(setup.race,setup.gender)}<div><h3>${r.name}</h3><p>${r.style}</p><p class="feature">${r.feature}</p></div></div>
   <div class="race-grid">${Object.entries(RACES).map(([k,x])=>`<button type="button" class="choice race-choice${setup.race===k?' active':''}" data-act="race" data-value="${k}"${selected(setup.race===k)}>${portrait(k,setup.gender)}<span>${x.name}</span></button>`).join('')}</div>
   <div class="gender"><span>Thị trưởng</span><div><button type="button" class="choice${setup.gender==='female'?' active':''}" data-act="gender" data-value="female"${selected(setup.gender==='female')}>Nữ</button><button type="button" class="choice${setup.gender==='male'?' active':''}" data-act="gender" data-value="male"${selected(setup.gender==='male')}>Nam</button></div></div>
   <div class="actions">${button('step','Quay lại','button secondary','1')}${button('start','Tạo làng','button primary')}</div>`;
 app.innerHTML=`<main class="setup-page ${p?'choosing':'sky'}"><section class="cover ${setup.planet}" aria-label="${art.name} · ${signs[setup.terrain]}"><div class="cover-note">${p?`${sphere(setup.planet)}<div><strong>${art.name}</strong><span>${art.story}</span></div>`:`<div class="village-stamp">${icon('leaf')} Làng Bên Suối</div>`}</div></section><section class="setup-content" aria-label="Thiết lập trò chơi">${content}</section></main><div class="toast" role="status"></div>`;
 motion();syncFullscreen();offline.refresh();settle(app.querySelector(p?'.setup-content':'.sky-play'));
 if(action){
  const next=action==='step'?app.querySelector('.setup-content h2,.setup-content h1'):[...app.querySelectorAll('button[data-act]')].find(b=>b.dataset.act===action&&b.dataset.value===value);
  if(next?.matches('h1,h2'))next.tabIndex=-1;
  next?.focus({preventScroll:action!=='step'});
 }

}
function enterGame(){
 mode='game';
 app.innerHTML=`<main class="game">
  <canvas id="scene" tabindex="0" aria-label="Bản đồ xây làng. Chụm hoặc tách hai ngón để thu nhỏ hoặc phóng to. Em dùng các phím mũi tên để di chuyển và nhấn Enter để chọn ô giữa. Khi theo dấu, nhấn Enter để quan sát. Nhấn Escape để dừng quan sát hoặc hủy quy hoạch."></canvas>
  ${dock(button)}
  ${button('fest',item(5)+'<span>Đại hội</span>','fest-invite')}${button('region','<svg viewBox="0 0 40 40" aria-hidden="true" stroke="#2b211c" stroke-width="3" stroke-linejoin="round"><path d="M9 3v35" stroke-width="4"/><path d="M10 5h27l-7 9 7 9H10z" fill="#f2b632"/></svg><span>Tám làng</span>','region-flag')}
  <header class="hud"><div class="village-head"></div><div class="hud-right"><div id="wallet"></div>${round('settings','settings','Cài đặt')}</div><section id="goal" aria-label="Việc cần làm"></section></header>
  <aside id="life-notice" aria-live="polite"></aside>
  <div class="map-actions" role="group" aria-label="Điều khiển bản đồ">
   <button type="button" class="map-compass" title="Góc nhìn bản đồ" aria-expanded="false" aria-controls="camera-options"><span class="sr-only">Góc nhìn bản đồ</span>${sign('compass')}<span class="map-scale" id="map-percent"></span></button>
   <div id="camera-options">
   ${round('zoom-in','plus','Phóng to')}${round('zoom-out','minus','Thu nhỏ')}${round('overview','expand','Đổi góc nhìn làng')}${round('centre','center','Về xóm đầu tiên')}${round('fullscreen','fullscreen','Toàn màn hình')}
   </div>
  </div>
  <section class="mam-actions" aria-label="Giúp Mầm">
   <p id="mam-tip" role="status" hidden>Giỏ của Mầm bị thủng. Chọn “Giúp Mầm” để nhặt cà rốt và xếp giỏ lên xe.</p>
   <div>
    ${button('mam-back','Trở lại','mam-back')}
    ${button('mam-start',icon('leaf')+' Giúp Mầm','mam-start')}
    <button type="button" data-act="mam-help" aria-expanded="false" aria-controls="mam-tip">Gợi ý</button>
   </div>
  </section>
  <div class="map-panels"><div id="build-callout"></div></div><div id="reveal" aria-live="polite"></div>
  <dialog class="panel" aria-labelledby="panel-title"></dialog>
  <div class="toast" role="status"></div>
 </main>`;
 scene=new Scene(document.querySelector('#scene'),tileClick,preferences.getItem('lang-map-mode'));
 const camera=document.querySelector('.map-actions');
 const compass=camera.querySelector('.map-compass');
 const collapse=()=>compass.setAttribute('aria-expanded','false');
 compass.onclick=()=>compass.setAttribute('aria-expanded',String(compass.getAttribute('aria-expanded')!=='true'));
 camera.onkeydown=e=>{
  if(e.key==='Escape'&&compass.getAttribute('aria-expanded')==='true'){
   e.preventDefault();e.stopPropagation();collapse();compass.focus();
  }
 };
 camera.onfocusout=e=>{if(e.relatedTarget&&!camera.contains(e.relatedTarget))collapse();};
 camera.parentElement.addEventListener('pointerdown',e=>{if(!camera.contains(e.target))collapse();});
 scene.onGraphics=active=>{
  const controls=document.querySelector('.map-actions');
  controls.querySelector('[data-act=turn-world]')?.remove();
  if(active)controls.querySelector('[data-act=overview]').insertAdjacentHTML('afterend',round('turn-world','turn','Xoay làng 3D'));
 };
 scene.onGraphics(!!scene.world);
 scene.talkTo=id=>openResident(id);
 scene.openDino=()=>{dinoSaid='';show('dino');};
 // Where each vehicle is on screen now, for tools/xe-smoke.mjs.
 scene.canvas.vehicleSpots=()=>vehicleSpots(scene);
 scene.openVehicle=c=>{stopWorkVisit();picked=null;scene.watch=null;scene.ride=null;scene.car=c;sound('wheel');renderCallout();};
 scene.onFollow=p=>{
  const visit=scene.visit;
  if(visit.lastPlan===p.plan&&visit.waiting===p.waiting&&visit.walking===p.walking&&visit.activity===p.activity)return;
  const card=document.querySelector('.route-watch');
  if(!card)return;
  const info=describeDay(p,visit.destination);
  if(!info)return;
  Object.assign(visit,{lastPlan:p.plan,waiting:p.waiting,walking:p.walking,activity:p.activity});
  const lines=[visit.name+' · '+info.place,info.action,info.reason,info.next];
  card.querySelectorAll('[data-day]').forEach((el,i)=>{if(el.textContent!==lines[i])el.textContent=lines[i];});
 };
 scene.onWildlife=()=>show('nature');
 scene.onTrace=inspectTrace;
 scene.onSign=followTrace;
 scene.scaleLabel=document.querySelector('.map-scale');
 scene.lanternColour=lanternColours[Number(preferences.getItem('lang-lantern-'+state.seed))]?.[1]||lanternColours[0][1];
 scene.visitGuide=i=>{if(!isOpen(state,'tales'))return notYet('tales');visiting=i;if(!i)travel('cake');else show('visit');};
 scene.eventChanged=event=>{
  const notice=document.querySelector('#life-notice');if(!notice)return;
  if(notice.contains(document.activeElement))scene.canvas.focus({preventScroll:true});
  notice.innerHTML=event&&isOpen(state,'meet')?button('join-event',icon('spark')+'<span><strong>'+event.words[0]+'</strong><small>'+event.words[1]+'</small></span>','event-button'):'';
 };
 scene.onManualPan=()=>{releaseCamera(scene);if(scene.ride){scene.ride=null;renderCallout();}if(scene.visit){stopWorkVisit();renderCallout();}};
 scene.openMayor=()=>show('hero');
 scene.openCart=()=>isOpen(state,'cart')?approachMam(scene.canvas):notYet('cart');
 scene.openLetter=()=>{if(!dialog?.open)travel(objective());};
 const canvas=scene.canvas;
 canvas.addEventListener('keydown',e=>{
  if(scene.mamFocus){
   if(e.key==='Escape'){e.preventDefault();leaveMam(scene);return;}
   if(e.key==='Enter'){e.preventDefault();openCart();return;}
  }
  const moves={ArrowUp:[-1,-1],ArrowDown:[1,1],ArrowLeft:[-1,1],ArrowRight:[1,-1]};
  if(e.key==='Enter'){
   e.preventDefault();if(scene.watch){inspectTrace();return;}tileClick({x:Math.round(scene.cx),y:Math.round(scene.cy)});return;
  }
  if(e.key==='Escape'||moves[e.key])scene.onManualPan();
  if(moves[e.key]&&plan&&!activeVillage(state).buildings[plan.source]?.starter){
   e.preventDefault();
   const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
   const [dx,dy]=turnOffset(scene.yaw,...delta).map(Math.round);
   const x=(picked?.x??Math.round(scene.cx))+dx,y=(picked?.y??Math.round(scene.cy))+dy;
   scene.cx=x;scene.cy=y;scene.limit();tileClick({x:scene.cx,y:scene.cy});return;
  }
  if(moves[e.key]){e.preventDefault();scene.step(...moves[e.key]);}
  if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&['q','e'].includes(e.key)){scene.turn(e.key==='q'?-1:1);if(plan)renderCallout();}
  if(e.key==='+'||e.key==='=')scene.changeZoom(1);
  if(e.key==='-')scene.changeZoom(-1);
 });
 document.querySelector('.dock').addEventListener('keydown',navigateDock);
 dialog=document.querySelector('dialog');
 dialog.addEventListener('keydown',submitField);
 // The build tray leaves the map in view. Touching the map puts the tray away.
 dialog.addEventListener('click',e=>{if(e.target===dialog&&layer==='build'&&e.clientY<dialog.getBoundingClientRect().top)close();});
 dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  leaveMam(scene);
  if(scene.mamScene?.answerOnClose){
   scene.mamScene.answerOnClose=false;
   if(!scene.reduce)scene.mamScene.replyUntil=scene.mamScene.now+1100;
  }
  neighbourScene?.dispose();neighbourScene=null;
  disposeViewer?.();disposeViewer=null;
  clearTimeout(fairTimer);audio.stopVoice();
  if(roomVisit){
   roomVisit=null;
   (document.querySelector('#build-callout [data-act="room"]')||scene.canvas).focus({preventScroll:true});
  }
  // Transactions can replace the map control that originally opened the dialog.
  if(document.activeElement===document.body){
   const from=panelOpener?.dataset;
   const replacement=[...app.querySelectorAll('button[data-act]')].find(el=>
    !dialog.contains(el)&&el.dataset.act===from?.act&&el.dataset.value===from?.value);
   (replacement||scene.canvas).focus({preventScroll:true});
  }
  layer=null;scene.paused=false;scene.eventsPaused=false;highlightDock();audio.sync();
  document.querySelectorAll('#wallet .up').forEach(el=>el.classList.remove('up'));celebrateGain();
  setTimeout(tellStory,260);
 });
 syncGame(true);settle(app.querySelector('main.game'));
 canvas.focus({preventScroll:true});
 askForSound(audio);
}
function villageName(v){return v.planet===state.origin?{valley:'Làng Bên Suối',plain:'Làng Đồng Xanh',plateau:'Làng Trên Đồi',coast:'Làng Ven Biển'}[v.terrain]:`Làng ${PLANETS[v.planet].name}`;}
function syncGame(reset){
 if(mode!=='game')return;
 const v=activeVillage(state),race=RACES[state.race];
 if(reset||scene.v?.planet!==v.planet||scene.v?.seed!==v.seed)leaveMam(scene,true);
 else if(scene.mamFocus&&!dialog.open)leaveMam(scene);
 const stage=currentStage(state);
 scene.use(v,state.race,reset,state.era,stage.period,stage.motif);motion();scene.fieldwork=field(state);scene.fieldColours=scene.fieldwork.beds.map(i=>flowers[i][2]);
 scene.returnedMail=state.active===state.origin&&Object.values(state.worlds).some(w=>w.cartTrip?.card);
 scene.projectEra=state.active===state.origin?state.era:0;
 scene.mayorLook={gender:state.gender,items:closet(state).worn.filter(id=>id!==null).map(id=>itemAt(state.seed,id))};
 syncFullscreen();
 document.querySelector('.village-head').innerHTML=`<div class="title-tile"><button data-act="hero" class="mayor-open${heroCalls(state)||caseOpen(state)?' waiting':''}" aria-label="Thị trưởng${heroName(state)?' '+heroName(state):''}, cấp ${heroLevel(state)}" title="Thị trưởng">${mayorPortrait()}<b class="mayor-level">${heroLevel(state)}</b></button><div><h1>${villageName(v)}</h1><p>${v.planet==='earth'?'':PLANETS[v.planet].name+' <span>·</span> '}${stage.name}</p><small id="village-weather"></small></div></div>`;
 document.querySelector('#wallet').innerHTML=balance(state.wallet);
 celebrateGain();
 const story=villageStory(state);
 scene.storyIndex=story.index;scene.storyProgress=story.task.progress;scene.storyReady=story.task.done;
 document.querySelector('#goal').innerHTML=`<button class="map-letter" data-act="quest"><img alt="" src="${story.art}"><span><small>${story.task.done?'Phần thưởng đã sẵn sàng':story.who+' gửi lời nhắn'}</small><strong>${story.name}</strong></span>${icon('journal')}</button>`;
 const job=fieldJob(state);
 if(job)document.querySelector('#goal').innerHTML=button('field-go','<img alt="" src="./assets/field-'+job.art+'.webp"><span><small>'+job.who+' đang chờ em</small><strong>'+job.title+'</strong></span>','map-letter',job.place);
 const cart=v.cartTrip;
 const awaitingDish=state.active==='earth'&&cart?.stage==='arrived'&&cart.delivered&&cart.dish<0&&!cart.task;
 const mailing=cart?.task==='message'||cart?.mail?.receipt;
 const dinner=state.active==='earth'&&cart?.stage==='arrived'&&!cart.task&&supper(cart);
 const follow=dinner&&!dinner.done&&!cart.promise&&!mailing&&!awaitingDish;
 if(mailing||follow||!cart?.delivered||cart.promise||cart.stage!=='arrived'||awaitingDish){
  const goal=follow?dinner.goal:mailing?'Thư trong làng':cart?.promise?(cart.promise==='basket'?'Mầm đợi bên chiếc giỏ':'Vừng đợi bên bàn ăn'):awaitingDish?'Đặt tên món với Vừng':cart&&cart.stage!=='intro'?'Tiếp tục chuyến xe':'Theo củ cà rốt lăn';
  document.querySelector('#goal').innerHTML=button('cart-open',sign('carrot')+'<span><small>'+(state.active==='earth'&&cart?.promise&&cart.dish>=0?dishes[cart.dish]:'Chuyến xe của Mầm')+'</small><strong>'+goal+'</strong></span>','map-letter');
 }
 const appointment=v.buildings[v.promise];
 if(appointment&&!follow&&!(state.active==='earth'&&cart?.promise)){
  const goal=appointment.type==='school'?(appointment.level===1?'Mở góc đọc':'Mở lớp thực hành'):'Nâng '+getBuildName(appointment.type,state.race);
  document.querySelector('#goal').innerHTML=button('advice-plot','<span><small>Việc em đã hẹn</small><strong>'+goal+'</strong></span>','map-letter',v.promise);
 }
 // The road always leads on the first village.
 const call=roadCall(state),idle=!cart||cart.stage==='intro'||cart.stage==='arrived'&&!mailing&&!follow&&!cart.promise&&!awaitingDish&&!cart.task;
 const goalBox=document.querySelector('#goal'),begun=(!idle||appointment)&&goalBox.querySelector('.map-letter');
 if(call&&state.active===state.origin){
  // Something half done stays one tap away, as a smaller note under the road.
  const side=begun?button(begun.dataset.act,'<small>Đang dở:</small> '+begun.querySelector('strong').textContent,'map-side',begun.dataset.value||''):'';
  goalBox.innerHTML=button('road',print('road')+'<span><small>'+call.small+'</small><strong>'+escape(call.ask||call.title)+'</strong></span>','map-letter road-card')+side;
 }
 storyGoal();
 document.querySelector('#goal').insertAdjacentHTML('beforeend',button('adviser',icon('people')+' Trợ lý Mây','map-adviser'));
 syncFest();syncRegion();syncFeast();
 // Parts of the village the story has not reached yet stay out of sight.
 scene.hushCart=!isOpen(state,'cart');scene.hushGuides=!isOpen(state,'tales');scene.hushWild=!isOpen(state,'wild');
 hideLocked(app.querySelector('main.game'));
 scene.seedFlowers=state.seedStory===3;
 const home=state.active===state.origin;
 scene.dino=home?dinoStage(state):null;scene.dinoCalls=home&&(scene.dino==='egg'||!!scene.dino&&caresToday(state).length<3);scene.steles=home?roadOf(state).passed:0;
 scene.helped=new Set(helpsToday(state).filter(k=>k.startsWith(state.active+':')).map(k=>k.slice(state.active.length+1)));
 scene.shared=state.active===state.origin?worksDone(state.stall):0;
 scene.duoLights=state.active===state.origin&&state.duoWins?duoRound(state.seed,state.duoWins-1).order:null;
 scene.fairColour=state.active===state.origin&&state.flowerFair?.step===3?flowers[field(state).beds[state.flowerFair.bed]][2]:null;scene.festivalSeed=state.seed;scene.festivalLights=state.active===state.origin?(state.puzzleStage||0):0;
 const study=document.querySelector('.dock-button[data-act="learn"]');
 study.classList.toggle('pending',!!state.pending);
 study.querySelector('span').textContent=state.pending?'Học tiếp':'Luyện tập';
 study.setAttribute('aria-label',state.pending?'Học tiếp · '+SUBJECTS[state.pending.subject].name:'Luyện tập');
 if(reset){
  plan=null;picked=null;scene.watch=null;scene.placement=false;scene.preview=null;
  const promised=v.buildings[v.promise];
  if(promised){scene.cx=promised.x;scene.cy=promised.y;scene.zoom=1.65;picked={x:promised.x,y:promised.y};}
 }
 if(scene.visit?.follow){
  const w=localPeople().find(p=>p.id===scene.visit.walker.id);
  if(w)Object.assign(scene.visit,{walker:w,name:identity(w,activeVillage(state),localPeople()).name,destination:getBuildName(w.job.type,state.race)});else stopWorkVisit();
 }
 if(plan||picked||scene.visit?.follow||scene.watch)renderCallout();
 else document.querySelector('#build-callout').innerHTML='';
}
// Hide every button that leads to a part of the game the story has not opened.
function hideLocked(root){
 if(!root||!state)return;
 for(const b of root.querySelectorAll('button[data-act]')){const shut=!canUse(state,b.dataset.act);if(shut||b.hidden&&b.dataset.shut){b.hidden=shut;b.dataset.shut='1';}}
 for(const g of root.querySelectorAll('.quest-section,.meet-link,article.letter')){const all=[...g.querySelectorAll('button[data-act]')];if(all.length)g.hidden=all.every(b=>b.hidden);}
}
function notYet(door){toast(doorNames[door]+' mở ở chương '+(doors[door][0]+1)+'. Em làm tiếp nhiệm vụ đang chờ nhé.');}
function storyGoal(){
 const t=taskNow(state),box=document.querySelector('#goal');
 if(!t||t.stop){box.querySelector('.road-card')?.classList.toggle('guide',!!t&&!storyOf(state).old);if(storyOf(state).old||!t)return;}
 if(t.stop)return;
 const away=t.planet&&state.active!==t.planet&&state.worlds[t.planet],[act,val]=away?['switch-world',t.planet]:t.go,note=away?'Bay tới '+PLANETS[t.planet].name:shortOf(state,t);
 const side=box.querySelector('.map-side')?.outerHTML||'';
 box.innerHTML=button(act,taskFace(t)+'<span><small>'+(note?escape(note):'Chương '+(storyOf(state).at+1))+'</small><strong>'+escape(t.title)+'</strong></span>','map-letter road-card'+(storyOf(state).old?'':' guide'),val||'')+(isOpen(state,'cart')?side:'');
}
// News of the story waits until the child is back on the map: first what was
// earned, then the end of the chapter, the ring that lights up and the next page.
let earned=[],lighting=[],telling=false,risen=0;
function hearNews(news){
 if(!news.tasks.length&&!news.chapters.length&&!news.doors?.length&&!news.level)return;
 if(news.level){risen=news.level;setTimeout(()=>{if(dialog?.open){audio.feedback('cap');pop(innerWidth/2,innerHeight*.32,'Lên cấp '+news.level+'!','hot');}},900);}
 earned.push(...news.tasks.map(t=>({title:t.title,gift:t.gift})));
 lighting.push(...news.chapters.map(c=>({c,doors:[]})));
 if(news.doors?.length){if(news.chapters.length)lighting.at(-1).doors=news.doors;else earned.push({doors:news.doors});}
 if(dialog?.open&&layer)storyBar();else tellStory();
}
function newsText(){
 const done=earned.filter(x=>x.title),open=earned.flatMap(x=>x.doors||[]),sum=done.reduce((a,x)=>a.map((n,i)=>n+x.gift[i]),[0,0,0]);
 return [done.length?'Xong: '+done.map(x=>x.title).join(', '):'Có phần mới',[done.length?giftText(sum):'',open.length?'Mở thêm: '+open.map(d=>doorNames[d]).join(', '):''].filter(Boolean).join(' · ')];
}
function storyBar(){
 dialog.querySelector('.story-done')?.remove();
 if(!earned.length&&!lighting.length)return;
 const [big,small]=newsText();
 dialog.querySelector('.panel-inner')?.insertAdjacentHTML('beforeend','<section class="story-done" role="status"><strong>'+escape(big)+'</strong><small>'+escape(small)+'</small>'+button('story-next',lighting.length?'Xem truyện':'Việc tiếp theo','button primary')+'</section>');
}
// A new level waits for the map, then takes the whole screen once.
async function levelMoment(){
 const level=risen,name=heroName(state),free=pointsLeft(state);risen=0;scene.paused=true;audio.feedback('cap');
 setTimeout(()=>document.querySelector('dialog.moment')&&teu.say('cap'),1500);
 await moment({kicker:name?'Thị trưởng '+name:'Thị trưởng của làng',title:'Lên cấp '+level+'!',line:free>0?'Em có '+free+' điểm để học nghề. Mở ảnh em ở góc trên nhé.':'Cả làng nhìn em mà vui.',burst:'cap',art:'<div class="hero-pic">'+mayorPortrait()+medal(level)+'</div>'});
}
// ---- The river region -------------------------------------------------------------
let weekEnd=null,lastRank=0,noteAt=0,toldNews='';
function keepWeek(){
 if(mode!=='game'||busy||!isOpen(state,'region')||!weekDue(state)||document.querySelector('dialog[open]'))return;
 lastRank=0;transact(s=>{const r=turnWeek(s);return r?{week:r}:undefined;},r=>{if(r?.week){weekEnd=r.week;tellStory();}syncRegion();});
}
async function weekMoment(){
 const w=weekEnd;weekEnd=null;scene.paused=true;audio.feedback(w.flag?'cap':'good');
 const c={vang:'#ffd45e',bac:'#dfe5e6',dong:'#d99a5b'}[w.flag]||'#fff3d6';
 await moment({kicker:'Hết phiên hội tuần',title:w.rank===1?'Làng em đứng đầu tám làng!':'Làng em về hạng '+w.rank,line:'Em góp '+w.points+' điểm. Quà của phiên hội: mỗi loại tài nguyên thêm '+w.gift+'.',art:'<div class="week-prize"><svg viewBox="0 0 200 200" fill="none" stroke="#2b211c" stroke-width="7" stroke-linejoin="round"><path d="M46 14v176" stroke-width="12"/><path d="M50 24h128l-30 38 30 38H50z" fill="'+c+'"/><text x="104" y="80" text-anchor="middle" font-size="52" font-weight="900" fill="#c33d27" stroke="none">'+w.rank+'</text></svg></div>'});
}
function syncRegion(){
 const flag=document.querySelector('.region-flag');if(!flag)return;
 const open=isOpen(state,'region');flag.hidden=!open;if(!open||!state.region||weekDue(state))return;
 // Before the first points of a week there is no rank to feel bad about.
 const rank=ourPoints(state)?ourRank(state):0;flag.querySelector('span').textContent=rank?'Hạng '+rank:'Tám làng';flag.setAttribute('aria-label','Tám làng ven sông. '+(rank?'Làng em đang hạng '+rank:'Các làng đang chờ em'));
 if(document.querySelector('dialog[open]')&&lastRank)return;
 // Only good news is announced. Being passed is there to see for whoever looks.
 if(lastRank&&rank&&rank<lastRank){noteFromRiver({colour:'#c33d27',text:'Làng em vươn lên hạng '+rank+'!'});teu.say('teu-dau-1');audio.feedback('coin');}
 lastRank=rank;
}
// A slip of paper with news from the other villages. A tap opens the region.
function noteFromRiver({colour,text}){
 document.querySelector('.region-note')?.remove();
 const b=document.createElement('button');b.type='button';b.className='region-note';b.dataset.act='region';b.style.setProperty('--c',colour);b.textContent=text;
 document.querySelector('main.game')?.append(b);noteAt=Date.now();
 setTimeout(()=>{b.classList.add('gone');setTimeout(()=>b.remove(),320);},6500);
}
function riverTick(){
 if(mode!=='game'||document.hidden||!state)return;
 keepWeek();syncRegion();
 if(!state.region||!isOpen(state,'region')||weekDue(state)||telling||plan||picked||document.querySelector('dialog[open],.show-bar,.region-note,.teu-pop')||Date.now()-noteAt<150000)return;
 const day=dayKey(new Date()),hello='lang-chao-'+state.seed,seen=preferences.getItem(hello);
 // Back after a day or more: a welcome and one goal close by.
 if(seen!==day){preferences.setItem(hello,day);if(seen){noteFromRiver({colour:'#5c8a3f',text:'Các làng chào em trở lại! '+chase(state)});audio.feedback('teu');teu.say('chao');return;}}
 const duel=duelLine(state,new Date()),key='lang-thach-'+state.seed;
 if(duel&&preferences.getItem(key)!==day){preferences.setItem(key,day);noteFromRiver({colour:rivals[duel.i].colour,text:duel.text+' Chạm để xem.'});audio.feedback('tung2');teu.say('teu-dau-0');return;}
 const n=riverNews(state,new Date(),1)[0];if(n&&n.text!==toldNews){toldNews=n.text;noteFromRiver({colour:rivals[n.team].colour,text:n.text});audio.feedback('page');}
}
setInterval(riverTick,20000);setTimeout(riverTick,4500);
function openRegion(){if(!state.region)return void transact(s=>{turnWeek(s);},()=>{syncRegion();show('region');});show('region');}
async function raceWith(i){
 const [{openRace}]=await Promise.all([import('./race.js')]);
 close();const result=await openRace({team:i,seed:Math.floor(Math.random()*1e9),ease:state.region.ease,pays:racePays(state,i),audio,finish:won=>new Promise(ok=>transact(s=>finishRace(s,i,won),r=>ok(r)).then(()=>ok({points:0})))});
 if(mode==='game')show('region');
 if(result&&!result.won)teu.say('teu-dau-2',{mood:'vui'});
}
// ---- Chuyện quê --------------------------------------------------------------------
let queUi={reply:null,open:'',look:''},music={inst:'tranh',seq:null,say:''},lastPad=-1;
function syncFeast(){const f=feastNow();scene.feast=queUi.look||(state.active===state.origin&&f?f.look:'');}
const feastArt=id=>id?cardArt(cardById[id]):print('lua');
function hitPad(i,own=true){
 const b=dialog.querySelector('[data-note="'+i+'"]');if(!b)return;
 if(!audio.note(music.inst,bandSteps[i])&&own&&!music.quiet){music.quiet=true;toast('Bật Phản hồi trong Cài đặt, mục Âm thanh, để nghe tiếng đàn.');}
 b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),170);
 if(own)echoCheck(i);
}
app.addEventListener('pointerdown',e=>{const b=e.target.closest?.('[data-note]');if(!b)return;e.preventDefault();b.releasePointerCapture?.(e.pointerId);lastPad=+b.dataset.note;hitPad(lastPad);});
app.addEventListener('pointermove',e=>{if(lastPad<0||!e.buttons)return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('[data-note]');if(b&&+b.dataset.note!==lastPad){lastPad=+b.dataset.note;hitPad(lastPad);}});
addEventListener('pointerup',()=>{lastPad=-1;});
app.addEventListener('click',e=>{const b=e.target.closest?.('[data-note]');if(b&&!e.detail)hitPad(+b.dataset.note);});
const bandSay=t=>{music.say=t;const p=dialog.querySelector('.band-say');if(p)p.textContent=t;};
// Tễu plays a short phrase that walks by small steps. Each round adds one note.
function echoPlay(more=false){
 const mine=music;if(!music.seq){music.seq=[2];more=false;for(let i=0;i<2;i++)growSeq();}else if(more)growSeq();
 music.at=0;music.play=true;bandSay('Nghe Tễu gảy '+music.seq.length+' nốt…');
 music.seq.forEach((n,i)=>setTimeout(()=>{if(music===mine&&layer==='que-music')hitPad(n,false);},350+i*430));
 setTimeout(()=>{if(music===mine&&layer==='que-music'){music.play=false;bandSay('Tới lượt em. Nhắc lại '+music.seq.length+' nốt.');}},350+music.seq.length*430);
}
function growSeq(){const last=music.seq.at(-1),go=[-2,-1,1,2][Math.floor(Math.random()*4)];music.seq.push(Math.max(0,Math.min(7,last+go===last?last+1:last+go)));}
function echoCheck(i){
 if(!music.seq||music.play)return;
 if(i!==music.seq[music.at]){music.at=0;bandSay('Lệch một nốt. Bấm Nghe lại rồi thử tiếp nhé.');return;}
 if(++music.at<music.seq.length)return;
 const mine=music;music.play=true;setTimeout(()=>{if(music!==mine||layer!=='que-music')return;audio.feedback('good');bandSay('Khớp cả '+music.seq.length+' nốt!');if(music.seq.length>=8){music.seq=null;bandSay('Tám nốt liền! Em làm nhạc trưởng được rồi.');audio.feedback('festival');renderDialog();return;}setTimeout(()=>{if(music===mine&&layer==='que-music')echoPlay(true);},1100);},350);
}
const calm=()=>document.documentElement.classList.contains('low-motion');
async function tellStory(){
 if(telling||mode!=='game'||!state||busy||plan||document.querySelector('dialog[open],.show-bar'))return;
 if(!earned.length&&!lighting.length&&!risen&&!weekEnd&&!sceneNow(state))return;
 telling=true;
 try{
  if(earned.length){const [big,small]=newsText();const gave=earned.some(x=>x.title);earned=[];if(gave&&!risen){buzz('good');teu.done();}else if(!risen)sound('good');toast(big+(small?'. '+small:'')+'.','success');}
  if(risen)await levelMoment();
  if(weekEnd)await weekMoment();
  for(let x;(x=sceneNow(state))&&!document.querySelector('dialog[open]');){
   scene.paused=true;
   await playScene({chapter:x.chapter,part:x.part,first:x.id==='mo-lua',audio,calm:calm()});
   await transact(s=>tellScene(s,x.id));
   if(!storyOf(state).told.includes(x.id))break;
   if(x.part==='close'){
    const i=lighting.findIndex(l=>l.c.id===x.chapter.id),gone=i<0?null:lighting.splice(i,1)[0],c=x.chapter,open=gone?.doors.length?'Mở thêm: '+gone.doors.map(d=>doorNames[d]).join(', ')+'.':'';
    sound('festival');
    await moment({kicker:'Bài học của chương: '+c.meaning,title:c.ring!==undefined?rings[c.ring]+' sáng lên!':c.beat===2?'Em là Người giữ trống':c.beat!==undefined?['Dùi Trăng','Dùi Lửa'][c.beat]+' đã về tay em':'Xong chương '+(c.n+1),line:[gone?'Quà của làng: +10 vàng, +10 năng lượng, +10 ngoại giao.':'',open].filter(Boolean).join(' '),art:drumFace(storyBook.filter(b=>b.n<=c.n&&b.ring!==undefined).length,c.beat===2)});
   }
  }
 }finally{telling=false;lighting=[];if(!dialog?.open)scene.paused=false;syncGame(false);}
}
function highlightDock(){
 document.querySelectorAll('.dock-button').forEach(el=>el.classList.toggle('current',el.dataset.act===layer||(el.dataset.act==='build'&&!!plan)));
}
function show(name,fromStep){
 if(scene?.mamFocus){
  if(name==='cart')releaseCamera(scene);
  else leaveMam(scene);
 }
 if(name!=='room')roomVisit=null;
 if(!dialog.open)panelOpener=document.activeElement;
 backToVillage=layer==='village'&&name!=='village';
 if(scene?.watch)cancelPlan();
 if(name==='economy')shiftChoice=fromStep==='reserve'?{one:true,kind:'food'}:{};
 if(scene?.production?.replay)renderCallout();
 if(plan&&name!=='coordinates')cancelPlan();
 if(scene?.visit&&!(name==='resident'&&scene.visit.follow&&scene.visit.walker.id===conversation?.id)){stopWorkVisit();renderCallout();}
 document.querySelector('#reveal')?.replaceChildren();
 layer=name;
 renderDialog(fromStep);
 if(!dialog.open)dialog.showModal();
 dialog.querySelector('.panel-body').scrollTop=0;
 attachPad(dialog,learn);
 dialog.querySelector('h2')?.focus({preventScroll:true});
 highlightDock();
}
function close(){
 layer=null;if(dialog.open)dialog.close();
 highlightDock();
}
function focusStage(index){
 const item=dialog.querySelector('[data-stage="'+index+'"]');
 if(!item)return;
 item.open=true;
 item.querySelector('summary').focus({preventScroll:true});
 item.scrollIntoView({block:'start'});
}
let fairTimer,fairDraft;
function refreshFair(){
 if(layer!=='seasons'||!dialog.open)return;
 const current=calendar(state);
 if(current.event!==fairDraft.event||current.day!==fairDraft.day){
  const changed=current.event!==fairDraft.event;
  renderDialog();
  if(changed){
   dialog.querySelector('.panel-body').scrollTop=0;
   dialog.querySelector('h2').focus({preventScroll:true});
   toast('Làng vừa sang mùa mới. Các dấu hội của em vẫn còn nguyên.');
  }
 }else scheduleFair(current);
}
function scheduleFair(current){
 clearTimeout(fairTimer);
 fairTimer=setTimeout(refreshFair,Math.max(0,current.refreshAt-Date.now())+20);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshFair();});
function seasonalView(){
 const current=calendar(state);
 if(fairDraft?.event!==current.event)fairDraft={event:current.event,picks:[]};
 fairDraft.day=current.day;
 scheduleFair(current);
 return seasonPanel(state,button,current,fairDraft);
}
// Menu pictures come from the solid models, a few per frame.
function paintStructures(){
 const waiting=[...dialog.querySelectorAll('canvas[data-structure]')],period=periodIndex(state);
 const next=()=>{
  for(const box of waiting.splice(0,3)){
   if(!box.isConnected)return;
   const k=box.dataset.structure,b=BUILDINGS[k];
   box.getContext('2d').drawImage(structureArt(k,{period:b.era>state.era?4+b.era:period,planet:state.active,race:state.race}),0,0);
  }
  if(waiting.length)requestAnimationFrame(next);
 };
 next();
}
function renderDialog(fromStep){
 if(layer==='cart'&&loadingYard&&loadingHere(state)&&!!dialog.querySelector('.meal-promise')===!!trip(state).promise){
  const reminder=dialog.querySelector('.meal-promise');
  if(reminder)reminder.outerHTML=appointment(trip(state));
  loadingYard.update(state);return;
 }
 neighbourScene?.dispose();neighbourScene=null;
 const mail=layer==='cart'&&trip(state);
 const reuse=mail&&(guiding(mail)?disposeViewer?.board:(mail.task==='message'||mail.mail?.receipt)&&disposeViewer?.letter===currentLetter(mail));
 if(!reuse){disposeViewer?.();disposeViewer=null;}
 audio.stopVoice();
 clearTimeout(fairTimer);
 const focused=document.activeElement;
 const former=dialog.querySelector('.panel-body')?.scrollTop??0;
 const returnKey=focused?.dataset.act?{act:focused.dataset.act,value:focused.dataset.value}:null;
 const views={
  explore:()=>book.panel(button,escape),
  village:()=>villageMenu(state,villageName(activeVillage(state)),button),
  room:()=>roomPanel(state,roomVisit,getBuildName(roomVisit.type,state.race),button,localPeople()),
  model:()=>modelPanel(activeVillage(state),villageName(activeVillage(state)),type=>getBuildName(type,state.race),button,round),
  'shift-report':()=>scene.receipt?report(scene.receipt,activeVillage(state),type=>getBuildName(type,state.race),button):economyPanel(),
  commons:()=>villageBook(state,button),
  space:()=>spacePanel(state,button,sphere,flight),
  seasons:seasonalView,
  kite:()=>kitePanel(state,button),
  region:()=>regionPanel(state,button),que:()=>quePanel(state,button,queUi),'que-music':()=>bandPanel(button,music),
  hero:()=>heroPanel(state,button,mayorPortrait(),renaming),case:()=>casePanel(state,button,verdict),
  seeds:()=>seedPanel(state,button,sphere),
  nature:()=>notebook(activeVillage(state),button),
  'bread-routes':()=>breadPanel(state,button),
  cart:()=>cartPanel(state,cartSelected),
  villagers:residentList,resident:residentPanel,road:()=>roadPanel(state,button),dino:()=>dinoPanel(state,button,dinoSaid),guild:()=>guildPanel(state,button),stall:()=>stallPanel(state,button),
  grove:()=>grovePanel(state,getBuildName('garden',state.race),button),
  development:()=>developmentPanel(state,villageName(activeVillage(state))),flowerFair:()=>fairPanel(state,button),parent:parentPanel,duo:duoPanel,adviser:adviserPanel,trail:trailPanel,economy:economyPanel,cake:()=>kitchen(state),garden:()=>garden(state,valveDraft()),archive:archivePanel,neighbours:scorePanel,neighbour:neighbourPanel,journal:journalPanel,visit:visitPanel,tailor:tailorPanel,build:buildPanel,learn:learningPanel,quest:questPanel,world:worldPanel,settle:settlementPanel,
  settings:settingsPanel,reset:resetPanel,coordinates:coordinatesPanel,about:aboutPanel
 };
 const {title,caption='',glyph='spark',body,footer='',style=''}=views[layer]();
 dialog.className=`panel ${style}`;
 setTimeout(paintStructures);setTimeout(paintDinos);
 dialog.innerHTML=withPictures(`<div class="panel-inner"><div class="panel-heading">${backToVillage?round('village','arrow','Quay lại Làng em'):'<span class="panel-icon">'+icon(glyph)+'</span>'}<div><h2 id="panel-title" tabindex="-1">${title}</h2>${caption?`<p>${caption}</p>`:''}</div>${round('close','close','Đóng')}</div><p class="panel-toast" role="status"></p><div class="panel-body">${body}</div>${footer}</div>`);
 scene.paused=true;scene.eventsPaused=true;
 if(layer==='neighbour'){
  const canvas=dialog.querySelector('.visiting-map');
  neighbourScene=new Scene(canvas,()=>{},scene.budget.mode);neighbourScene.guestView=true;
  neighbourScene.use(visitingVillage(state,neighbourIndex,state.region?villageLevel(state,neighbourIndex):1,rivals[neighbourIndex]),rivals[neighbourIndex].race,true,state.era,scene.period,scene.motif);
  neighbourScene.zoom=1;neighbourScene.storyIndex=neighbourIndex*3;
  const turn=dialog.querySelector('[data-act=neighbour-turn]');
  neighbourScene.onGraphics=active=>{turn.hidden=!active;};
  neighbourScene.onGraphics(!!neighbourScene.world);
  canvas.addEventListener('keydown',e=>{
   const moves={ArrowUp:[-1,-1],ArrowDown:[1,1],ArrowLeft:[-1,1],ArrowRight:[1,-1]};
   if(e.key==='q'||e.key==='e')neighbourScene.turn(e.key==='q'?-1:1);
   if(moves[e.key]){e.preventDefault();neighbourScene.step(...moves[e.key]);}
  });
 }else neighbourScene=null;
 audio.sync();
 refreshAudio();
 if(layer==='settings')offline.refresh();
 hideLocked(dialog);if(layer!=='build')storyBar();
 dialog.querySelector('.panel-body').scrollTop=former;
 if(layer==='cart'&&loadingHere(state)){
  loadingYard=mountLoad(dialog,state,scene.budget.mode==='eco'||!scene.world,scene.reduce,actOnCart);
  disposeViewer=()=>{loadingYard.dispose();loadingYard=null;};
 }
 if(mail&&guiding(mail)){
  const board=dialog.querySelector('.sign-map');
  if(reuse)disposeViewer.update(board,mail,fromStep==='walk');
  else if(scene.world&&scene.budget.mode!=='eco')disposeViewer=mountBoard(board,mail,state.race,scene.reduce);
 }
 if(layer==='cart'&&dialog.querySelector('.mail-stage')){
  const stage=dialog.querySelector('.mail-stage');
  if(reuse)disposeViewer.update(stage,mail,fromStep==='letter');
  else disposeViewer=mountMail(stage,mail,state.race,
   scene.budget.mode==='eco'||!scene.world,scene.reduce,fromStep==='letter');
 }
 if(layer==='cart'&&dialog.querySelector('.meal-view')){
  const t=trip(state);
  disposeViewer=mountMeal(dialog.querySelector('.meal-view'),t,state.race,scene.budget.mode==='eco'||!scene.world,scene.reduce,
   Number.isInteger(fromStep)?fromStep:t.steps,sound);
 }
 if(layer==='room'&&scene.world)disposeViewer=openRoom3D(dialog,roomVisit,roomPlot(state,roomVisit)?.ornament);
 if(layer==='model')disposeViewer=openModel(dialog,activeVillage(state),periodIndex(state),
  picked||{x:scene.cx,y:scene.cy},type=>getBuildName(type,state.race),scene.budget.mode==='eco',goToTile,state.race,scene.fieldColours.map(rgb));
 if(layer==='kite')paintKitePanel(dialog);
 if(layer==='nature')paintNotebook(dialog,activeVillage(state));
 if(layer==='resident')drawPortrait();
 if(layer==='development')paintStages(dialog,state);
 if(dialog.open)attachPad(dialog,learn);
 if(returnKey&&dialog.open){
  // Ignore only the changing revision for focus. Dispatch still verifies it.
  const key=value=>value?.replace(/\|\d+\|/,'|');
  const match=[...dialog.querySelectorAll('[data-act]')].find(b=>{
   if(b.dataset.act!==returnKey.act)return false;
   if(returnKey.act!=='cart-do')return b.dataset.value===returnKey.value;
   return key(b.dataset.value)===key(returnKey.value)&&b.dataset.house===focused.dataset.house;
  });
  if(match&&!match.disabled){
   match.focus({preventScroll:true});
   if(match.closest('.yard-work, .cup-shop'))match.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  else if(layer==='learn'){
   const next=dialog.querySelector('.feedback:last-of-type, .answer:not(:disabled), .piece-bank button:not(:disabled), [data-act="check-answer"]:not(:disabled)');
   if(next?.matches('.feedback'))next.tabIndex=-1;
   next?.focus();
  }
 }
}
function getBuildName(type,race){
 return periodBuildingName(type,periodIndex(state))||baseBuildingName(type,race);
}
let cropTimer,shiftChoice={};
let conversation=null;
function visiblePose(w){return scene.residentPoses?.find(p=>p.id===w.id);}
function localPeople(){return scene.walkers.filter(w=>w.id>=0&&identity(w));}
function currentSpeaker(){
 return conversation?.planet===state.active&&localPeople().find(w=>w.id===conversation.id&&key(w.job.x,w.job.y)===conversation.work);
}
function openResident(id,from){
 const w=localPeople().find(person=>person.id===id);
 if(!w)return;
 conversation={planet:state.active,id,from,work:key(w.job.x,w.job.y),topic:'work',reply:''};show('resident');
}
function residentList(){
 const people=localPeople();
 return {title:'Cư dân trong làng',glyph:'people',body:`<div class="folk-list">${people.map(w=>{
  const t=identity(w,activeVillage(state),people),bond=friendship(activeVillage(state),w.id),today=describeDay(visiblePose(w),getBuildName(w.job.type,state.race));
  return `<button class="folk-person" data-act="talk-resident" data-value="${w.id}" style="--trade:${t.colour}"><strong>${t.name}</strong><span>${t.title}</span><small>${today?today.action+' · '+today.place:t.habit}</small><small class="folk-rank">${icon('leaf')}${bond.title}</small></button>`;
 }).join('')||'<p>Hãy nối nhà ở với một công trình để cư dân có thể đến làm việc.</p>'}</div>`};
}
function residentPanel(){
 const w=currentSpeaker();if(!w)return residentList();
 const v=activeVillage(state),people=localPeople(),t=identity(w,v,people),task=encounter(state,w);
 const {topic,reply,from}=conversation;
 const working=topic==='work'&&!reply;
 const guest=t.name?.split(' (')[0];
 const personal=state.active==='earth'&&supperReply(trip(state),guest);
 const memory=personal||cartMemory(trip(state),t.prop,guest);
 const today=describeDay(visiblePose(w),getBuildName(w.job.type,state.race));
 const past=working?greeting(v,w,people,from):'';
 const line=reply||(topic==='history'?community(state).voice:topic==='route'?neighbourStory(state,w):
  topic==='story'?t.story:topic==='secret'&&friendship(v,w.id).close?confidence(w):task.line);
 const supply=state.supplies?.food||0;
 return {title:t.name+' · '+t.title,glyph:'people',body:`<article class="folk-talk" style="--trade:${t.colour}">
  <div class="folk-intro"><canvas width="144" height="144" aria-hidden="true"></canvas><div><strong>${getBuildName(w.job.type,state.race)} · cấp ${w.job.level}</strong>${today?`<p><b>${today.action} · ${today.place}</b><br>${today.reason}</p><small>${today.next}</small>`:''}
  <p>${!today||visiblePose(w)?.historical?eraGreeting(scene.period,w.role,scene.motif):''}${memory?' '+escape(memory):''}</p></div></div>
  <blockquote role="status" tabindex="-1">${past?`<strong>${escape(past)}</strong>`:''}${escape(line)}</blockquote>${reply&&conversation.prize?'<div class="help-prize">'+price(conversation.prize)+'<b class="xu">+6 xu</b>'+button('stall-open','Bỏ vào hũ','button secondary','jars')+'</div>':''}
  <div class="folk-choices">
  ${working?helpInvite(w,t):''}
  ${working&&task.action?button('help-resident',task.action.label,'button primary',helpToken(w,task.action)):''}
  ${conversation.served&&scene.receipt?button('shift-report','Xem kết quả ca vừa rồi','button secondary'):''}
  ${!working?button('resident-topic','Hôm nay cần gì?','button secondary','work'):''}
  ${working&&supply?button('resident-gift','Tặng 1 giỏ rau (có '+supply+')','button secondary',state.rev+'/gift/'+w.id+'/'+state.active):''}
  </div>
  ${household(state,w,people,button)}
  <div class="actions">
  ${button('resident-follow','Theo chân '+t.name,'button secondary')}
  ${topic!=='story'?button('resident-topic','Kể mình nghe một chuyện','button secondary','story'):''}
  ${topic!=='history'?button('resident-topic','Đời sống thời này ra sao?','text-button','history'):''}
  ${topic!=='route'?button('resident-topic','Hàng của mình đi đâu?','text-button','route'):''}
  ${['seed','ladle','stamp','measure','flag'].includes(t.prop)?button('cart-open','Ghé chuyến xe của Mầm','text-button'):''}
  ${button('resident-work','Xem nơi làm việc','text-button')}${button('villagers','Gặp người khác','text-button')}</div></article>`};
}
function refreshConversation(){
 renderDialog();
 const line=dialog.querySelector('.folk-talk blockquote');
 line?.focus({preventScroll:true});
 line?.scrollIntoView({block:'nearest'});
}
function giveResident(token){
 const person=conversation,w=currentSpeaker();
 if(!w||token!==state.rev+'/gift/'+w.id+'/'+state.active)return renderDialog();
 transact(s=>changeVillage(s,token),()=>{
  if(layer!=='resident'||conversation!==person)return;
  person.reply='Cảm ơn bạn đã tặng tớ một giỏ rau! Tối nay tớ sẽ nấu canh.';
  person.served=false;
  refreshConversation();sound('good');
 });
}
// Three questions beside the villager. Leaving halfway costs nothing.
function helpInvite(w,t){
 const today=helpsToday(state),spot=spotOf(state.active,w);
 if(today.includes(spot))return '<p class="stall-note ok">Hôm nay em đã phụ '+t.name+' xong rồi. '+jobs[t.prop].done+'</p>';
 if(today.length>=helpLimit(state))return '<p class="stall-note">Hôm nay em đã phụ đủ '+helpLimit(state)+' việc. Mai lại sang nhé!</p>';
 return button('lend-hand',bench(t.prop,0)+'<span>Phụ một tay: '+jobs[t.prop].verb.toLowerCase()+'<small>3 câu ngắn · 6 xu tiền công · hôm nay còn '+(helpLimit(state)-today.length)+' việc</small></span>','button help-hand',w.id);
}
// The panel behind is ready first, so closing the picture leaves the child in place.
function bigDay({cheer='viec',...day}){sound('festival');moment(day);setTimeout(()=>document.querySelector('dialog.moment')&&teu.say(cheer),1300);}
function dinoPicture(stage){
 const c=document.createElement('canvas');c.width=c.height=320;c.getContext('2d').drawImage(dinoArt(stage),0,0);return c;
}
// Look now and then for a house whose last roof tile has just gone on.
let building=new Set();
function watchBuilding(){
 if(mode!=='game'||document.hidden)return;
 const v=activeVillage(state),now=new Set();
 for(const [k,b] of Object.entries(v.buildings)){
  const id=v.planet+':'+k+':'+b.level;
  if(buildProgress(b)<1){now.add(id);continue;}
  if(!building.has(id)||dialog?.open||plan||document.querySelector('dialog[open],.show-bar'))continue;
  const [x,y]=scene.worldToScreen(b.x,b.y),r=scene.canvas.getBoundingClientRect();
  buzz('festival');audio.feedback(b.level>1?'cap':'phao');if(b.level===1)teu.say('xay');toast(getBuildName(b.type,state.race)+(b.level>1?' đã lên cấp '+b.level+'!':' đã xây xong!'),'success');
  if(x>0&&y>0&&x<r.width&&y<r.height){throwPaper(r.left+x,r.top+y-26,'xay',34,380);pop(r.left+x,r.top+y-50,b.level>1?'Cấp '+b.level:'Xây xong','hot');}
 }
 // Finished while a panel was open: keep it, and celebrate on the way back.
 for(const id of building)if(id.startsWith(v.planet+':')&&(dialog?.open||plan||document.querySelector('dialog[open],.show-bar')))now.add(id);
 building=now;
}
setInterval(watchBuilding,1500);
let dinoSaid='';
async function playRiddle(id,first,options={}){
 let code;
 try{code=await import('./riddle.js');}catch{toast('Chưa tải được câu đố. Kiểm tra mạng rồi thử lại nhé.','error');return;}
 if(document.querySelector('dialog.rd'))return;
 code.openRiddle({id,seed:first?state.seed:Date.now(),audio,after:first?'Đi tiếp':'Về con đường',done:won=>{
  if(!won||!first)return;
  transact(s=>solveRiddle(s,id),()=>{
   sound('festival');
   if(id==='hole'||id==='jugs'){dinoSaid=id==='hole'?'Em đã đem quả trứng về làng! Nó còn ấm.':'Rắc… rắc… Trứng nở rồi! Đặt cho bạn ấy một cái tên nhé.';show('dino');dialog.querySelector('.stall-note')?.focus({preventScroll:true});
    bigDay(id==='hole'?{kicker:'Trạng Cóc gật gù',title:'Em có một quả trứng!',line:'Nó còn ấm. Không biết con gì ở trong nhỉ?',art:dinoPicture('egg')}:{kicker:'Rắc… rắc… tách!',title:'Ba sừng chào đời',line:'Nó mở mắt và thấy em đầu tiên.',cta:'Đặt tên cho nó',art:dinoPicture('baby')});}
   else if(layer==='road')renderDialog();
  });
 },...options});
}
// A paper, half done or finished, waits on this device until it is handed in.
async function goRoad(id){
 const x=nextStop(state);
 if(!x||x.id!==id)return renderDialog();
 if(x.kind==='riddle')return playRiddle(id,true);
 if(x.kind==='home')return showHome();
 if(!examNeeds(state,x.n).ready)return renderDialog();
 const e=exams[x.n],key=[state.seed,x.n,roadOf(state).tries].join('|');
 const last=()=>playRiddle(e.final,false,{hard:true,seed:state.seed+x.n*101+roadOf(state).tries,kicker:e.name+' · Câu cuối',after:'Nộp bài',done:won=>{
  if(!won){if(layer==='road'){renderDialog();toast('Bài thi còn giữ đó. Vào lại để giải nốt câu cuối.');}return;}
  const [right,total]=keptTurn(key)?.result||[];
  transact(s=>passExam(s,x.n,right,total),r=>{
   dropTurn(key);sound(r.passed?'festival':'wood');show('road');
   toast(r.passed?'Đỗ rồi! '+right+'/'+total+' câu đúng ngay. Em được gọi là '+e.title+', thưởng '+e.prize+' mỗi loại tài nguyên.':'Đúng ngay '+right+'/'+total+' câu, cần từ 6 phần 10. Đề mới đã sẵn, em vào thi lại lúc nào cũng được.',r.passed?'success':'');
   if(r.passed)bigDay({kicker:'Đỗ '+inline(e.name),title:e.title,line:'Đúng ngay '+right+'/'+total+' câu. Thưởng '+e.prize+' vàng, '+e.prize+' năng lượng, '+e.prize+' điểm ngoại giao.',art:print('exam'+x.n)});
  });
 }});
 const kept=keptTurn(key);
 if(kept?.result)return last();
 try{
  const [{openStation},{paper}]=await Promise.all([import('./station.js'),import('./exam.js')]),steps=kept?.steps||paper(state,x.n);
  openStation({id:'thi',title:e.name,look:'help',direct:true,end:'Nhận câu đố cuối',stages:[{name:e.name,note:'',art:'',build:()=>steps}],draft:kept?.draft,keep:draft=>keepTurn(key,{steps,draft}),finish(first){keepTurn(key,{result:[first.filter(Boolean).length,first.length]});last();}},audio);
 }catch{toast('Chưa mở được trường thi. Kiểm tra mạng rồi thử lại nhé.','error');}
}
async function careDino(kind){
 try{
  const [{openStation},{careSteps}]=await Promise.all([import('./station.js'),import('./exam.js')]),key=['cham',state.seed,kind,state.dino.care].join('|'),kept=keptTurn(key),steps=kept?.steps||careSteps(state,kind,dinoName(state));
  openStation({id:'cham',title:dinoName(state),look:'help',direct:true,stages:[{name:'Chăm '+dinoName(state),note:'',art:'',build:()=>steps}],draft:kept?.draft,keep:draft=>keepTurn(key,{steps,draft}),finish(first){
   transact(s=>careFor(s,kind,first.every(Boolean)),r=>{
    dropTurn(key);
    sound(r.grew?'festival':'good');
    const k=Object.keys(r.prize)[0];
    dinoSaid=(r.grew?escape(dinoName(state))+' lớn phổng lên rồi! ':'Cảm ơn em! ')+'+'+r.prize[k]+' '+CURRENCIES[k]+'.';
    if(layer==='dino'){renderDialog();dialog.querySelector('.stall-note')?.focus({preventScroll:true});}
    if(r.grew)bigDay({kicker:'Nhờ em chăm mỗi ngày',title:dinoName(state)+' lớn rồi!',line:r.grew==='adult'?'Từ nay nó biết kéo cày, đi rước và chở em về vinh quy.':'Nó đã cao bằng con nghé rồi đấy.',art:dinoPicture(r.grew)});
   });
  }},audio);
 }catch{toast('Chưa mở được việc này. Kiểm tra mạng rồi thử lại nhé.','error');}
}
function renameDino(){
 const name=dialog.querySelector('#dino-name')?.value||'';
 transact(s=>nameDino(s,name),()=>{sound('good');dinoSaid='Từ nay nó tên là '+escape(dinoName(state))+'!';if(layer==='dino')renderDialog();});
}
function paintDinos(){
 for(const box of dialog?.querySelectorAll('[data-dino]')||[])box.getContext('2d').drawImage(dinoArt(box.dataset.dino,{plough:!!box.dataset.plough}),0,0);
}
let helping=false;
async function lendHand(id){
 const w=currentSpeaker();
 if(!w||String(w.id)!==id||helping)return;
 const t=identity(w,activeVillage(state),localPeople()),spot=spotOf(state.active,w),person=conversation,steps=helpSteps(state,t.prop,spot);
 helping=true;
 try{
  const {openStation}=await import('./station.js');
  openStation({id:'phu-viec',title:jobs[t.prop].verb,look:'help',direct:true,stages:[{name:jobs[t.prop].verb,note:'',art:'',build:()=>steps}],finish(first){
   transact(s=>finishHelp(s,spot,first),r=>{
    sound('festival');
    if(layer!=='resident'||conversation!==person)return;
    conversation.reply=jobs[t.prop].done+' Cảm ơn em, đây là tiền công của em.';conversation.prize=r.prize;refreshConversation();
   });
  }},audio);
 }catch{toast('Chưa mở được việc này. Kiểm tra mạng rồi thử lại nhé.','error');}
 finally{helping=false;}
}
const helpToken=(w,a)=>[state.active,w.id,state.rev,actionKey(a)].join('|');
function drawPortrait(){
 const w=currentSpeaker(),canvas=dialog.querySelector('.folk-talk canvas');
 if(!w||!canvas)return;
 const c=canvas.getContext('2d'),period=scene.period,sheet=residentSheet(state.race,state.era),strides=periodSheet(state.race);
 const pose={id:w.id,role:w.role,time:0,phase:0,period,motif:scene.motif,activity:eraActivity(period,w.role,scene.motif),beat:.25,...visiblePose(w),dx:1,dy:0};
 canvas.setAttribute('aria-label',pose.walking?'Đang đi':activityNames[pose.activity]);
 function paint(){
  if(!canvas.isConnected)return;
  c.clearRect(0,0,144,144);c.imageSmoothingEnabled=false;
  paintResident(c,pose,63,133,227,sheet,strides);
  paintActivity(c,pose,63,133,residentHeight(w.role,227));
 }
 paint();for(const img of [sheet,strides])if(!img.complete)img.addEventListener('load',paint,{once:true});
}
function assistSpeaker(token){
 const w=currentSpeaker();if(!w)return show('villagers');
 const a=encounter(state,w).action;if(!a||helpToken(w,a)!==token)return renderDialog();
 if(a.op==='learn'){show('learn');return;}
 if(a.op==='place'){close();scene.cx=w.job.x;scene.cy=w.job.y;tileClick({x:w.job.x,y:w.job.y});return;}
 const planet=state.active,person=conversation;
 transact(s=>s.active===planet?helpResident(s,w,actionKey(a)):'Em hãy gặp lại cư dân ở làng hiện tại.',r=>{
  if(layer!=='resident'||conversation!==person)return;
  const replies={barter:'Cân vừa khít. Ba giỏ rau đã đổi thành một kiện dụng cụ trong kho!',expedition:'Cờ lên rồi! Mười hai kiện hàng của làng mình đã ghi vào sổ chuyến chung.',practice:'Hai bộ học liệu vừa đóng xong. Em sờ thử xem, gáy sách vẫn còn thơm mùi giấy!',sow:'Tớ cắm que đánh dấu ở đầu luống rồi. Khi lá xòe kín đất, mình ra hái nhé!',harvest:'Giỏ đã ở trong kho. Tối nay bếp chung có rau tươi rồi!',order:'Ba bộ học liệu đã giao tận nơi. Nhìn dấu mực trên ngón tay tớ này!',cargo:'Đã đánh dấu phần mình góp trong sổ dự án. Cảm ơn bạn cùng khuân!',serve:'Xong chuyến rồi! Mình vừa giao '+(r?.sent||0)+' '+goods[identity(w).kind].use+'.'};
  conversation.served=!!r?.receipt;conversation.reply=replies[a.op];refreshConversation();
 });
}
let cartSelected=-1;
function approachMam(opener){
 if(!dialog.open&&!plan&&state.active==='earth'&&trip(state).stage==='intro'&&focusMam(scene,opener))return;
 openCart();
}
function openCart(){
 if(scene?.mamScene&&state.active==='earth'&&trip(state).stage==='intro'){
  scene.mamScene.answered=true;
  // Acknowledge only the direct visit. The map cue never advances a trip.
  scene.mamScene.answerOnClose=true;
 }
 cartSelected=-1;show('cart');
}
function actOnCart(encoded){
 const [planet,revision,op,value]=encoded.split('|');
 if(op==='place'&&value.startsWith('-1,')){toast('Em chọn một giỏ trước nhé.');return;}
 const before=trip(state);
 transact(s=>cartMove(s,planet,Number(revision),op,value),()=>{
  if(layer!=='cart')return;
  const after=trip(state);
  if(op==='place'||op==='replay')cartSelected=-1;
  const travelling=planet==='earth'&&op==='push'&&after.steps>before.steps;
  if(before.task==='message'&&op==='check'){
   if(after.task)renderDialog('letter');else show('cart','letter');
   dialog.querySelector('.mail-note')?.focus({preventScroll:true});
   dialog.querySelector('.panel-body').scrollTop=0;
   sound(after.task?'wood':'festival');
   return;
  }
  if(op==='mail-close'||travelling||after.stage!==before.stage||after.task!==before.task)show('cart',travelling?before.steps:undefined);
  else renderDialog(op==='walk'?'walk':undefined);
  if(op==='walk'){
   dialog.querySelector('.sign-walk')?.classList.add('travelling');
   dialog.querySelector('.sign-note')?.focus();
  }
  if(op==='guest'||op==='remap'||op==='inspect'||op==='talk'||(op==='ask'&&after.talk?.answered))dialog.querySelector('.sign-letter')?.focus();
  if(inWorkshop(after)){
   if(op==='new-pair')dialog.querySelector('.wood-picks button')?.focus();
   if(['saw','flip','recut'].includes(op))dialog.querySelector('.wood-result')?.focus();
  }
  if(after.task==='shelf'&&(op==='slide'||(op==='mark'&&after.pieces[2]===2))){
   dialog.querySelector('.measure-keys button, .yard-wedges button')?.focus();
  }
  if(op==='remove'&&after.task==='order'){
   const cups=dialog.querySelectorAll('.cup-bag [data-act]');
   (cups[Number(value)*2]||cups[cups.length-2]||dialog.querySelector('.cup-pair button'))?.focus();
  }
  if(op==='remove'&&after.task==='message')dialog.querySelector('.mail-bank button')?.focus();
  if(travelling)return;
  if(op==='guess')dialog.querySelector('[data-cart-basket]')?.focus();
  if(planet==='earth'&&['promise','keep','dish','supper'].includes(op)){
   if(op==='supper')sound(after.supper==='shared'?'festival':'wood');
   dialog.querySelector('.panel-body').scrollTop=0;
   const note=dialog.querySelector('.supper');
   if(note&&['keep','supper'].includes(op))note.focus();
   else (dialog.querySelector('.meal-promise button')||dialog.querySelector('h2'))?.focus({preventScroll:true});
  }
  if(op==='place'){
   const level=after.slots.every(Boolean)&&tilt(state,after)===0;
   sound(planet==='earth'?(level?'wood-level':'wood'):(level?'balanced':'basket'));
  }
  else if((op==='push'&&after.steps>before.steps)||op==='piece')sound('good');
  if(!before.delivered&&after.delivered)sound('festival');
 });
}
function economyAction(value,change){
 const [planet,...args]=value.split('/');
 transact(s=>s.active===planet?change(s,...args):'Em hãy mở lại làng.',()=>show('economy'));
}
function economyPanel(){
 clearTimeout(cropTimer);
 const growing=activeVillage(state).crop;
 if(growing&&cropStage(activeVillage(state))<3){
  const delay=20000-Math.max(0,Date.now()-growing.at)%20000;
  cropTimer=setTimeout(()=>{if(dialog?.open&&layer==='economy')renderDialog();},delay+50);
 }
 const f=forecast(state),v=activeVillage(state),r=v.service;
 const stage=currentStage(state),period=stage.period,guide=community(state);
 return {title:'Sinh hoạt & kinh tế',glyph:'market',style:'wide town-economy',body:`
 ${scene.receipt?button('shift-report','Xem lại ca thứ '+scene.receipt.number,'button secondary'):''}
 ${shiftPlanner(state,f,shiftChoice,type=>getBuildName(type,state.race),button)}
 ${f.idle.length?`<details><summary>${f.idle.length} công trình thiếu lối đi</summary><p>${f.idle.map(b=>getBuildName(b.type,state.race)+' ('+b.x+', '+b.y+')').join(' · ')}</p></details>`:''}
 ${r?`<div class="service-results"><strong>Đã phục vụ qua ${r.runs} ca</strong><p>${Object.entries(goods).map(([k,g])=>r.served[k]+' '+g.use).join(' · ')}</p>${button('see-service','Ghé sân chung','button secondary')}</div>`:''}
 ${button('stall-open','Mở sạp hàng của em','button primary')}${button('commons','Xem bếp bánh và đơn xay bột','button secondary')}
 <header class="era-banner"><img src="${modelSrc('school',villageStyle(state))}" alt=""><div><small>${stage.name}</small><h3>${stage.invention||guide.activity}</h3><p>${stage.benefit||guide.economy}</p></div></header>
 ${projectBoard(state,button)}<section class="shift-status"><h3>Luống rau của làng</h3><p>${['Đất đã xới. Gieo một luống rau để bổ sung thực phẩm cho phiên chợ.','Hạt đang nảy mầm.','Rau non đã lên lá.','Rau đang lớn.','Rau đã đủ lớn. Thu hoạch được '+harvestSize(v)+' giỏ thực phẩm.'][cropStage(v)+1]}</p>${cropStage(v)<0?button('crop','Gieo rau','button primary','sow'):cropStage(v)===3?button('crop','Thu '+harvestSize(v)+' giỏ rau','button primary','harvest'):button('economy','Xem lại luống rau','button secondary')}<small>Một vụ kéo dài một phút. Rau chín chờ em thu hoạch.</small></section>
 <section class="shift-status"><strong>Quầy đổi hàng của cư dân</strong><p>Người làm vườn mang 3 giỏ thực phẩm đến chợ. Người thợ nhận rau và gửi lại 1 kiện dụng cụ.</p>${Object.values(v.buildings).some(b=>b.type==='market')?button('barter','Đổi 3 giỏ lấy 1 kiện','button secondary'):button('build-pick','Xem vị trí xây chợ','button secondary','market')}</section>
 ${v.planet==='earth'&&scene.woodTrail?.length?button('wild-view','Theo dấu hoẵng ở bìa rừng','button secondary'):''}
 <details class="town-record"><summary>Hành trình qua 12 thời kỳ</summary><p>${guide.society} ${guide.culture}</p>${button('development','Xem dòng thời gian và hoạt động','button secondary')}${milestone()}</details>
 <section class="shift-status"><strong>Thưởng học tập của làng</strong><p>${Object.entries(bonusRates(state)).map(([k,n])=>'+'+n+'% '+CURRENCIES[k]).join(' · ')}</p><small>Phần thưởng lẻ được cộng dồn cho lần nhận tiếp theo.</small></section>
 <p>Một ngày trong làng kéo dài 20 phút, mỗi mùa gồm 4 ngày. Ánh sáng và thời tiết tự chuyển dần trong một phút.</p>`};
}
function projectAdvice(){
 const type=activeVillage(state).planned;
 if(!type||!Object.hasOwn(BUILDINGS,type))return null;
 const cost=getCost(type),missing=subjects.filter(k=>cost[k]>state.wallet[k]);
 const name=getBuildName(type,state.race);
 if(!missing.length)return [name+' đã đủ vật liệu. Chọn một ô để xem đường đi trước khi xây.','Đặt '+name,'build-pick',type];
 const k=missing[0];
 return [name+' còn thiếu '+missing.map(k=>(cost[k]-state.wallet[k])+' '+CURRENCIES[k]).join(', ')+'.','Luyện '+SUBJECTS[k].name,'study-subject',k];
}
// The build tray: pictures in a row under the map, details for the one touched.
let buildSeen='';
const buildList=()=>Object.entries(BUILDINGS).filter(([,b])=>filter==='all'||(filter==='ready'?b.era<=state.era:b.role===filter));
function buildDetail(){
 const k=buildSeen,b=BUILDINGS[k],race=RACES[state.race],name=getBuildName(k,state.race);
 const cost=getCost(k),short=subjects.filter(s=>(cost[s]||0)>state.wallet[s]);
 const action=b.era>state.era?`<span class="lock-label">${icon('lock')} ${ERAS[b.era]}</span>`:
  short.length?button('study-subject','Thiếu '+number(cost[short[0]]-state.wallet[short[0]])+' '+CURRENCIES[short[0]]+' · Luyện '+SUBJECTS[short[0]].name,'button secondary',short[0])+button('build-pick','Chọn chỗ trước','text-button',k):
  button('build-pick','Đặt lên bản đồ','button primary',k);
 return `<div><strong>${name}</strong></div><div class="tray-go">${action}</div><p>${race.special===k?race.feature:b.description} <small>${contribution({type:k,level:1},state.race)}</small></p>`;
}
function seeBuilding(k){
 if(!Object.hasOwn(BUILDINGS,k))return;
 buildSeen=k;
 for(const el of dialog.querySelectorAll('.tray-item'))el.setAttribute('aria-pressed',String(el.dataset.value===k));
 dialog.querySelector('.tray-detail').innerHTML=buildDetail();
}
function buildPanel(){
 const period=periodIndex(state),options=buildList(),advice=projectAdvice();
 if(!options.some(([k])=>k===buildSeen))buildSeen=options[0][0];
 const categories=[['all','Tất cả'],['ready','Đã mở'],['Học tập','Học tập'],['Đi lại','Đi lại'],['Trồng trọt','Trồng trọt']];
 return {title:'Xây dựng',glyph:'hammer',style:'wide build-tray',body:`
  <div class="tray-tabs filters">${categories.map(([k,v])=>`<button type="button" data-act="filter" data-value="${k}" class="choice filter${filter===k?' active':''}"${selected(filter===k)}>${v}</button>`).join('')}</div>
  <div class="tray-row" role="group" aria-label="Công trình">${options.map(([k,b])=>{
   const locked=b.era>state.era,poor=!locked&&!canAfford(state.wallet,getCost(k));
   const art=['path','bridge'].includes(k)?`<img alt="" src="${buildingSrc(k,Math.max(state.era,b.era),period)}">`:`<canvas width="192" height="240" data-structure="${k}" aria-hidden="true"></canvas>`;
   return `<button type="button" class="tray-item${locked?' locked':poor?' poor':''}" data-act="build-see" data-value="${k}" aria-pressed="${k===buildSeen}"><span class="tray-art">${art}${locked?icon('lock'):''}</span><strong>${getBuildName(k,state.race)}</strong>${locked?'<small>Chưa mở</small>':price(getCost(k))}</button>`;}).join('')}</div>
  <section class="tray-detail" aria-live="polite">${buildDetail()}</section>
  <div class="tray-more">${advice?button(advice[2],'Đã ghim: '+advice[1],'button secondary',advice[3]):''}${button('economy',icon('market')+' Sinh hoạt & kinh tế','button secondary')}${groveInvite(state,button)}</div>`};
}
function stopWorkVisit(){
 if(!scene?.visit)return;
 scene.visit=null;scene.residentId=null;
}
function beginWorkVisit(){
 if(!picked)return;
 const v=activeVillage(state),b=v.buildings[key(picked.x,picked.y)];
 if(!b)return;
 const w=workVisit(v,b,scene.walkers,state.race);
 if(!w){toast(BUILDINGS[b.type].infra?'Chưa có chuyến đi thường ngày qua ô này.':'Chưa có đường đi phù hợp giữa nhà ở và nơi làm việc.');return;}
 const time=scene.clock||0;
 scene.visit={walker:w,start:time,atWork:scene.reduce};
 scene.residentId=120;
 renderCallout();
}
function centreTrace(){
 const w=scene.watch;
 if(!w)return;
 const {x,y}=w.site,offset=scene.tile(x,y).height*.4;
 scene.cx=x-offset;scene.cy=y-offset;scene.zoom=1.65;
 scene.canvas.focus({preventScroll:true});
}
function followTrace(index){
 const site=scene.traces[index];
 if(!site||busy)return;
 close();stopWorkVisit();picked=null;scene.residentId=null;
 scene.watch={site,index};
 renderCallout();centreTrace();
}
function inspectTrace(){
 const w=scene.watch;
 if(!w||busy)return;
 if(w.site.found){show('nature');return;}
 centreTrace();
 const request={planet:state.active,rev:state.rev,index:w.index,x:w.site.x,y:w.site.y};
 transact(s=>observe(s,request),()=>{
  if(scene.watch!==w)return;
  sound('good');announce.textContent='Đã ghi '+w.site.name+' vào sổ tay thiên nhiên.';
  scene.canvas.focus({preventScroll:true});
 });
}
let compactPlot=false;
function renderCallout(){
 if(scene.production?.replay)scene.production=null;
 const el=document.querySelector('#build-callout'),v=activeVillage(state),existing=picked?v.buildings[key(picked.x,picked.y)]:null;
 scene.selected=picked;scene.placement=!!plan;scene.preview=null;
 if(scene.watch){
  const w=scene.watch;
  w.site=scene.traces[w.index];w.weather=null;
  el.innerHTML=watchCard(w.site,button,round,!state.seedIslands?.includes(state.active));
  w.note=el.querySelector('.animal-note');
  if(w.preview&&w.site.found)el.querySelector('select').value=w.preview;
  announce.textContent=w.site.found?w.site.name:w.site.clue+' Nhấn Enter để quan sát.';
  highlightDock();return;
 }
 if(plan){scene.car=scene.ride=null;renderPlan(el,v);highlightDock();return;}
 if(picked||scene.car&&!scene.fleet?.includes(scene.car))scene.car=scene.ride=null;
 if(scene.car){renderVehicle(el);highlightDock();return;}
 if(scene.visit?.follow){
  const visit=scene.visit;
  visit.lastPlan=null;
  el.innerHTML=`<section class="build-inspector route-watch" aria-label="Theo chân cư dân">
   <header><strong data-day>${visit.name}</strong>${round('visit-stop','close','Dừng theo dõi')}</header>
   <b data-day></b><p data-day></p><small data-day></small>
   <label>Xem buổi<select id="day-preview">${[['','Giờ làng'],['sun','Sáng'],['noon','Trưa'],['sunset','Chiều'],['night','Tối']].map(([id,title])=>`<option value="${id}" ${visit.preview===id?'selected':''}>${title}</option>`).join('')}</select></label>
   </section>`;
  highlightDock();return;
 }
 if(existing){
  const taskAt={garden:'water',school:'shelf',plaza:'portions',market:'order',hall:'order',library:'sign',house:'message'}[existing.type];
  const journey=trip(state);
  const b=BUILDINGS[existing.type],cap=capacity(existing,state.race),available=upgrades(existing);
  el.innerHTML=`<section class="build-inspector"><header><span class="tile-icon ${existing.type}">${icon(b.icon)}</span><div><h2>${getBuildName(existing.type,state.race)}</h2><p>Cấp ${existing.level}${existing.ornament&&existing.ornament!=='none'?' · '+ornaments[existing.ornament]:''}</p></div>${round('cancel-build','close','Đóng chi tiết')}</header>
   ${buildProgress(existing)<1?`<section class="site-clock"><strong>Nhật trình thi công</strong><progress max="100" value="${Math.round(buildProgress(existing)*100)}" data-build-clock="${key(existing.x,existing.y)}"></progress><small>Đang chuẩn bị</small></section>`:''}
   ${existing.type==='garden'&&!existing.starter?button('grove','So sánh phần ăn','button primary'):''}
   ${!b.infra?button('room','Vào trong','button secondary'):''}
   ${!b.infra?button('plan-edit',existing.starter?'Xoay và trang trí':'Di chuyển, xoay và trang trí','button secondary',key(existing.x,existing.y)):''}
   ${existing.starter&&['school','garden','plaza'].includes(existing.type)?button('kite','Diều đón bạn','button secondary'):''}
   ${journey.delivered&&taskAt?button('cart-work',cartActivities[taskAt],'button secondary',taskAt):''}${journey.delivered&&existing.type==='plaza'&&journey.dish>=0?'<p>Hôm nay bếp nấu '+dishes[journey.dish]+'.</p>':''}
   ${existing.type==='house'&&journey.card?'<p>Bưu thiếp treo trước cửa · '+loads[journey.card]+'</p>':''}
   ${existing.type==='school'&&journey.sign===1?'<p>Biển em viết · Qua nhà mái xanh, rẽ ở cây bàng.</p>':''}
   ${existing.type==='garden'&&existing.starter?button('field-go','Vào khu vườn gọi bướm','button primary','garden'):''}<p>${b.description}</p><p class="work-yield">${contribution(existing,state.race,available)}</p>${scene.visit?`<div class="work-visit"><p id="work-caption" role="status">${scene.visit.atWork?'Đến nơi làm việc':'Cư dân rời nhà đến '+getBuildName(scene.visit.walker.job.type,state.race)+'.'}</p>${button('visit-arrive','Xem lúc đến nơi','button secondary')}${button('visit-stop','Dừng theo dõi','text-button')}</div>`:button('visit-work','Theo chân cư dân','button secondary')}${button('economy','Xem ca làm việc','text-button')}
   ${available?`${price(getCost(existing.type,existing.level+1))}<p>${walletGap(state,getCost(existing.type,existing.level+1))}</p><p>${upgradeRequirement(state,existing)}</p>${existing.type==='garden'?'<p>Sau nâng cấp, mỗi vụ có thể thu '+(existing.level+2)+' giỏ rau.</p>':''}
   ${button('pin-upgrade','Hẹn buổi sau','text-button',key(existing.x,existing.y))}
   ${existing.type==='school'&&existing.level===2?button('upgrade','Lớp trồng trọt','button secondary','food')+button('upgrade','Lớp chế tạo','button secondary','craft'):button('upgrade',existing.type==='school'?'Mở góc đọc':'Nâng lên cấp '+(existing.level+1),'button primary')}`:''}</section>`;
 }else el.innerHTML='';
 if(el.firstElementChild){
  const card=el.firstElementChild;
  card.classList.toggle('compact-plot',compactPlot);
  card.querySelector('header').insertAdjacentHTML('afterend',`<button class="plot-toggle" type="button" data-act="toggle-plot" aria-expanded="${!compactPlot}">${compactPlot?'Xem chi tiết':'Thu gọn bảng'}</button>`);
 }
 highlightDock();
}
function renderVehicle(el){
 const c=scene.car,kind=vehicles[c.kind],riding=scene.ride===c;
 el.innerHTML=`<section class="build-inspector vehicle-card" aria-label="${kind.name}"><header><div><h2>${kind.name}</h2><p>${kind.tale?'Xe tưởng tượng':state.active==='earth'?periods[scene.period].name:PLANETS[state.active].name}</p></div>${round('car-close','close','Đóng')}</header>
  <p>${kind.fact}</p><div class="plan-row">${riding?button('car-off',kind.seat?'Xuống xe':'Thôi theo','button secondary'):button('car-ride',kind.seat?kind.water?'Lên thuyền':'Đi một vòng':'Đi theo xem','button primary')}</div></section>`;
 el.querySelector('header').prepend(vehiclePicture(c.kind));
}
const vehiclePicture=kind=>{const canvas=document.createElement('canvas'),art=vehicleArt(kind);canvas.width=160;canvas.height=120;canvas.setAttribute('aria-hidden','true');canvas.getContext('2d').drawImage(art,0,0,160,120);return canvas;};
function renderPlan(el,v){
 const {type,source,gate,ornament}=plan,old=v.buildings[source],def=BUILDINGS[type];
 const sides=['Dưới phải','Dưới trái','Trên trái','Trên phải'];
 const gates=sides.map((_,i)=>sides[(i+Math.round(scene.yaw/(Math.PI/2)))%4]);
 const draft=previewPlan(state,plan,picked),buy=getCost(type),enough=!!old||canAfford(state.wallet,buy);
 scene.setPlanPreview(draft,old);
 const location=picked?'('+key(picked.x,picked.y)+')':'Chọn ô';
 const action=!old?'Xây tại đây':picked&&source===key(picked.x,picked.y)?'Lưu thay đổi':'Chuyển tới đây';
 const hint=old?.starter?'Giữ vị trí đầu làng':old?'Chạm ô khác để di chuyển':'Xây mới';
 const status=draft.error||(draft.route?.length?'Có đường đi · '+draft.route.length+' ô':'')||
  (def.infra?'Có thể đặt tại đây.':'Chưa có đường đi tới đây.');
 const focus=el.contains(document.activeElement)?document.activeElement.dataset.act:null;
 el.innerHTML=`<section class="build-inspector planner" aria-label="Quy hoạch công trình">
  <header><span class="tile-icon ${type}">${icon(def.icon)}</span>
   <div><h2>${getBuildName(type,state.race)}</h2><p>${hint}</p></div>
   ${old?.starter?'':button('coordinates',location,'plan-coord')}
  </header>
  ${old?'':`<div class="plan-price">${price(buy)}${button('pin-project','Ghim mục tiêu','text-button',type)}</div>`}
  ${def.infra?'':`<div class="plan-row">
    ${type==='plaza'?button('plan-flip','Đổi hướng','plan-turn'):`<label>Xoay lối vào<select id="plan-gate"><option value="">Tự động</option>${gates.map((side,i)=>`<option value="${i}" ${gate===i?'selected':''}>${side}</option>`).join('')}</select></label>`}
    <label>Trang trí<select id="plan-ornament">${Object.entries(ornaments).map(([id,name])=>`<option value="${id}" ${ornament===id?'selected':''}>${name}</option>`).join('')}</select></label>
   </div>`}
  <p class="plan-status ${picked&&draft.error?'blocked':''}" role="status">${enough?status:walletGap(state,buy)}${!old&&type==='garden'&&enough&&!draft.error?' · Còn '+(state.wallet.math-buy.math)+' vàng và '+(state.wallet.vi-buy.vi)+' năng lượng':''}</p>
  <div class="plan-row">${button('cancel-build','Hủy','button secondary')}
   ${enough?`<button type="button" class="button primary" data-act="commit-build" ${draft.error||draft.unchanged?'disabled':''}>${action}</button>`:button('learn','Luyện tập','button primary')}
  </div>
 </section>`;
 if(focus)el.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true});
}
function cancelPlan(){
 scene.watch=null;stopWorkVisit();plan=null;picked=null;renderCallout();scene.canvas.focus({preventScroll:true});
}
function goToTile({x,y}){
 close();scene.cx=x;scene.cy=y;tileClick({x,y});
 (document.querySelector('#build-callout button:not(:disabled)')||scene.canvas).focus({preventScroll:true});
 const t=terrainAt(activeVillage(state),x,y),name=terrainWater(activeVillage(state),x,y)?'mặt nước':t.shore?'ven bờ':'đất';
 if(!plan&&!scene.watch)toast(`Đã chọn ô (${x}, ${y}) · ${name}.`);
}
function tileClick(tile){
 if(tile&&!plan&&!scene.watch&&!scene.visit&&!activeVillage(state).buildings[key(tile.x,tile.y)]){
  const index=scene.traces.findIndex(t=>t.x===tile.x&&t.y===tile.y);
  if(index>=0){followTrace(index);return;}
 }
 scene.watch=null;
 if(plan&&(busy||activeVillage(state).buildings[plan.source]?.starter))return;
 compactPlot=false;
 stopWorkVisit();
 scene.car=scene.ride=null;
 picked=tile;
 renderCallout();
}
function artBand(story,kicker,title,small=false){
 return `<div class="story-art${small?' small':''}" style="--art:url('${story.art}')"><div><span>${kicker}</span><h3>${title}</h3></div></div>`;
}
function storyTrack(story){
 const {progress,n}=story.task;
 return `<div class="story-track" aria-label="${progress} trên ${n} câu đúng"><span class="stamps" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i class="${i<progress?'filled':''}">${icon(i<progress?'check':['spark','leaf','planet'][story.episode])}</i>`).join('')}</span><strong>${progress} / ${n} câu đúng</strong></div>`;
}
function storyCard(story){
 if(story.episode===1&&field(state).garden<4&&!story.task.done)return '<section class="field-hub" style="--field-art:url(./assets/field-garden.webp)"><h3>Khu vườn gọi bướm</h3>'+button('field-go','Gặp người làm vườn','button primary','garden')+'</section>';
 const {task}=story;
 return `<article class="letter">${artBand(story,story.book.title+' · Chặng '+(story.part+1)+' / 3',story.name)}
 <div class="letter-body"><p class="speaker">${story.who} nhắn em</p><p class="dialogue">“${story.line}”</p>
 <div class="letter-footer">${storyTrack(story)}${task.done?button('claim','Hoàn thành và nhận thưởng','button primary',task.id):button('story-start',task.progress?'Tiếp tục giúp '+story.who[0].toLocaleLowerCase('vi')+story.who.slice(1):story.verb,'button primary')}</div></div></article>`;
}
function lanternDigits(value,editable=true){
 if(editable&&value)return [...value].map((d,i)=>`<button type="button" data-act="edit-lamp" data-value="${i}" aria-pressed="false" aria-label="Sửa số ${escape(d)} ở vị trí ${i+1}">${escape(d)}</button>`).join('');
 return [...(value||'·')].map(d=>'<b>'+escape(d)+'</b>').join('');
}
// The village only needs a summary. The games arrive when the fair opens.
function syncFest(){
 const stars=readStars(),fest=state.fest||{};
 scene.riverLights=stars.river||0;
 scene.fest=state.active===state.origin?{games:visited(stars).map(g=>g.subject),nights:fest.nights?.length||0,
  troupes:fest.lineup?.map(troupe)}:null;
 const n=giftsDue(state,stars).length,badge=document.querySelector('.fest-invite');
 if(!badge)return;
 badge.querySelector('b')?.remove();
 if(n)badge.insertAdjacentHTML('beforeend','<b aria-label="'+n+' phần quà">'+n+'</b>');
}
let fairLoading;
const fairCode=()=>fairLoading??=import('./fest-hub.js').catch(e=>{fairLoading=null;throw e;});
// Stars belong to this device, the exam belongs to the village: hand over the new ones.
async function noteFair(){
 syncFest();
 const stars=readStars();
 if(mode!=='game'||!starsPending(state,stars))return;
 const need=nextExam(state);let out;
 await transact(s=>out=noteStars(s,stars));
 const won=out&&need?subjects.filter(k=>out.add[k]&&need.lessons[k]):[];
 if(won.length)toast('Sao mới tính cho '+'kỳ '+inline(need.name)+': +'+won.map(k=>out.add[k]+' '+SUBJECTS[k].name).join(', ')+'.','success');
}
async function openFair(){
 if(document.querySelector('dialog.ft'))return;
 let hub;
 try{hub=await fairCode();}
 catch{toast('Chưa tải được Đại hội. Kiểm tra mạng rồi thử lại nhé.','error');return;}
 if(document.querySelector('dialog.ft')||dialog?.open)return;
 const inside=mode==='game';
 if(inside){(await import('./fest-games.js')).countStars();await noteFair();if(document.querySelector('dialog.ft')||dialog?.open)return;}
 hub.openFest({audio,scene:inside?scene:null,village:!inside?null:{
  state:()=>state,
  refresh:()=>noteFair(),
  claim:(stars,ok,fail)=>{let out;transact(s=>out=claimGifts(s,stars),()=>ok(out)).then(()=>{if(!out?.gifts)fail();});},
  show:showMarch,size:fairSize(state),march:isOpen(state,'march')
 }});
}
async function playFest(id){
 let code;
 try{code=await import('./fest-games.js');}
 catch{toast('Chưa tải được trò chơi. Kiểm tra mạng rồi thử lại nhé.','error');return;}
 if(!Object.hasOwn(gameById,id)||document.querySelector('dialog.from-fest'))return;
 code.countStars();if(mode==='game')await noteFair();
 const resume=async()=>{
  code.countStars();if(mode!=='game')return;
  await noteFair();
  if(dialog.open){scene.paused=true;scene.eventsPaused=true;renderDialog();dialog.querySelector('[data-act="play-fest"][data-value="'+id+'"]')?.focus({preventScroll:true});}
 };
 code.play(id,audio,mode==='game'?scene:null,resume);
}
const festCard=(g,stars)=>button('play-fest','<img alt="" src="./assets/fest/'+g.id+'.webp" width="320" height="200"><span>'+g.name+'<small>'+subjectNames[g.subject]+' · '+g.skill+' ·\u00a0★\u00a0'+(stars[g.id]||0)+'/'+g.max+'</small></span>','fest-row',g.id);
function festPicks(need){
 const stars=readStars(),wanted=g=>Number(!need?.lessons[g.subject]);
 return '<section class="fest-picks"><h3 class="journal-subhead">Hôm nay chơi gì?</h3>'+todayPicks(stars,undefined,openGames(stars,false,fairSize(state))).sort((a,b)=>wanted(a)-wanted(b)).map(g=>festCard(g,stars)).join('')+
  button('fest-from-study',item(5)+'<span>Đại hội làng<small>'+openGames(stars,false,fairSize(state)).length+' trò đã mở · ★ '+totalStars(stars)+'</small></span>','hl-entry')+'</section>';
}
// The chosen troupes walk the child's own village. Camera, sky and map
// events all return to where they were.
let endMarch;
function showHome(){
 const guild=guestsOf(state).find(id=>guilds[id]),race=RACES[state.race],num=c=>parseInt(c.slice(1),16);
 close();showMarch(0,['co','basung','mam',guild||'qua'],[0,0],{robe:true,rider:{skin:num(race.skin),hair:num(race.hair)}});
}
function showMarch(night,lineup,[each,left],homecoming=null){
 endMarch?.();
 const plaza=festRoute(scene);
 if(!plaza){toast('Sân làng chưa có chỗ cho đoàn rước.','error');return;}
 leaveMam(scene,true);if(scene.visit)stopWorkVisit();
 picked=null;scene.selected=null;renderCallout();
 const main=document.querySelector('main.game'),before={cx:scene.cx,cy:scene.cy,zoom:scene.zoom,sky:scene.skyPreset,events:scene.eventsPaused};
 const troupes=lineup.map(troupe),began=performance.now();
 scene.skyPreset=homecoming?'sun':'night';scene.eventsPaused=true;
 scene.march={troupes,home:homecoming,show:true,start:scene.clock||0,extra:left,fire:null,part:0};
 if(scene.reduce)scene.march.at=0;
 main.classList.add('show-on');
 const bar=document.createElement('section');
 bar.className='show-bar';bar.setAttribute('aria-label','Đêm rước làng');
 bar.innerHTML='<p role="status" tabindex="-1"></p><div></div>';
 main.append(bar);
 const line=bar.querySelector('p'),row=bar.querySelector('div');
 const total=Math.max(16,4.5*troupes.length)*1000,lines=homecoming?['Loa loa! Tân khoa về làng!',escape(dinoName(state))+' đi giữa đường, chở Trạng nguyên trên lưng.','Trống của Mầm giục cả xóm chạy ra xem.','Bà con mang quà mừng ra tận cổng.']:troupes.map((t,i)=>(i?'Tiếp theo là ':'Mở đầu là ')+t.name+(i?'!':', mang '+each+' ngọn đèn!'));
 let timer,part=-1,done=false;
 function stop(){
  clearInterval(timer);endMarch=null;
  scene.march=null;scene.skyPreset=before.sky;scene.eventsPaused=before.events;
  Object.assign(scene,{cx:before.cx,cy:before.cy,zoom:before.zoom});
  main.classList.remove('show-on');bar.remove();
  syncFest();
 }
 function finish(){
  if(done)return;
  done=true;clearInterval(timer);
  if(scene.march)scene.march.fire=performance.now();
  sound('festival');
  let prize;
  if(homecoming){
   const closing=()=>{line.textContent='Vinh quy bái tổ! Từ học trò, em đã thành Trạng nguyên của làng mình.';line.focus({preventScroll:true});};
   if(roadOf(state).home)closing();else transact(s=>comeHome(s),closing);
   row.innerHTML='<button type="button" class="go">Về làng</button>';
   row.firstChild.onclick=()=>{stop();scene.canvas.focus({preventScroll:true});};
   return;
  }
  transact(s=>prize=finishNight(s,night,lineup),()=>{
   line.textContent=(prize.gold?'Cả làng mở hội! Em nhận '+prize.gold+' vàng.':'Cả làng mở hội!')+(left?' '+left+' đèn dư đã treo lên cây nêu.':'')+' Tối nào các đoàn cũng dạo quanh sân.';
   line.focus({preventScroll:true});
  }).then(()=>{if(!prize)line.textContent='Đoàn rước đã về. Lần này chưa lưu được, em mở lại Đại hội nhé.';});
  row.innerHTML='<button type="button" class="go">Về làng</button><button type="button">Đêm hội khác</button>';
  const [home,more]=row.children;
  home.onclick=()=>{stop();scene.canvas.focus({preventScroll:true});};
  more.onclick=()=>{stop();openFair();};
 }
 function tick(){
  const t=performance.now()-began,k=Math.min(lines.length-1,Math.floor(t/total*lines.length));
  if(k!==part){part=k;if(scene.march)scene.march.part=k;line.textContent=lines[k];sound(k%2?'wood':'cheer');if(scene.march&&scene.reduce)scene.march.at=k*3;}
  if(t>=total)finish();
 }
 row.innerHTML='<button type="button">Tới màn pháo hoa</button>';
 row.firstChild.onclick=finish;
 endMarch=stop;tick();timer=setInterval(tick,250);
 line.focus({preventScroll:true});
}
const leadCard=study=>{const t=taskNow(state);return t&&!t.stop?taskCard(state,button,study):roadLead(state,button,study);};
function learningPanel(){
 const subject=learn.subject,sub=SUBJECTS[subject],story=villageStory(state);
 if(!sub){
  // Counting down to an exam only helps once that exam is the next thing to do.
  const need=storyOf(state).old||/^(huong|hoi|dinh)$/.test(taskNow(state)?.stop)?nextExam(state):null,left=k=>need?.lessons[k]||0;
  return {title:'Luyện tập',glyph:'book',style:'wide field-journal study-home',body:`${leadCard(true)}
  <h3 class="journal-subhead">Em muốn luyện môn nào?</h3><div class="study-routes">${subjects.map(k=>{
   const x=SUBJECTS[k];
   return button('study-subject',print(k)+'<span>'+x.name+'<small>'+x.currency+'</small>'+(need?'<b class="'+(left(k)?'':'done')+'">'+(left(k)?'Còn '+left(k)+' bài':'Đủ bài thi')+'</b>':'')+'</span>','study-route '+k+(left(k)?' wanted':''),k);
  }).join('')}</div>
  ${isOpen(state,'fest')?festPicks(need):''}
  ${button('explore',item(5)+'<span>Sổ khám phá<small>100 câu · 4 nhiệm vụ phụ</small></span>','hl-entry')}
  ${reviewList(state,button)}${isOpen(state,'tales')?storyCard(story):''}
  ${button('kite','Diều đón bạn · Giúp Vy ở điểm hẹn','button secondary')}`};
 }
 const q=learn.result?.q??questionFrom(state);
 if(!q)return {title:sub.name,body:button('next-question','Mở câu hỏi','button primary')};
 const chapter=storyAt(story.index-story.part+subjects.indexOf(subject)),inStory=isOpen(state,'tales')&&story.task.subject===subject;
 const promptText=inStory&&subject==='math'?workshopPrompt(q,story.episode):q.prompt;
 const done=learn.result?.correct===true,wrong=learn.result?.correct===false;
 const pending=state.pending;
 if(!done&&pending?.help==='worked'){
  return {title:'Đã học mẫu · '+q.skillName,glyph:sub.icon,body:`<div class="question">
   ${q.passage?'<blockquote>'+escape(q.passage)+'</blockquote>':''}<h3>${escape(promptText)}</h3>
   <strong>Lời giải</strong><p>${escape(q.explain)}</p><p>Em hãy vận dụng cách làm vào một câu mới cùng kỹ năng để nhận thưởng.</p>
   ${button('lesson-replace','Làm câu cùng kỹ năng','button primary')}</div>`};
 }
 const earned=done&&inStory&&learn.advanced;
 const claimReady=inStory&&story.task.done;
 const nextLesson=learn.skill?'':button('next-question',claimReady?'Luyện tiếp':'Tiếp tục',claimReady?'button secondary':'button primary');
 let guide='';
 if(done||wrong){
  const line=lineText(learn.reaction.id);
  const title=done?'Đúng rồi!':'Chưa đúng, thử lại nhé!';
  const detail=earned?'Đã chuẩn bị thêm một '+chapter.unit+'! ':'';
  guide=`<section class="feedback reaction ${done?'good':'try'}" tabindex="-1" aria-label="${title}${teuOn()?' '+escape(line):''}">
   <div class="reaction-strip"><span class="reaction-stage" aria-hidden="true">${teuOn()?actor('teu').replace('data-mouth','data-mood="'+(done?'vui':'ngac')+'" data-mouth'):mayorPortrait()}</span>
    <div class="reaction-speech"><small>${title}</small>${teuOn()?`<strong>${escape(line)}</strong>`:''}</div>${done&&teu.chain>1?`<b class="chain" aria-label="${teu.chain} câu đúng liền nhau">${teu.chain}</b>`:''}</div>
   <div class="reaction-detail"><p>${escape(detail+(done?q.explain:q.retry??fractionRetry(q)??'Em hãy đọc lại yêu cầu và kiểm tra phần em vừa chọn.'))}</p>${done?price({[subject]:learn.result.amount}):''}</div></section>`;
 }
 if(!done&&pending?.usedHint){
  guide+=`<div class="feedback try" role="status"><strong>Gợi ý</strong><p>${escape(q.hint)}</p></div>`;
 }
 let helpAction=button('hint','Gợi ý miễn phí','button secondary');
 if(!done&&pending?.usedHint){
  helpAction='';
  if(!pending.help)helpAction=button('lesson-step','Cùng làm bước đầu','button secondary');
  if(pending.help==='step'){
   const step=guidedStep(q);
   guide+=`<section class="feedback"><strong>Cùng làm bước đầu</strong><p>${escape(step.prompt)}</p>
    <div class="actions">${step.options.map((v,i)=>button('lesson-try',escape(v),'button secondary',i)).join('')}</div></section>`;
  }
  if(pending.help==='ready'){
   guide+='<p role="status">Em đã làm đúng bước đầu. Giờ em hãy thử lại câu chính.</p>';
   helpAction=button('lesson-solution','Xem lời giải và đổi câu nhận thưởng','text-button');
  }
 }
 const kind=learn.choice?'choice':challenge(q);
 const model=subject==='math'?mathModel(q,learn.modelValue):'';
 const difficulty=q.difficulty??'standard';
 const automatic=!state.difficultyBySubject?.[subject];
 const payout=done?learn.result.amount:rewardQuote(state,subject,answerReward(sub.award,difficulty)).amount;
 const reference=bookReference(q.skill,q.prompt);
 const levelPicker=`<label class="skill-control"><span>Mức bài</span><select id="study-difficulty"><option value="adaptive">Tự động</option><option value="standard"${!automatic&&difficulty==='standard'?' selected':''}>Cơ bản</option><option value="advanced"${!automatic&&difficulty==='advanced'?' selected':''}>Nâng cao</option></select></label>`;
 const skills=`<label class="skill-control"><span>Kỹ năng</span><select id="study-skill"><option value="">Luân phiên theo tiến trình</option>${SKILLS[subject].map(s=>`<option value="${s.id}"${s.id===learn.skill?' selected':''}>${escape(s.name)}</option>`).join('')}</select></label>`;
 let passage=q.passage?escape(q.passage):'';
 if(kind==='extract'){
  passage=words(q.passage).map((word,i)=>`<button type="button" class="ink-word${learn.range&&i>=Math.min(...learn.range)&&i<=Math.max(...learn.range)?' marked':''}" data-act="extract" data-value="${i}" ${done?'disabled':''}>${escape(word)}</button>`).join(' ');
 }else if(subject==='vi'&&q.passage){
  passage=q.passage.split(/(\s+)/).map((word,i)=>word.trim()?`<button type="button" class="ink-word${learn.marks?.has(i)?' marked':''}" data-act="mark-word" data-value="${i}" aria-pressed="${learn.marks?.has(i)||false}">${escape(word)}</button>`:word).join('');
 }else if(subject==='en'&&q.passage?.includes('____')){
  passage=passage.replace('____',`<mark class="gap-fill">${escape(learn.chosen||'…')}</mark>`);
 }
 const tools=subject==='math'?button('scratch-toggle',learn.pad?'Gấp giấy nháp':'Mở giấy nháp','text-button'):kind==='extract'?'<strong>Bắt đom đóm tìm manh mối! Chạm từ đầu rồi chạm từ cuối của cụm làm bằng chứng.</strong>':subject==='vi'&&q.passage?'<span class="reading-tip">Chạm vào từ để đánh dấu khi đọc.</span>':
 subject==='en'&&q.passage&&window.speechSynthesis?button('listen','Nghe câu tiếng Anh','text-button'):'';
 let response;
 if(kind==='choice')response=` <div class="answers" role="group" aria-label="Phương án trả lời">${q.options.map((o,i)=>{
  const retry=!done&&learn.chosen===o&&(wrong||(q.skill==='vi-reading'||fractionCalculation(q.skill))&&pending?.wrongChoice===i);
  return `<button type="button" class="answer${learn.chosen===o?' active':''}${done&&o===q.answer?' correct':''}" aria-pressed="${learn.chosen===o}" ${retry?'aria-invalid="true" ':''}data-act="pick-answer" data-value="${i}"${done?' disabled':''}><span>${String.fromCharCode(65+i)}</span><strong>${escape(/^\d{4,}$/.test(o)?number(Number(o)).replaceAll('.',' '):o)}</strong>${retry?'<small>Thử lại</small>':''}</button>`;
 }).join('')}</div>`;
 else{
  const lock=done?' disabled':'';
  let controls;
  if(kind==='garden'){
   const count=Number(q.answer.split('/')[1]),filled=learn.planted??0;
   controls=`<strong>${q.difficulty==='advanced'?'Đánh dấu số ô còn trống':'Đánh dấu số ô đã trồng'}</strong><span>Chạm một ô để tô đến ô đó.</span><div class="garden-tiles">${Array.from({length:count},(_,i)=>`<button type="button" data-act="fill-garden" data-value="${i+1}" class="${i<filled?'planted':''}" aria-label="Tô ${i+1} trên ${count} ô"${lock}>${i<filled?'✿':'·'}</button>`).join('')}</div><output>${filled} / ${count}</output>`;
  }else if(kind==='number'){
   controls=`<strong>Dây đèn mật mã</strong>
    ${done?'':'<label>Gõ kết quả hoặc treo số. Chạm đèn để sửa.<input id="lesson-number" type="text" inputmode="numeric" enterkeyhint="done" autocomplete="off" maxlength="12" pattern="[0-9]*" value="'+escape(learn.chosen)+'" aria-describedby="number-error"></label><small id="number-error" role="status"></small>'}
    <div class="lantern-wire" aria-live="polite" aria-label="Số đã ghép">${lanternDigits(learn.chosen,!done)}</div><div class="digit-rack">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button type="button" data-act="hang-digit" data-value="${d}" aria-label="Treo số ${d}"${lock}>${d}</button>`).join('')}</div>${done?'':button('unhang','Gỡ đèn cuối','text-button')}`;
  }
  else if(kind==='pair'){
   const labels={'vi-noun':['Nơi chốn','Đồ vật'],'vi-adj':['Đặc điểm đồ vật','Phẩm chất người thợ'],'vi-verb':['Việc làm trước','Việc làm sau']}[q.skill];
   const slots=learn.baskets||[],active=learn.basket??0;
   controls='<strong>Gánh chữ ra chợ</strong><span>Chọn một giỏ, rồi chạm thẻ phù hợp để xếp vào. Em có thể thay thẻ trong giỏ.</span><div class="word-baskets">'+labels.map((label,i)=>`<button type="button" data-act="word-basket" data-value="${i}" aria-pressed="${active===i}"${lock}>🧺 ${label}<b>${escape(slots[i]||'…')}</b></button>`).join('')+'</div><div class="piece-bank">'+pieces(q,kind).map((t,i)=>`<button type="button" data-act="pack-word" data-value="${i}"${lock}>${escape(t)}</button>`).join('')+'</div>';
  }
  else{
   const titles={spell:'Phòng thu của làng · ráp chữ còn thiếu',tiles:subject==='en'?'Phòng thu của làng · ráp lời thoại':'Ghép thẻ thành đáp án',pair:'Ghép hai thẻ theo thứ tự',extract:'🔎 Manh mối em bắt được'};
   const bank=kind==='extract'?'':pieces(q,kind).map((t,i)=>`<button type="button" data-act="piece" data-value="${i}" ${done||learn.ids?.includes(i)?'disabled':''}>${escape(t)}</button>`).join('');
   controls=`<strong>${titles[kind]}</strong><div class="work-line"><output>${escape(learn.chosen||'…')}</output>${done?'':button('undo-piece',kind==='extract'?'Chọn lại':'Lùi một thẻ','text-button')}</div><div class="piece-bank">${bank}</div>${subject==='en'&&learn.chosen&&q.passage?.includes('____')&&window.speechSynthesis?button('listen',icon('play')+' Nghe thử câu vừa ráp','text-button'):''}`;
  }
  response=`<div class="workbench">${controls}${done?'':button('use-choices','Dùng trắc nghiệm','text-button')}</div>`;
 }
 return {title:sub.name+' · '+sub.level,glyph:sub.icon,style:'field-journal lesson '+subject,
 footer:done?'':`<div class="actions learn-actions">${helpAction}<button type="button" data-act="check-answer" class="button primary"${learn.chosen?'':' disabled'}>Kiểm tra</button></div>`,
 body:`
 ${learn.guide!==undefined?artBand(chapter,guideName(state.race,learn.guide)+' · '+sub.name,guides[learn.guide].title,true):artBand(chapter,chapter.who+' · '+(inStory?story.book.title:sub.name),chapter.activity,true)}
 <div class="lesson-content">${state.cup&&state.cup.marks.length<rounds&&!done?`<div class="cup-ribbon">${icon('flag')} Hội làng · Lượt ${state.cup.marks.length+1}/5 <b>${state.cup.marks.reduce((sum,n)=>sum+n,0)} điểm</b></div>`:''}${inStory?storyTrack(story):''}
 <details class="study-settings" ${learn.settingsOpen?'open':''}><summary>${icon('settings')} Môn, mức bài và kỹ năng</summary><div class="learn-toolbar">${button('choose-subject','Đổi môn','text-button')}${levelPicker}${skills}</div>${button('explore','Mở Sổ khám phá · 100 câu','button secondary')}
 ${reference?`<p class="book-page">Bài liên quan · ${escape(reference.label)}<br>${escape(reference.scope)}</p>`:''}
 <p>${automatic?'Đúng ngay hai lần liền cùng kỹ năng, em sẽ lên mức Nâng cao. Nếu em thử sai hoặc cần gợi ý, câu sau của kỹ năng đó sẽ ở mức Cơ bản.':'Em đang chọn một mức cho cả môn. Chọn Tự động để thay đổi mức theo từng kỹ năng.'}</p></details>
 <div class="lesson-bounty">${automatic?'Tự động · ':''}${difficulty==='advanced'?'Nâng cao (+50%)':'Cơ bản'} ${price({[subject]:payout})} · Làng +${bonusRates(state)[subject]}%</div>
 <div class="question"><span class="question-skill">${icon(sub.icon)} ${escape(q.skillName)}</span>
 ${passage?`<blockquote>${passage}</blockquote>`:''}<h3>${escape(promptText)}</h3>
 ${model?`<details class="model-case" ${learn.modelOpen?'open':''}><summary>Thử bằng mô hình</summary>${model}</details>`:''}
 ${tools?`<div class="lesson-tool">${tools}</div>`:''}
 ${subject==='math'&&learn.pad?`<div class="scratchpad"><canvas aria-label="Giấy nháp để vẽ hoặc viết phép tính"></canvas>${button('erase-pad','Xóa nét','text-button')}</div>`:''}
 ${response}</div>
 ${guide}${done?reviewFeedback(state,q,button,!!learn.skill):''}${done&&learn.result.cupChanged?cupFeedback():''}${done?guides.map((_,i)=>readyToReturn(state,i)&&guides[i].paths[state.journal[i].path][1]===subject?button('visit-guide','Báo tin cho '+guideName(state.race,i),'button secondary',i):'').join(''):''}${done?`<div class="actions learn-actions">${button('close','Về làng','button secondary')}${nextLesson}${claimReady?button('claim','Hoàn thành và nhận thưởng','button primary',story.task.id):''}</div>`:''}</div>`};
}
const meter=(now,total)=>`<span class="meter" role="progressbar" aria-valuenow="${Math.min(now,total)}" aria-valuemin="0" aria-valuemax="${total}"><i style="--fill:${Math.min(now/total,1)*100}%"></i></span>`;
function milestone(){
 const next=TIERS[state.era];
 if(!next)return `<div class="milestones"><div><span class="tile-icon">${icon('rocket')}</span><h3>Kỷ nguyên liên hành tinh</h3></div><p>Em có thể mở Bản đồ để lập làng trên hành tinh mới.</p></div>`;
 return `<div class="milestones"><h3>${next.name}</h3>${projectGoals(state,state.era+1).map(g=>`<div class="milestone-row"><span>${g.label}</span><b>${Math.min(g.value,g.target)}/${g.target}</b></div>${meter(g.value,g.target)}`).join('')}</div>`;

}
function mayorPortrait(worn=closet(state).worn){
 const layers=worn.filter(id=>id!==null).map(id=>garment(itemAt(state.seed,id),true)).join('');
 return portrait(state.race,state.gender).replace('</span>',layers+'</span>');
}
const guidePic=i=>`<img class="guide-figure" alt="" src="${characterAsset('guide-'+state.race+'-'+i,state.era)}">`;
const journalBack=()=>button('journal','Nhật ký phiêu lưu','text-button');
function journalPanel(){
 const records=state.journal||{},finished=Object.values(records).filter(r=>r.done).length;
 return {title:'Nhật ký phiêu lưu',glyph:'journal',style:'wide field-journal',body:`
 <div class="rpg-id">${mayorPortrait()}<div><small>Danh hiệu trên đường thành Trạng</small><h3>${rank(state)}</h3><p>${finished} / 3 kỷ vật của làng</p></div>${button('tailor','Tiệm may & tủ đồ','button secondary')}</div>
 <div class="rpg-entry">${button('locate-mayor','Tìm thị trưởng trên bản đồ','button secondary')}</div>
 <details class="town-record"><summary>Nhật ký khu vườn và nhận xét cho phụ huynh</summary>${fieldReport(state)}${subjects.flatMap(k=>SKILLS[k].filter(t=>state.practiceLog?.[t.id]).map(t=>'<p>'+escape(t.name)+' · '+({first:'đúng ngay',hint:'đúng sau gợi ý',retry:'đúng sau khi tự sửa',sample:'đã học mẫu'}[state.practiceLog[t.id].outcome]||'đã luyện')+'.</p>')).join('')}${button('field-go','Thăm lại khu vườn','button secondary','garden')}</details><div class="rpg-guides">${guides.map((g,i)=>`<button data-act="visit-guide" data-value="${i}">${guidePic(i)}<span><small>${g.role} · ${guideName(state.race,i)}</small><strong>${g.title}</strong><em>${records[i]?.done?'Đã nhận '+g.item:readyToReturn(state,i)?'Quay lại báo tin':records[i]?'Đang giúp':'Gặp và trò chuyện'}</em></span></button>`).join('')}</div>`};
}
function visitPanel(){
 const i=visiting,g=guides[i],r=state.journal?.[i],route=r&&g.paths[r.path],ready=readyToReturn(state,i);
 let foot;
 if(!r)foot=g.paths.map(([name,sub],path)=>button('take-path',name+' · '+SUBJECTS[sub].name,'button secondary',i+','+path)).join('');
 else if(r.done)foot=`<p class="keepsake">${icon('spark')} Kỷ vật trong nhật ký · ${g.item}</p>${journalBack()}`;
 else if(ready)foot=button('return-guide','Báo tin và nhận '+g.item,'button primary',i);
 else foot=button('guide-study','Mở thử thách '+SUBJECTS[route[1]].name,'button primary',i);
 return {title:guideName(state.race,i)+' · '+g.role,glyph:'people',body:`
 <div class="guide-story">${guidePic(i)}<div><small>${g.where}</small><h3>${g.title}</h3><p>“${r?.done?route[3]:ready?'Em về rồi! Lại đây kể ta nghe nào.':r?route[2]:g.line}”</p></div></div>
 <div class="route-choices">${foot}</div>${!r?.done?journalBack():''}`};
}
let renaming=false,verdict=null;
function tailorPanel(){
 const c=closet(state),rack=[0,1,2].map(k=>3*c.batch+k),selected=previewItem!==null&&(rack.includes(previewItem)||c.owned.includes(previewItem))?itemAt(state.seed,previewItem):null;
 const outfit=[...c.worn];if(selected)outfit[selected.slot]=selected.id;
 const swatch=id=>{
  const it=itemAt(state.seed,id);
  return `<button type="button" data-act="try-item" data-value="${id}" class="swatch${selected?.id===id?' current':''}" aria-pressed="${selected?.id===id}">${garment(it)}<strong>${it.name}</strong><small>${it.pattern} · +${it.bonus[1]}% ${CURRENCIES[it.bonus[0]].toLowerCase()}</small><span>${c.worn.includes(id)?'Đang mang':c.owned.includes(id)?'Trong tủ':Object.entries(it.cost).map(([k,n])=>n+' '+CURRENCIES[k]).join('')}</span></button>`;
 };
 let action='';
 if(selected){
  if(c.owned.includes(selected.id))action=button('wear',c.worn.includes(selected.id)?'Tháo khỏi trang phục':'Trang bị','button primary',selected.id);
  else{const [[k,n]]=Object.entries(selected.cost);action=`<button type="button" data-act="buy" data-value="${selected.id}" class="button primary"${canAfford(state.wallet,selected.cost)?'':' disabled'}>${canAfford(state.wallet,selected.cost)?'Mua với':'Cần'} ${n} ${CURRENCIES[k]}</button>`;}
 }
 return {title:'Tiệm may & tủ đồ',glyph:'market',style:'wide field-journal',body:`
 <div class="fitting-room">${mayorPortrait(outfit)}<div><small>${selected?'Đang thử trên thị trưởng':'Trang phục hiện tại'}</small><h3>${selected?selected.name:rank(state)}</h3>${selected?`<p>Họa tiết ${selected.pattern}</p>`:''}${action}</div></div>
 ${balance(state.wallet,true)}<div class="rack-title"><h3>Mẫu ở quầy</h3>${button('new-rack','Xem lô khác','text-button',c.batch)}</div>
 <div class="swatches">${rack.map(swatch).join('')}</div><h3 class="rack-title">Tủ đồ · ${c.owned.length} món</h3>
 ${c.owned.length?`<div class="swatches">${[...c.owned].reverse().map(swatch).join('')}</div>`:'<p>Chọn một mẫu ở quầy để thử và xem giá mua.</p>'}${journalBack()}`};
}

function trailPanel(){
 const q=trail(state);
 if(!q)return {title:'Mật mã cổng đình',glyph:'spark',body:'<h3>Cổng đình đã sáng đèn!</h3><p>Ba chiếc đèn sao đã được treo trên sân chung của làng đầu tiên.</p>'+button('trail-view','Ra sân ngắm đèn','button primary')};
 const stage=state.puzzleStage||0;
 return {title:'Mật mã cổng đình',glyph:'spark',body:`<article class="puzzle-card"><small>Chặng ${stage+1} / 3</small><h3>${q.title}</h3><p>${q.story}</p><blockquote>${q.clue}</blockquote><div class="puzzle-lock" aria-live="polite">${Array.from({length:q.slots},(_,i)=>'<b>'+(trailTokens[i]||'◇')+'</b>').join('')}</div><div class="piece-bank">${q.tokens.map((v,i)=>button('trail-piece',v,'button secondary',i)).join('')}</div><p role="status">${trailMessage}</p><div class="actions">${button('trail-undo','Gỡ thẻ cuối','text-button')}${button('trail-hint','Gợi ý','text-button')}<button data-act="trail-check" class="button primary" ${trailTokens.length!==q.slots?'disabled':''}>Thử mật mã</button></div></article>`};
}
function advice(){
 if(projectAdvice())return projectAdvice();
 const task=dailyQuest(state),f=field(state),tier=TIERS[state.era];
 const claimable=questList(state).find(q=>q.done&&!q.claimed);
 if(task.done||claimable)return ['Phần thưởng đã sẵn sàng. Mình nhận trước để có thêm tài nguyên xây làng nhé.','Nhận thưởng','claim',task.done?task.id:claimable.id];
 if(state.pending)return ['Em còn một bài đang làm. Mình tiếp tục từ câu đó để nhận tài nguyên nhé.','Tiếp tục bài học','learn',''];
 const job=fieldJob(state);
 if(job)return [job.who+' nhắn em: '+job.task,job.cta,'field-go',job.place];
 if(trail(state))return ['Bác thợ đèn còn một ổ khóa ở cổng đình. Mỗi chặng giải mã giúp treo thêm đèn cho hội làng.','Giải mật mã','trail',''];
 const k=tier&&subjects.find(k=>studyCount(state,k)<tier.skills);
 if(k)return ['Muốn sang thời kỳ mới, em còn cần luyện '+(tier.skills-studyCount(state,k))+' kỹ năng '+SUBJECTS[k].name+' khác nhau.','Luyện '+SUBJECTS[k].name,'study-subject',k];
 if(availableTurns(state)>0)return ['Làng có lượt làm việc. Mình xem kho hàng rồi chọn một việc cho cư dân nhé.','Điều phối ca làm','economy',''];
 return ['Cư dân đang nhờ em giúp một việc về '+SUBJECTS[task.subject].name+'.','Xem việc cư dân nhờ','archive',''];
}
function adviserPanel(){
 const [line,label,action,value]=advice();
 const supply=forecast(state),idle=supply.idle[0],need=supply.people<supply.dispatch?'house':'plaza';
 const missing=subjects.map(k=>[k,(getCost(need)[k]||0)-state.wallet[k]]).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1])[0];
 let tip,cta,op,val='';
 if(idle){tip=getBuildName(idle.type,state.race)+' đang thiếu lối đi tới nhà dân. Mình kiểm tra cửa vào trước nhé.';cta='Xem công trình';op='advice-plot';val=idle.x+','+idle.y;}
 else if(availableTurns(state)>0&&Object.values(supply.delivery).some(Boolean)){const kind=Object.keys(goods).sort((a,b)=>supply.delivery[b]-supply.delivery[a])[0];tip='Ca tới có thể giao '+supply.delivery[kind]+' '+goods[kind].use+'. '+goods[kind].benefit;cta='Xem ca làm việc';op='economy';}
 else if(missing){tip='Muốn tăng sức phục vụ của làng bằng '+getBuildName(need,state.race).toLowerCase()+', mình cần thêm '+missing[1]+' '+CURRENCIES[missing[0]]+'.';cta='Luyện '+SUBJECTS[missing[0]].name;op='study-subject';val=missing[0];}
 else{tip='Kho đã đủ để xây '+getBuildName(need,state.race).toLowerCase()+' và tăng số người làng có thể phục vụ mỗi ca.';cta='Xem chỗ xây';op='build-pick';val=need;}
 return {title:'Trợ lý Mây',glyph:'people',body:`<div class="guide-story"><img class="guide-figure" alt="" src="${characterAsset('adviser-'+state.race,state.era)}"><div><h3>Thị trưởng ơi!</h3><p>${line}</p></div></div><div class="actions">${button(action,label,'button primary',value)}</div><section class="puzzle-card"><h3>Kinh tế làng</h3><p>${tip}</p>${button(op,cta,'button secondary',val)}</section>`};
}
function questPanel(){
 const lead=leadCard(),story=storyPage(state,button);
 if(!isOpen(state,'tales'))return {title:'Nhiệm vụ',glyph:'journal',style:'quest-board story-only',body:storyOf(state).old&&!lead.includes('story-lead')?lead+story:story};
 const dinner=state.active==='earth'&&supper(trip(state));
 const entry=dinner?'<div class="supper-log"><b>Phần cơm của Mực</b><p>'+dinner.log+'</p></div>':'';
 const job=fieldJob(state),destination=job?.place||'archive',tale=villageStory(state);
 const groups=[
  ['Khám phá trong làng',[['seasons','Lễ hội bốn mùa','','sun'],['kite','Diều đón bạn','','flag'],['seeds','Bí mật của ba hạt giống','','planet'],['nature','Sổ tay thiên nhiên','','leaf'],['field-go','Bếp bánh','cake','market'],['field-go','Vườn bướm','garden','leaf'],['flowerFair','Ghe bánh đi hội hoa','','boat'],['trail','Mật mã cổng đình','','spark']]],
  ['Quản lý làng',[['development','Phát triển làng','','flag'],['economy','Sinh hoạt & kinh tế','','coin'],['adviser','Hỏi trợ lý Mây','','people']]],
  ['Hội làng và nhật ký',[['neighbours','Hội làng','','people'],['square-show','Chuyện cười sân làng','','spark'],['archive','Chuyện làng & thành tựu','','flag'],['journal','Nhật ký & tủ đồ','','journal']]]
 ];
 const paths=groups.map(([label,links],i)=>{
  const items=links.filter(([op,,val])=>op!==destination&&(op!=='field-go'||val!==destination));
  return `<details class="quest-section" ${i===0?'open':''}><summary>${label}</summary><div class="quest-paths">${items.map(([op,label,val,glyph])=>button(op,icon(glyph)+'<span>'+label+'</span>'+icon('arrow'),'quest-link',val)).join('')}</div></details>`;
 }).join('');
 const f=field(state);
 const memory=state.duoWins?'Ở sân chung, hai bạn đã thắp đèn theo thứ tự '+duoRound(state.seed,state.duoWins-1).order.map(i=>['hoa sen','cá chép','ngôi sao'][i]).join(', ')+'.':state.flowerFair?.step===3?'Gian bánh đang mở với vòng hoa '+flowers[f.beds[state.flowerFair.bed]][0]+'.':f.garden===4?'Vườn của em có '+f.beds.map(i=>flowers[i][0]).join(' và ')+'.':f.cake===3?chef(state)+' đang dùng khuôn hoa em đã mang về.':'';
 return {title:'Sổ thị trưởng',glyph:'journal',style:'quest-board',body:`${storyOf(state).old&&!lead.includes('story-lead')?lead:''}${story}<section class="field-hub quest-feature${lead?' side':''}" data-place="${destination}" style="--field-art:url('./assets/field-${job?.art||'garden'}.webp');--landmark:url('${modelSrc({cake:'market',garden:'garden'}[destination]||'hall',villageStyle(state))}')"><small>Việc phụ · ${job?job.who+' đang chờ em':'Chuyện làng'}</small><h3>${job?.title||tale.name}</h3><p>${job?.task||tale.line}</p>${button('field-go',job?.cta||'Mở thư','button primary',destination)}</section>${memory?`<aside class="village-memory"><strong>Dấu tay em trong làng</strong><p>${memory}</p>${state.duoWins||state.flowerFair?.step===3?button('trail-view','Ghé sân chung','button secondary'):button('field-go',f.garden===4?'Ghé vườn':'Ghé bếp','button secondary',f.garden===4?'garden':'cake')}</aside>`:''}<section class="shift-status">${entry}<h3>Việc buổi sau</h3>${button('cart-open','Chuyến xe của Mầm','button primary')}${Object.values(activeVillage(state).buildings).filter(b=>b.type==='school'&&b.level<3).slice(0,1).map(b=>button('pin-upgrade',b.level===1?'Hẹn mở góc đọc':'Hẹn mở lớp thực hành','button secondary',key(b.x,b.y))).join('')}${button('economy','Xem dự án và phiên chợ','button secondary')}</section>${paths}`};
}
function archivePanel(){
 const quests=questList(state),story=villageStory(state),d=story.task;
 const first=story.index-story.part;
 return {title:'Sổ thị trưởng',glyph:'journal',style:'wide field-journal',body:`
 <div class="rpg-entry">${button('neighbours','Hội làng','button secondary')}${button('journal','Nhật ký phiêu lưu','button secondary')}${button('tailor','Tiệm may & tủ đồ','text-button')}</div>
 ${storyCard(story)}
 <div class="chapter-strip" aria-label="Ba chặng của câu chuyện">${story.book.chapters.map((ch,i)=>{
  const s=storyAt(first+i);
  return `<div class="chapter-stop ${i===story.part?'now':''}"><img src="${s.art}" alt=""><div><small>${i<story.part?'Đã hoàn thành':i===story.part?'Đang thực hiện':'Chặng tiếp theo'}</small><strong>${ch.name}</strong></div></div>`;
 }).join('')}</div>
 ${story.index>0?colourChoices():''}<div class="errand"><div><strong>Việc cư dân nhờ</strong><p>${d.description} Mỗi câu nâng cao góp thêm vào phần thưởng khi hoàn thành.</p></div>${price(d.reward)}</div>
 <details class="town-record"${quests.some(q=>q.done&&!q.claimed)?' open':''}><summary>Thành tựu và phần thưởng của làng</summary><div class="quests">${quests.map(q=>`<article class="quest-item"><span class="tile-icon">${icon(q.icon)}</span><div><strong>${q.name}</strong><p>${q.description}</p></div><div class="quest-prize">${q.claimed?tag('Đã nhận','done'):q.done?button('claim','Nhận thưởng','button primary small',q.id):price(q.reward)}</div></article>`).join('')}</div></details>
 <details class="town-record"><summary>Tiến độ chuyển thời kỳ</summary>${milestone()}</details>`};
}
function cupFeedback(){
 const rows=standings(state),ours=rows.find(row=>row.team===-1),marks=ours.marks;
 const previousRank=1+rows.filter(row=>row.score-(row.marks.at(-1)??0)>ours.score-(marks.at(-1)??0)).length;
 const movement=ours.rank<previousRank?'Vươn lên hạng '+ours.rank:ours.rank===1&&rows.filter(row=>row.rank===1).length===1?'Đang dẫn đầu':'Hạng '+ours.rank;
 return `<div class="meet-link"><strong>Hội làng · +${marks.at(-1)} điểm · ${movement}</strong>${button('neighbours',marks.length===rounds?'Xem kết quả hội thi':'Xem bảng điểm','text-button')}</div>`;
}
let duoStep=0,duoChosen=[],duoRoundNumber=0;
function duoPanel(){
 const q=duoRound(state.seed,duoRoundNumber);
 const body=duoStep<2?`<p>Hai bạn cùng xếp ba đèn cho thuyền hội. Mỗi bạn đọc một lời nhắn rồi kể lại cho bạn kia.</p><h3>Bạn ${duoStep+1} đọc</h3><blockquote>${q.clues[duoStep]}</blockquote>${button('duo-next',duoStep?'Cùng xếp đèn':'Chuyển cho bạn thứ hai','button primary')}`:
 duoStep===2?`<h3>Xếp đèn từ trái sang phải</h3><details><summary>Đọc lại hai lời nhắn</summary>${q.clues.map(c=>'<p>'+c+'</p>').join('')}</details><p aria-live="polite">${[0,1,2].map((_,i)=>duoChosen[i]==null?'◇':q.lamps[duoChosen[i]]).join(' · ')}</p><div class="actions">${q.lamps.map((l,i)=>duoChosen.includes(i)?'':button('duo-lamp',l,'button secondary',i)).join('')}${button('duo-undo','Gỡ đèn cuối','button secondary')}${duoChosen.length===3?button('duo-check','Thắp đèn','button primary'):''}</div>`:
 `<h3>Thuyền hội đã lên đèn!</h3><div class="duo-boat">${q.order.map(i=>'<span>'+['🪷','🐟','⭐'][i]+' '+q.lamps[i]+'</span>').join('')}</div><p>Hai bạn đã hoàn thành ${state.duoWins} lượt cùng nhau.</p>${button('trail-view','Ra sân xem đèn của hai bạn','button primary')}${button('duo','Đổi vai và chơi lượt mới','button secondary')}`;
 return {title:'Thuyền đèn đôi bạn',glyph:'boat',body};
}
function cupRecap(cup){
 if(!cup?.marks.length)return '';
 const skillFor=i=>{const q=cup.skills?.[i];return q&&SKILLS[q.subject].find(k=>k.id===q.skill);};
 const replay=cup.marks.findIndex((mark,i)=>mark===1&&skillFor(i));
 return `<section class="fair-recap"><h3>Nhìn lại từng lượt</h3><ol>${cup.marks.map((mark,i)=>`<li><b>${i+1}</b><span>${skillFor(i)?.name||'Lượt thi'}<small>${mark===2?'Đúng ngay':'Đã tự sửa sau lần thử sai'}</small></span><strong>+${mark} đ</strong></li>`).join('')}</ol>${cup.marks.length===rounds&&replay>=0?button('fair-review','Luyện lại kỹ năng ở lượt '+(replay+1),'button secondary',replay):''}</section>`;
}
function scorePanel(){
 const cup=state.cup,played=cup?.marks.length??0,finished=played===rounds;
 const board=standings(state),ours=board.find(row=>row.team===-1);
 const frontRunner=teams[board.find(row=>row.team>=0).team];
 const table=cup?`<div class="meet-results"><h3>${finished?'Kết quả hội thi':'Bảng điểm sau '+played+' / '+rounds+' lượt'}</h3><ol>${board.map(row=>{
  const team=teams[row.team],own=row.team===-1;
  return `<li class="${own?'our-team':''}"><b class="placing">${row.rank}</b><span>${own?'Làng của em':team.name}</span><span class="round-marks" aria-label="Điểm từng lượt">${Array.from({length:rounds},(_,i)=>`<i>${row.marks[i]??'·'}</i>`).join('')}</span><strong>${row.score} đ</strong></li>`;
 }).join('')}</ol></div>`:'';
 const headline=finished?(ours.rank===1?(board.filter(row=>row.rank===1).length>1?'Làng mình đồng hạng nhất!':'Cờ nhất hội về làng!'):'Làng mình về hạng '+ours.rank):'Hội thi Cờ Tri Thức';
 return {title:'Hội làng láng giềng',glyph:'flag',style:'wide field-journal',body:`
 <div class="meet-head"><div><small>${cup?'Kỳ hội '+cup.edition:'Ba đội bạn đang chờ'} · ${PLANETS[state.origin].name}</small><h3>${headline}</h3><p>${finished?'Làng em đạt '+ours.score+' / 10 điểm. Kỷ lục của làng là '+cup.best+' điểm.':'Thi cùng ba làng do game mô phỏng. Mỗi kỳ có năm câu ở bất kỳ môn nào. Đúng ngay được 2 điểm hội, sửa đúng được 1 điểm.'}</p></div></div>
 ${button('duo','Hai người cùng chơi · Thuyền đèn','button secondary')}${table}${cupRecap(cup)}${finished?`<p class="meet-letter">${frontRunner.finish}</p>`:''}<div class="meet-actions">${!cup||finished?button('begin-cup',finished?'Thi kỳ mới':'Đăng ký thi','button primary',cup?.edition??0):button('cup-study','Làm câu thứ '+(played+1),'button primary')}
 ${cup&&!finished?'<small>Đội bạn ghi điểm cùng lượt với em.</small>':''}</div>
 <h3 class="journal-subhead">Ghé thăm làng bạn</h3><div class="neighbour-grid">${teams.map((team,i)=>`<button type="button" data-act="visit-neighbour" data-value="${i}" style="--ink-team:${team.colour};--village-art:url('./assets/${team.banner}.webp')">${portrait(team.race,team.gender)}<strong>${team.name}</strong><small>${TERRAINS[team.terrain].name} · ${RACES[team.race].name}</small></button>`).join('')}</div>`};
}
function neighbourPanel(){
 const team=rivals[neighbourIndex],river=state.region&&isOpen(state,'region');
 return {title:team.name,glyph:team.sign||'flag',style:'wide field-journal',body:`
 ${river?rivalIntro(state,neighbourIndex,button,portrait(team.race,team.gender)):`<div class="neighbour-intro">${portrait(team.race,team.gender)}<div><strong>Thị trưởng ${team.mayor}</strong><p>“${team.greeting}”</p></div></div>`}
 <div class="guest-map"><canvas class="visiting-map" aria-label="Toàn cảnh ${team.name}, kéo để xem quanh làng" tabindex="0"></canvas></div>
 <div class="meet-actions">${button(river?'region':'neighbours',river?'Về bản đồ vùng':'Về sân hội','button '+(river?'secondary':'primary'))}${round('neighbour-out','minus','Thu nhỏ làng bạn')}${round('neighbour-in','plus','Phóng to làng bạn')}${round('neighbour-turn','turn','Xoay làng bạn')}<small id="neighbour-weather"></small></div>`};
}

function worldPanel(){
 const v=activeVillage(state),newPrice=expansionPrice(v);
 return {title:'Bản đồ hành tinh',caption:'Các làng dùng chung Vàng, Năng lượng và Điểm ngoại giao.',glyph:'planet',style:'wide map-panel',body:`
 <div class="meet-link"><div>${icon('flag')} <strong>Tám làng ven sông</strong></div>${button('region','Xem bảng & đua thuyền','button secondary')}</div>
 <div class="meet-link"><div>${icon('rocket')} <strong>Giao thương vũ trụ</strong></div>${button('space','Bến tàu vũ trụ','button primary')}</div>
 <div class="drum-stage">${drum()}<div class="planet-stage">${Object.entries(PLANETS).map(([p,x])=>{
  const w=state.worlds[p],reason=planetAvailability(state,p);
  return `<article class="planet-card${p===state.active?' current':''}">${sphere(p)}<h3>${x.name}</h3>
   <p>${w?TERRAINS[w.terrain].name:reason||x.story}</p>
   ${p===state.active?tag('Làng đang mở','done'):w?button('switch-world','Đến làng','button secondary',p):reason?`<span class="lock-label">${icon('lock')} Chưa mở</span>`:button('settle','Lập làng','button primary',p)}</article>`;}).join('')}</div></div>
  <div class="expansion"><span class="tile-icon">${icon('expand')}</span><div><h3>Mở rộng ${villageName(v).toLowerCase()}</h3><p>Em mở thêm vành đất quanh làng để đặt công trình mới.</p></div>${price(newPrice)}${button('expand-land','Mở thêm đất','button primary')}</div>
  <div class="world-footer">${button('zoom-region','Xem toàn làng','button secondary')}${tag(`${settlementCount(state)}/3 hành tinh có làng`)}</div>`};
}
function settlementPanel(){
 const p=worldForm.planet,opt=PLANETS[p];
 return {title:`Lập làng trên ${opt.name}`,caption:'Em hãy chọn địa hình cho làng mới.',glyph:'rocket',body:`
  <div class="new-world">${sphere(p)}<p>${opt.story}</p></div>${terrainChoices(worldForm.terrain,'settlement-terrain')}
  <p class="details">Chi phí lập làng được trừ từ kho chung.</p>${price(foundingPrice(state))}
  <div class="actions">${button('world','Quay lại bản đồ','button secondary')}${button('found','Xác nhận lập làng','button primary')}</div>`};
}
function weeklyPanel(){
 const week=weekHistory(state),max=Math.max(1,...week.map(d=>d.total)),active=week.filter(d=>d.total);
 const labels={projects:'việc dự án',lessons:'bài học',builds:'lần xây hoặc nâng cấp',shifts:'ca phục vụ',visits:'lượt dẫn khách',duos:'lượt chơi đôi'};
 return `<section class="week-book"><h3>Bảy ngày trong làng</h3><p>${active.length?'Đã ghi nhận hoạt động trong '+active.length+' ngày.':'Sổ sẽ ghi lại ngày đầu khi con hoàn thành một hoạt động.'}</p><div class="week-bars" aria-hidden="true">${week.map(d=>`<div><b>${d.total}</b><i style="height:${Math.max(2,48*d.total/max)}px"></i><small>${d.label}</small></div>`).join('')}</div><details><summary>Hoạt động từng ngày</summary>${week.map(d=>'<p><strong>'+d.label+'</strong> · '+(d.total?Object.entries(labels).filter(([k])=>d.row[k]).map(([k,label])=>d.row[k]+' '+label).join(', '):'Chưa ghi nhận')+'</p>').join('')}</details><small>Bài học ở đây gồm cả nhiệm vụ trong làng. Biểu đồ luôn tính bảy ngày và cả ba môn.</small></section>`;
}
let reportFilter={};
function parentPanel(){
 const f=field(state);
 return {title:'Góc phụ huynh',glyph:'book',style:'family',body:`
  ${reportView(state,reportFilter,button,escape)}
  <section class="family-more"><h3>Toàn bộ hành trình</h3>
  ${lastResults(state)}
  <details><summary>Quyết định trong bếp và vườn</summary>${fieldReport(state)}</details>
  ${weeklyPanel()}
  <h3>Cùng con kể chuyện làng</h3><p>${f.garden===4?'Con đã trồng hoa gì ở mỗi luống? Nếu khách muốn đến luống còn lại, con sẽ nghe được từ chỉ màu nào?':f.cake===3?'Chiếc bánh cuối cùng thuộc về ai? Chi tiết nào trong bếp giúp con biết điều đó?':'Con có thể chỉ cho bố mẹ cư dân đang cần giúp và nói xem mình sẽ thử cách nào trước không?'}</p>
  ${button('duo','Cùng con chơi Thuyền đèn','button primary')}
  ${button('settings','Quay lại Cài đặt','text-button')}</section>`};
}
function frameReport(){
 const {mode,scale}=scene.budget,r=scene.budget.report();
 const options=[['auto','Tự động'],['eco','Tiết kiệm'],['detail','Ưu tiên độ nét']];
 return `<p>${scene.world?'Bản đồ 3D · WebGL. Nhấn Q, E hoặc nút xoay để đổi hướng nhìn.':mode==='eco'?'Đang dùng bản đồ 2D tiết kiệm.':'Máy đang dùng bản đồ 2D dự phòng. Chọn Ưu tiên độ nét để thử lại 3D.'}</p>
 <label class="setting-row"><strong>Chế độ vẽ</strong><select id="map-mode">${options.map(([value,name])=>
  `<option value="${value}" ${value===mode?'selected':''}>${name}</option>`).join('')}</select></label>
 <p>${mode==='auto'?'Làng tự giảm độ nét khi máy chậm và tăng lại khi máy chạy ổn định.':mode==='eco'?'Dùng bản đồ 2D và giới hạn ở 30 hình/giây để máy đỡ tốn pin.':'Giữ hình ảnh rõ nhất trong giới hạn bộ nhớ của bản đồ.'}</p>
 <div class="frame-stats"><span>Độ nét <strong>${Math.round(scale*100)}%</strong></span>
 ${!r||r.n<20?'<span>Dạo làng vài giây rồi mở lại để xem số đo.</span></div>':`
 <span><strong>${r.fps.toFixed(1)}</strong> hình/giây</span></div>
 <details><summary>Số liệu chi tiết</summary><p>Trong ${r.n} khoảng gần nhất, 95% khoảng giữa hai hình không quá ${r.p95.toFixed(1)} ms. Chi phí gọi lệnh vẽ ở phân vị 95 là ${r.drawP95.toFixed(1)} ms.</p>
 <p>${r.slow}/${r.count} khoảng dài hơn 50 ms từ lúc bắt đầu đo.</p></details>`}
 ${button('reset-frames','Đo lại trên bản đồ','button secondary')}`;
}
function audioPanel(){
 return `<section class="village-mix" aria-label="Âm thanh">
  <header><strong>Âm thanh</strong>${button('mute','Tắt tất cả','button secondary')}</header>
  <p>${themeName(state.active)} · ${PLANETS[state.active].name}</p>
  ${Object.entries(channels).map(([k,name])=>`<div class="mix-row">
   <label><input type="checkbox" data-channel="${k}">${name}</label>
   <input type="range" min="0" max="100" data-volume="${k}" aria-label="Âm lượng ${name.toLowerCase()}">
   <span aria-hidden="true"></span>
  </div>`).join('')}
  <small role="status"></small>
  ${canBuzz()?`<label class="mix-buzz"><input type="checkbox" id="buzz" ${buzzes()?'checked':''}> Rung nhẹ khi chạm</label>`:''}
 </section>`;
}
function refreshAudio(){
 if(layer!=='settings')return;
 const panel=dialog.querySelector('.village-mix'),{muted}=audio.mix;
 panel.querySelector('[data-act=mute]').textContent=muted?'Bật lại':'Tắt tất cả';
 panel.querySelector('small').textContent=muted?'Đã tắt tất cả âm thanh. Em vẫn có thể chỉnh từng mục.':
  !audio.supported?'Trình duyệt này chưa phát được nhạc, tiếng làng và âm phản hồi.':
  'Gạt để bật. Nhạc và tiếng làng tạm dừng khi em làm bài.';
 for(const k in channels){
  const {on,level}=audio.mix[k],slider=panel.querySelector('[data-volume="'+k+'"]');
  panel.querySelector('[data-channel="'+k+'"]').checked=on;
  slider.value=Math.round(level*100);
  slider.setAttribute('aria-valuetext',slider.value+'%');
  slider.nextElementSibling.textContent=slider.value+'%';
 }
}
function releaseHistory(){
 return `<details class="release-history">
  <summary><span class="release-icon">${icon('book')}</span><span>Lịch sử phiên bản<small>Đang chơi · ${escape(releases[0].version)}</small></span>${icon('arrow')}</summary>
  <ol>${releases.map(({version,date,title,changes})=>`
   <li><div class="release-meta"><strong>Phiên bản ${escape(version)}</strong>
    <time datetime="${escape(date)}">${escape(date.split('-').reverse().join('/'))}</time></div>
    <h3>${escape(title)}</h3>
    <ul>${changes.map(note=>`<li>${escape(note)}</li>`).join('')}</ul>
   </li>`).join('')}</ol>
 </details>`;
}
function settingsPanel(){
 return {title:'Cài đặt',glyph:'settings',body:`<div class="settings">${button('home-screen',icon('home')+' Màn hình chính','button secondary')}${noticePanel()}${offlinePanel()}${releaseHistory()}<details class="map-performance"><summary>Độ mượt bản đồ</summary>${frameReport()}</details>${button('parent','Góc phụ huynh · Báo cáo luyện tập','button secondary')}${audioPanel()}
  <label class="setting-row motion-option"><input type="checkbox" id="reduce-field" ${preferences.getItem('lang-motion')==='reduce'?'checked':''}> Giảm chuyển động</label>
  <label class="setting-row motion-option"><input type="checkbox" id="teu-on" ${teuOn()?'checked':''}> <span><strong>Bé Tễu cổ vũ</strong><br>Khen khi đúng, trêu vui khi sai. Tắt thì chỉ còn hình và tiếng.</span></label>
  <label class="setting-row"><span><strong>Bầu trời trong làng</strong><br>Tự đổi theo ngày và mùa trong game.</span><select id="sky-preset"><option value="">Tự nhiên</option>${skies[state.active].map(([v,n])=>`<option value="${v}" ${scene.skyPreset===v?'selected':''}>${n}</option>`).join('')}</select></label>
  ${canSpaceVillage(activeVillage(state))?`<div class="setting-row"><div><strong>Làng mở đầu</strong><p>Giãn nhà, trường và vườn để chừa thêm lối đi.</p></div>${button('space-village','Giãn bố cục','button secondary')}</div>`:''}
  ${storyOf(state).old?'':`<label class="setting-row motion-option"><input type="checkbox" id="story-all" ${storyOf(state).all?'checked':''}> <span><strong>Mở hết các phần của game</strong><br>Dành cho bố mẹ, thầy cô. Tắt thì game mở dần theo truyện.</span></label>`}
  <div class="setting-row"><div><strong>Lưu và khôi phục</strong><p>${archiveWarning?'Chưa sao lưu được lịch sử. Hãy tải tệp về máy.':'Tạo mốc, tải bản sao hoặc mở lại làng cũ.'}</p></div>${button('saves','Sổ lưu làng','button secondary')}</div>
  <div class="setting-row"><div><strong>Thông tin học tập</strong><p>Xem những kỹ năng có thể luyện và phần chưa có trong game.</p></div>${button('about','Xem học liệu','button secondary')}</div>
  <div class="setting-row"><div><strong>Thế giới mới</strong><p>Em có thể tải bản sao của thế giới đang chơi trước khi tạo thế giới mới.</p></div>${button('reset','Tạo thế giới mới','button secondary warning')}</div></div>`};
}
function aboutPanel(){
 const labels={math:'Toán lớp 4',vi:'Tiếng Việt lớp 4',en:'Tiếng Anh · tham khảo A1 Movers'};
 const details=Object.entries(labels).map(([key,label])=>{
  const rows=learningCoverage(key);
  const groups={};for(const row of rows)(groups[row.group]??=[]).push(row);
  return `<details class="learn-coverage" name="curriculum-list"><summary>${label} · ${rows.length} kỹ năng</summary>
  ${Object.entries(groups).map(([name,skills])=>`<h3>${name}</h3><ul>${skills.map(row=>`<li><span>${escape(row.name)}</span>${row.reference?`<small>${escape(row.reference.label)}<br>${escape(row.reference.scope)}</small>`:''}</li>`).join('')}</ul>`).join('')}
  <p class="muted">${coverageGaps[key]}</p></details>`;
 }).join('');
 return {title:'Học liệu và nguồn',glyph:'book',body:`<p>Bài do Làng Trạng biên soạn. Mỗi kỹ năng có mức cơ bản và nâng cao. Số trang giúp em tìm lại kỹ năng trong bộ Kết nối tri thức với cuộc sống. Đề và độ khó trong game có thể khác sách.</p>
 ${details}
 <h3>Sổ khám phá · Lớp 4</h3>
 <p>42 câu Toán, 20 câu Tiếng Việt, 16 câu A1 Movers và 6 câu thử sức <a target="_blank" rel="noopener noreferrer" href="https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/flyers/format/">A2 Flyers</a>. Bài tiếng Anh luyện đọc và dùng từ, chưa đánh giá nghe và nói.</p>
 <p>16 câu đố phụ về Lịch sử, Địa lí, Khoa học và Công nghệ. Phần Công nghệ là tài liệu bổ sung, chưa đối chiếu sách gốc. Dấu và câu đang làm lưu trên trình duyệt này và đi theo tệp tải từ Sổ lưu làng.</p>
 <h3>Nguồn tham khảo</h3><ul class="sources"><li><a target="_blank" rel="noopener noreferrer" href="${learningSources.school}">Chương trình giáo dục phổ thông</a>. Trang ghi theo số in trong sách lớp 4. Danh sách chỉ gồm các kỹ năng đang có.</li><li>Giọng đọc truyện là giọng máy, tạo bằng <a target="_blank" rel="noopener noreferrer" href="https://github.com/pnnbao97/VieNeu-TTS">VieNeu-TTS</a>. Nhạc và tiếng động soạn riêng cho Làng Trạng.</li><li>Trống đồng trong cốt truyện: báo Đại biểu Nhân Dân, bài “Cận cảnh trống đồng Đông Sơn được đề nghị công nhận là Bảo vật quốc gia”.</li><li><a target="_blank" rel="noopener noreferrer" href="${learningSources.movers}">Cambridge English A1 Movers</a>. Không thay thế chương trình Tiếng Anh 4 ở trường.</li><li>Hình minh họa trong bài học: <a target="_blank" rel="noopener noreferrer" href="https://openmoji.org/">OpenMoji</a>, giấy phép <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi">CC BY-SA 4.0</a>. Làng Trạng đã đổi màu và nét, dùng cùng giấy phép.</li></ul>
 ${button('settings','Về cài đặt','button secondary')}`};
}
function resetPanel(){
 return {title:'Tạo thế giới mới?',glyph:'map',body:`<p>Game sẽ giữ một bản dự phòng trước khi đưa em về trang tạo làng. Em có thể tải thêm bản sao về máy.</p>
 <div class="actions">${button('settings','Quay lại','button secondary')}${button('export','Tải bản lưu','button secondary')}${button('reset-confirm','Tạo thế giới mới','button primary')}</div>`};
}
function coordinatesPanel(){
 const radius=activeVillage(state).radius;
 const axis=(id,label)=>`<div><label for="coord-${id}">${label} (${id.toUpperCase()})</label>
  <div class="axis"><input id="coord-${id}" type="number" inputmode="numeric" enterkeyhint="${id==='x'?'next':'done'}" value="${picked?.[id]??0}">
  <button type="button" class="button secondary" data-act="change-sign" data-value="${id}" aria-label="Đổi dấu ${id.toUpperCase()}">±</button></div></div>`;
 return {title:'Chọn tọa độ',glyph:'center',body:`
 <div class="coordinates">${axis('x','Ngang')}${axis('y','Dọc')}</div>
 <p class="details">Điền số từ −${radius} đến ${radius}. Chạm ± để đổi dấu.</p>`,
 footer:`<div class="actions coordinate-actions">${button('coordinate-confirm','Chọn ô','button primary')}</div>`};
}
function useLessonHelp(action,index){
 const q=questionFrom(state);
 if(!q||learn.result?.correct||q.id!==learn.subject+'-'+learn.serial)return;
 const value=action==='try'?guidedStep(q).options[Number(index)]:undefined;
 transact(s=>lessonHelp(s,q.id,action,value),()=>{
  if(action==='replace'){
   const guide=learn.guide;
   resumeLesson(state.pending);
   learn.guide=guide;
  }
  learn.result=null;
  renderDialog();
  if(layer==='learn'&&dialog.open&&(action==='solution'||action==='replace')){
   dialog.querySelector('.panel-body').scrollTop=0;
   dialog.querySelector('h2').focus({preventScroll:true});
  }
 });
}
function resumeLesson(pending){
 learn={subject:pending.subject,skill:pending.auto?'':pending.skill,level:pending.level,serial:pending.serial,settingsOpen:learn.settingsOpen??false,chosen:'',result:null};
 if((pending.subject==='en'||pending.skill==='vi-reading'||fractionCalculation(pending.skill))&&pending.retried){
  const q=questionFrom(state),ids=pending.wrongPieces;
  let chosen=q.options[pending.wrongChoice];
  if(ids){
   const kind=challenge(q),bank=pieces(q,kind);
   chosen=joinPieces(q,kind,ids.map(i=>bank[i]));
  }
  if(chosen&&chosen!==q.answer)Object.assign(learn,{choice:!ids,ids:ids?.slice(),chosen,retried:true,result:{q,correct:false},reaction:teu.answer(false)});
 }
}
function ask(subject,skill='',fresh=false,selection,guide){
 transact(draft=>startPractice(draft,subject,skill,fresh,selection),()=>{
  resumeLesson(state.pending);
  learn.guide=guide;
  show('learn');
 });
}
function refreshRoom(){
 renderDialog();
 const task=dialog.querySelector('.room-task h3');
 task.tabIndex=-1;
 task.focus({preventScroll:true});
 task.scrollIntoView({block:'nearest'});
}
function showError(message){
 toast(message,'error');
}
let book;
function openBook(group){
 book=explorationBook(state);
 book.action(group);
 show('explore');
}
const menuActions={
 'home-screen':()=>{location.hash='home';location.reload();},
 'resume-village':()=>{if(soundOpen(audio))welcomeSound(audio);enterGame();mirror(state,true);},
 'sound-on':()=>{welcomeSound(audio);startScreen();app.querySelector('.fair-play')?.focus({preventScroll:true});},
 chimes:()=>{
  toggleChimes(audio);
  const b=app.querySelector('[data-act=chimes]');
  b.outerHTML=soundButton(audio);app.querySelector('[data-act=chimes]').focus();
 },
 fest:()=>{if(dialog?.open)close();openFair();},
 'fest-from-study':()=>{close();openFair();},
 'play-fest':id=>playFest(id),
 explore:()=>openBook('0'),
 'explore-quests':()=>openBook('3'),
 'explore-do':v=>{
  if(layer!=='explore')return;
  book.action(v);
  renderDialog();
  if(dialog.querySelector('.proof-work')){
   const pick=[...dialog.querySelectorAll('.proof-pair')].find(el=>el.dataset.value===v);
   if(pick){
    pick.focus({preventScroll:true});
    (v.includes('-reason-')?dialog.querySelector('.proof-work').lastElementChild:pick).scrollIntoView({block:'nearest'});
    return;
   }
  }
  dialog.querySelector('.panel-body').scrollTop=0;
  const target=dialog.querySelector('.hl-note')||dialog.querySelector('h3, .hl-tabs .primary');
  if(target){if(target.tagName!=='BUTTON')target.tabIndex=-1;target.focus({preventScroll:true});}
 },
 'reset-frames':()=>{scene.budget.reset();close();toast('Đang đo lại độ mượt bản đồ.');},
 'report-print':()=>window.print(),
 model:()=>show('model'),
 room:()=>{
  roomVisit=enterRoom(state,picked);
  if(roomVisit)show('room');
 },
 'room-project':project=>{
  if(busy||!roomPlot(state,roomVisit)||!Object.hasOwn(crafts,project))return;
  Object.assign(roomVisit,{project,step:0});
  refreshRoom();
 },
 'room-reset':()=>{
  if(busy||!roomVisit)return;
  Object.assign(roomVisit,{project:null,step:0});
  refreshRoom();
 },
 'room-piece':id=>{
  if(busy||!roomPlot(state,roomVisit))return;
  const hint=useMaterial(roomVisit,id);
  if(hint){toast(hint);return;}
  refreshRoom();
 },
 'room-display':()=>{
  const visit=roomVisit;
  if(layer!=='room'||!visit||busy)return;
  transact(s=>displayProject(s,visit),()=>{
   if(layer!=='room'||roomVisit!==visit)return;
   roomVisit=enterRoom(state,picked);
   refreshRoom();
   sound('build');
   toast('Đã đặt '+ornaments[visit.project].toLowerCase()+' ngoài cửa.','success');
  });
 },
 'review-skill':value=>{const [subject,id]=value.split('/');ask(subject,id,questionFrom(state)?.skill!==id);},
 kite:()=>show('kite'),
 'kite-count':v=>updateCord(dialog,Number(v)),
 'kite-choose':value=>{
  const [rev,planet,step,answer]=value.split('/');
  const choice=answer==='bows'?Number(dialog.querySelector('[data-bows]')?.dataset.bows):step==='2'?Number(answer):answer;
  const ribbon=Number(dialog.querySelector('[name=ribbon]:checked')?.value);
  transact(s=>makeKite(s,[rev,planet,step].join('/'),choice,ribbon),result=>{
   if(layer==='kite'){show('kite');toast(result.message,'success');}
   sound(step==='2'?'festival':'good');
  });
 },
 'kite-view':()=>{
  const {site,place}=invitation(activeVillage(state));
  if(!site)return;
  close();cancelPlan();scene.cx=site.x;scene.cy=site.y;scene.zoom=2.5;
  toast(getBuildName(place,state.race)+' · Chọn công trình để mở lại Diều đón bạn.');
 },
 seeds:()=>show('seeds'),
 'open-seed':token=>transact(s=>openSeed(s,token),()=>{
  if(layer==='seeds')show('seeds');
  sound(state.seedStory===3?'festival':'good');
 }),
 'seed-travel':p=>transact(s=>{
  if(!Object.hasOwn(s.worlds,p)||s.active===p)return 'Em hãy chọn lại làng.';
  s.active=p;
 },()=>{syncGame(true);if(layer==='seeds')show('seeds');}),
 'seed-view':()=>{
  close();cancelPlan();scene.cx=-1;scene.cy=0;scene.zoom=2.5;
 },
 nature:()=>show('nature'),
 survey:value=>followTrace(Number(value)),
 observe:inspectTrace,
 'survey-centre':centreTrace,
 'plan-edit':source=>{
  const b=activeVillage(state).buildings[source];
  if(!b||busy)return;
  document.querySelector('.toast').classList.remove('visible');
  stopWorkVisit();plan=startPlan(state,b.type,source);picked={x:b.x,y:b.y};
  scene.cx=b.x;scene.cy=b.y;renderCallout();scene.canvas.focus({preventScroll:true});
 },
 'plan-flip':()=>{if(plan){plan.flipped=!plan.flipped;renderCallout();}},
 commons:()=>show('commons'),
 seasons:()=>{fairDraft=null;show('seasons');},
 'fair-slot':value=>{
  const n=Number(value),picks=fairDraft.picks;
  if(calendar(state).event!==fairDraft.event)return refreshFair();
  if(picks.includes(n))picks.splice(picks.indexOf(n),1);
  else if(picks.length<3)picks.push(n);
  else return toast('Chạm lại một ô đã chọn để bỏ ô đó nhé.');
  renderDialog();
 },
 'fair-again':()=>{fairDraft.replay=true;fairDraft.picks=[];show('seasons');},
 'fair-finish':token=>{
  const picks=[...fairDraft.picks];
  if(picks.length!==3)return toast('Em hãy chọn đủ 3 ô nhé.');
  transact(s=>finishFair(s,token,picks),r=>{
   if(layer!=='seasons')return;
   if(!r.correct)return toast(r.message);
   fairDraft=null;show('seasons');sound('festival');
   toast(r.readOnly?'Đúng rồi! Em đã có dấu hội này.':'Em đã nhận một dấu hội mới!','success');
  });
 },
 'fair-bread':token=>transact(s=>shareBread(s,token),()=>{
  if(layer==='seasons'){renderDialog();sound('good');toast('Đã góp 1 bánh · +3 điểm ngoại giao','success');}
 }),
 space:()=>{flight=newFlight(state);show('space');},
 'flight-option':value=>{
  if(layer!=='space'||busy||flight.done)return;
  const [key,choice]=value.split('/');
  if(!['to','out','back','size'].includes(key))return;
  flight[key]=choice;
  if(key==='out'&&flight.back===choice)flight.back='empty';
  renderDialog();
 },
 fly:token=>transact(s=>fly(s,token),done=>{
  if(layer==='space'){flight.done=done;show('space');sound('good');}
 }),
 'bread-routes':()=>show('bread-routes'),
 'move-bread':token=>transact(s=>moveBread(s,token),()=>{
  show('bread-routes');
  sound('good');
  if(token.endsWith('/return'))toast('Bánh đã về kho.','success');
 }),
 'village-action':v=>transact(s=>changeVillage(s,v),()=>{
  renderDialog();sound('good');
  const special=v.includes('/special/');
  if(special)dialog.querySelector('.local-kitchen summary')?.focus({preventScroll:true});
  toast(special?'Mẻ mới đã vào bếp. Đã dùng 1 kiện dụng cụ.':'Đã ghi vào sổ làng.','success');
 }),
 saves:()=>openSaves(state,stored,warning),
 flowerFair:()=>show('flowerFair'),
 'fair-choice':v=>{const [step,choice]=v.split('/').map(Number);transact(s=>fairDecision(s,step,choice),r=>{if(r.message){toast(r.message);return;}show('flowerFair');sound(step===2?'festival':'good');});},
 'toggle-plot':()=>{compactPlot=!compactPlot;renderCallout();document.querySelector('.plot-toggle')?.focus({preventScroll:true});},
 'fair-review':v=>{const q=state.cup?.skills?.[v];if(q&&state.cup.marks.length===rounds)ask(q.subject,q.skill,true);},
 'visit-work':beginWorkVisit,
 'visit-arrive':()=>{if(scene.visit)scene.visit.atWork=true;},
 'visit-stop':()=>{stopWorkVisit();renderCallout();scene.canvas.focus({preventScroll:true});},
 parent:()=>{reportFilter={};show('parent');},
 duo:()=>{duoStep=0;duoChosen=[];duoRoundNumber=state.duoWins||0;show('duo');},
 'duo-next':()=>{duoStep=Math.min(2,duoStep+1);show('duo');},
 'duo-lamp':v=>{const n=Number(v);if(!duoChosen.includes(n))duoChosen.push(n);renderDialog();},
 'duo-undo':()=>{duoChosen.pop();renderDialog();},
 'duo-check':()=>transact(s=>finishDuo(s,duoRoundNumber,duoChosen),r=>{if(!r.correct){toast('Đọc lại từng lời nhắn rồi gỡ đèn để đổi chỗ nhé.');return;}duoStep=3;show('duo');sound('festival');}),
 'pin-project':v=>transact(s=>{activeVillage(s).planned=v;},()=>{show('build');toast('Đã ghim công trình cho làng này.');}),
 'history-celebrate':v=>transact(s=>celebratePeriod(s,Number(v)),()=>{
  sound('festival');renderDialog();
  focusStage(timeline(state).findIndex(row=>row.period===Number(v)));
  toast('Làng đã hoàn thành hoạt động cộng đồng.','success');
 }),
 grove:()=>show('grove'),
 'grove-serve':()=>show('economy','reserve'),
 'grove-activity':()=>{
  show('development');
  focusStage(timeline(state).findIndex(t=>t.period===periodIndex(state)));
 },
 'grove-find':()=>followTrace(grove(state).index),
 'grove-visit':()=>{
  const garden=grove(state).existing;
  if(garden)goToTile(garden);
 },
 'grove-plan':()=>{
  const {tile}=grove(state);
  if(!tile||busy)return;
  compactPlot=false;
  plan=startPlan(state,'garden');
  goToTile(tile);
  // Leave the suggested site and its path above the phone's confirmation panel.
  if(scene.width<580&&scene.height>640)scene.step(2,2);
 },
 development:()=>show('development'),
 'stage-jump':v=>focusStage(Number(v)),
 'development-study':subject=>{
  const skill=SKILLS[subject].find(skill=>skill.rank<=Math.min(2,state.era+1)&&!appliedSkill(state,subject,skill.id));
  const pending=state.pending?.subject===subject?questionFrom(state):null;
  const resume=pending&&pending.skill===skill?.id;
  ask(subject,skill?.id||'',!resume);
 },
 adviser:()=>show('adviser'),
 'advice-plot':v=>{const [x,y]=v.split(',').map(Number);close();scene.cx=x;scene.cy=y;tileClick({x,y});},
 trail:()=>{trailTokens=[];trailMessage='';show('trail');},
 'trail-view':()=>{close();if(state.active!==state.origin){transact(s=>{s.active=s.origin;},()=>{scene.cx=-1;scene.cy=0;scene.zoom=1.65;});}else{scene.cx=-1;scene.cy=0;scene.zoom=1.65;}},
 'trail-piece':v=>{const q=trail(state);if(q&&trailTokens.length<q.slots){trailTokens.push(q.tokens[Number(v)]);trailMessage='';renderDialog();}},
 'trail-undo':()=>{trailTokens.pop();trailMessage='';renderDialog();},
 'trail-hint':()=>{trailMessage=trail(state)?.hint||'';renderDialog();},
 'trail-check':()=>{const stage=state.puzzleStage||0,tokens=[...trailTokens];transact(s=>unlock(s,stage,tokens),r=>{if(r.correct){trailTokens=[];trailMessage='';sound('good');renderDialog();toast('Mở khóa thành công · +'+r.amount+' '+CURRENCIES[r.subject],'success');}else{trailMessage='Khóa chưa mở. '+trail(state).hint;renderDialog();}});},
 'field-go':travel,'field-action':fieldAction,archive:()=>show('archive'),
 neighbours:()=>show('neighbours'),
 'visit-neighbour':v=>{neighbourIndex=Number(v);show('neighbour');},
 'neighbour-turn':()=>neighbourScene?.turn(1),
 'neighbour-in':()=>neighbourScene?.changeZoom(1),
 'neighbour-out':()=>neighbourScene?.changeZoom(-1),
 'begin-cup':v=>transact(s=>beginCup(s,Number(v)),()=>show('neighbours')),
 'cup-study':()=>{const turn=state.cup?.marks.length??0;ask(state.pending?.subject??subjects[turn%subjects.length]);},
 journal:()=>show('journal'),
 que:()=>{queUi={...queUi,reply:null};music.seq=null;show('que');},
 'que-word':v=>{
  const [n,i]=v.split(':').map(Number),x=sayingNow(state),missed=queUi.reply?.missed||[];
  if(x.n!==n)return;
  if(i!==x.right){queUi.reply={x,missed:[...missed,i]};renderDialog();sound('oops');return;}
  transact(s=>answerSaying(s,n,i),r=>{queUi.reply={x,correct:true,card:r.card};renderDialog();sound('correct');});
 },
 'que-next':()=>{queUi.reply=null;renderDialog();},'que-card':id=>{queUi.open=queUi.open===id?'':id;renderDialog();sound('page');dialog.querySelector('.que-new')?.scrollIntoView({block:'nearest'});},
 'que-look':k=>{queUi.look=k;syncFeast();renderDialog();if(k){close();scene.recenter();toast('Đây là sân làng ngày hội. Mở lại Chuyện quê để trở về hôm nay.');sound('festival');}},
 'que-feast':key=>transact(s=>visitFeast(s,key),r=>{const f=feastNow();renderDialog();bigDay({kicker:'Làng mình vào hội',title:f.name,line:f.story,burst:f.mix,art:feastArt(r.card)});}),
 'que-music':()=>{music={inst:'tranh',seq:null,say:''};show('que-music');},'que-inst':id=>{music={inst:id,seq:null,say:''};renderDialog();audio.note(id,0);},'que-echo':()=>echoPlay(),
 region:openRegion,'region-home':()=>{close();scene.recenter();},'region-visit':v=>{neighbourIndex=Number(v);show('neighbour');},'region-race':v=>raceWith(Number(v)),
 hero:()=>{renaming=false;verdict=null;show('hero');},
 'hero-rename':()=>{renaming=true;renderDialog();dialog.querySelector('#hero-name')?.focus();},
 'hero-name':()=>{const typed=dialog.querySelector('#hero-name')?.value;transact(s=>nameHero(s,typed),()=>{renaming=false;renderDialog();sound('good');toast('Chào thị trưởng '+heroName(state)+'!','success');});},
 'hero-learn':id=>transact(s=>learnCraft(s,id),()=>{renderDialog();sound('coin');const c=heroCrafts.find(x=>x.id===id),r=dialog.querySelector('[data-act=hero-learn][data-value='+id+']')?.closest('article')?.getBoundingClientRect();audio.feedback('build');pop(r?r.left+r.width/2:innerWidth/2,r?r.top:innerHeight/2,c.name,'hot');toast('Em học thêm '+c.name+'.','success');}),
 'hero-case':()=>{verdict=null;if(!caseOpen(state))return show('hero');show('case');},
 'hero-settle':v=>{const [id,i]=v.split(':'),c=caseNow(state);transact(s=>settleCase(s,id,Number(i)),r=>{verdict={c,...r};if(layer!=='case')return;renderDialog();sound('good');dialog.querySelector('.case-page h3,h3')?.focus({preventScroll:true});});},
 tailor:()=>{previewItem=null;show('tailor');},
 'visit-guide':v=>{visiting=Number(v);if(!visiting)travel('cake');else show('visit');},
 'take-path':v=>{const [i,path]=v.split(',').map(Number);transact(s=>takePath(s,i,path),()=>show('visit'));},
 'guide-study':v=>{const i=Number(v),r=state.journal?.[i];if(r)ask(guides[i].paths[r.path][1],'',false,undefined,i);},
 'return-guide':v=>transact(s=>finishVisit(s,Number(v)),()=>{sound('festival');show('visit');}),
 'try-item':v=>{previewItem=Number(v);renderDialog();dialog.querySelector('.fitting-room')?.scrollIntoView({block:'nearest'});},
 'new-rack':v=>transact(s=>changeRack(s,Number(v)),()=>{previewItem=null;renderDialog();}),
 buy:v=>transact(s=>buy(s,Number(v)),()=>{sound('good');renderDialog();toast('Đã cất món mới vào tủ đồ.','success');}),
 wear:v=>transact(s=>wear(s,Number(v)),()=>{previewItem=null;renderDialog();}),

 step:v=>{if(v==='1'&&soundOpen(audio))welcomeSound(audio);setup.phase=Number(v);startScreen('step',v);},
 planet:v=>{setup.planet=v;startScreen('planet',v);},
 terrain:v=>{setup.terrain=v;startScreen('terrain',v);},
 race:v=>{setup.race=v;startScreen('race',v);},
 gender:v=>{setup.gender=v;startScreen('gender',v);},
 start:async()=>{
  if(busy)return;
  if(warning&&!await askChild({title:'Vẫn tạo làng mới?',text:'Bản đang có không đọc được. Em có thể tải dữ liệu gốc trong Sổ lưu làng trước.',yes:'Tạo làng mới',danger:true}))return;
  if(busy)return;
  busy=true;
  const expected=stored;
  const seed=crypto.getRandomValues(new Uint32Array(1))[0];
  try{const draft=newGame(setup.planet,setup.terrain,setup.race,setup.gender,seed);
   // A new village starts at the first page. A grown-up who has already opened every
   // game on this device gets every part of the village too.
   draft.story=beginStory();if(preferences.getItem('lang-mo-het-tro-v1')==='1')draft.story.all=true;
   await exclusive(()=>persist(draft,expected));
   state=draft;enterGame();keepStorage();
  }catch(e){toast(storageMessage(e),'error');}finally{busy=false;}
 },
 build:()=>{filter='all';buildSeen=activeVillage(state).planned||'';show('build');dialog.querySelector('.tray-item[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});},learn:()=>{const pend=state.pending;if(pend){resumeLesson(pend);}else learn.subject='';show('learn');},
 economy:()=>show('economy'),
 'cart-open':()=>approachMam(document.querySelector('#goal [data-act=cart-open]')),
 'mam-start':openCart,
 'mam-back':()=>leaveMam(scene),
 'mam-help':()=>{
  const tip=document.querySelector('#mam-tip');
  tip.hidden=!tip.hidden;
  document.querySelector('[data-act=mam-help]').setAttribute('aria-expanded',String(!tip.hidden));
 },
 'cart-work':task=>{
  const t=trip(state);openCart();
  if(!t.task)actOnCart([state.active,t.rev,'activity',task].join('|'));
 },
 'cart-select':v=>{cartSelected=Number(v);renderDialog();},
 'cart-do':v=>actOnCart(v),
 'cart-listen':()=>{
  if(!window.speechSynthesis||!audio.canSpeak){toast(english(state,trip(state)));return;}
  const voice=new SpeechSynthesisUtterance(english(state,trip(state)));voice.lang='en-GB';voice.rate=.82;audio.speak(voice);
 },
 'pin-upgrade':pos=>transact(s=>{const v=activeVillage(s);if(!v.buildings[pos]||!upgrades(v.buildings[pos]))return 'Hãy chọn công trình khác.';v.promise=pos;},()=>{renderCallout();toast('Đã hẹn cho buổi sau.');}),
 'decorate':v=>economyAction(v,(s,k,n)=>decorate(s,k,Number(n))),
 'specialty':v=>economyAction(v,(s,k)=>pickSpecialty(s,k)),
 'practical-order':v=>economyAction(v,(s,k,n)=>practicalOrder(s,k,Number(n))),
 'school-order':v=>economyAction(v,(s,k)=>schoolOrder(s,k)),
 'send-cargo':v=>economyAction(v,(s,era,k,sent)=>sendCargo(s,Number(era),k,Number(sent))),
 'choose-stall':v=>economyAction(v,(s,k,n)=>chooseStall(s,k,Number(n))),
 'joint-delivery':v=>economyAction(v,(s,n)=>jointDelivery(s,Number(n))),
 villagers:()=>show('villagers'),
 'talk-resident':v=>openResident(Number(v)),
 'visit-friend':v=>openResident(Number(v),conversation?.id),
 'resident-gift':giveResident,
 'resident-topic':v=>{if(!currentSpeaker())return show('villagers');conversation.reply='';conversation.prize=null;conversation.topic=v;conversation.from=undefined;refreshConversation();},
 'space-village':()=>{
  const draft=structuredClone(state);
  if(!spaceVillage(activeVillage(draft)))return;
  askChild({title:'Giãn nhà, trường và vườn?',text:'Game sẽ sao lưu bố cục cũ trong Sổ lưu làng.\nCấp công trình và tài nguyên được giữ nguyên.',yes:'Giãn bố cục'}).then(ok=>{if(ok)replaceWorld(draft);});
 },
 'resident-follow':()=>{
  const walker=currentSpeaker();if(!walker)return show('villagers');
  close();picked=null;plan=null;
  if(scene.visit?.follow&&scene.visit.walker===walker){scene.canvas.focus({preventScroll:true});return;}
  scene.visit={follow:true,walker,name:identity(walker,activeVillage(state),localPeople()).name,destination:getBuildName(walker.job.type,state.race)};
  scene.residentId=walker.id;
  renderCallout();scene.canvas.focus({preventScroll:true});
 },
 'resident-work':()=>{const w=currentSpeaker();if(!w)return show('villagers');close();scene.cx=w.job.x;scene.cy=w.job.y;tileClick({x:w.job.x,y:w.job.y});},
 'help-resident':assistSpeaker,
 'lend-hand':lendHand,
 'car-close':()=>{scene.car=scene.ride=null;renderCallout();scene.canvas.focus({preventScroll:true});},'car-off':()=>{scene.ride=null;renderCallout();document.querySelector('[data-act=car-ride]')?.focus({preventScroll:true});},
 'car-ride':()=>{if(!scene.car)return;scene.ride=scene.car;scene.zoom=Math.max(scene.zoom,1.5);sound('wheel');renderCallout();document.querySelector('[data-act=car-off]')?.focus({preventScroll:true});},
 road:()=>show('road'),dino:()=>{dinoSaid='';show('dino');},guild:()=>show('guild'),
 'road-go':id=>goRoad(id),'road-lead':id=>{show('road');goRoad(id);},'road-again':id=>playRiddle(id,false),
 'road-parade':()=>showHome(),
 'dino-care':careDino,'dino-name':renameDino,
 'dino-find':()=>{close();const p=dinoSpot(scene,0);if(!p){toast('Quanh ruộng hết đất trống rồi. Em chừa hai ô cỏ cạnh nhau cho nó nhé.');return;}scene.cx=p.x+.4;scene.cy=p.y;scene.zoom=1.65;scene.canvas.focus({preventScroll:true});},
 'guild-pick':id=>transact(s=>chooseGuild(s,id),()=>{sound('festival');if(layer!=='guild')return;renderDialog();toast('Từ nay là '+guilds[id].name.toLowerCase()+'. Đóng bảng để ngắm làng.','success');dialog.querySelector('[data-act=guild-pick][data-value='+id+']')?.focus({preventScroll:true});}),
 'stall-open':v=>{openStall(v);show('stall');},
 stall:v=>stallAct(v,{state,transact,sound:kind=>sound(kind),answer:dialog.querySelector('#stall-answer')?.value,redraw:from=>{
  if(layer!=='stall')return;
  renderDialog();
  const moved=/^(trade|settle|finish|close|tab)/.test(from);
  const target=!moved&&[...dialog.querySelectorAll('[data-act=stall]')].find(b=>b.dataset.value===from&&!b.disabled)||dialog.querySelector('.stall-body .stall-note[role=status], .stall-body h3, .stall-tab[aria-pressed=true]');
  if(!target)return;
  if(target.tagName!=='BUTTON')target.tabIndex=-1;
  target.focus({preventScroll:true});
  if(moved||from.startsWith('thing'))target.scrollIntoView({block:'center'});
 }}),
 'shift-report':()=>show('shift-report'),
 'work-step':value=>{
  if(!scene.production?.replay)return;
  scene.production.step=value==='auto'?undefined:Number(value);
  scene.production.start=scene.clock||0;
  for(const control of document.querySelectorAll('[data-act="work-step"]'))control.setAttribute('aria-pressed',String(control.dataset.value===value));
 },
 'watch-shift':index=>{
  const site=scene.receipt?.sites[Number(index)];
  if(!canReplay(activeVillage(state),site))return show('shift-report');
  close();stopWorkVisit();plan=null;picked=null;renderCallout();
  scene.cx=site.x;scene.cy=site.y;scene.zoom=2.5;
  scene.startProduction([site],true);
  document.querySelector('#build-callout').innerHTML=replayCard(site,getBuildName(site.type,state.race),button,round,scene.period,scene.reduce);
  const controls=document.querySelectorAll('[data-act="work-step"]');
  scene.production.controls=controls;
  controls[scene.reduce?2:3].setAttribute('aria-pressed','true');
 },
 'plan-shift':value=>{
  const [key,arg]=value.split('/');
  if(key==='recipe'){shiftChoice.recipe=arg;shiftChoice.batches=1;}
  if(key==='batches')shiftChoice.batches=Number(arg);
  if(key==='kind')shiftChoice.kind=arg;
  if(key==='size')shiftChoice.one=arg==='one';
  renderDialog();
 },
 'serve-town':value=>transact(s=>openShift(s,value),()=>{show('shift-report');sound('good');}),
 barter:()=>transact(s=>barter(s,activeVillage(s)),()=>{show('economy');toast('Đã đổi ba giỏ thực phẩm lấy một kiện dụng cụ.');}),
 crop:op=>transact(s=>tend(s,activeVillage(s),op),()=>{show('economy');sound('good');}),
 'wild-view':()=>{close();const trail=scene.woodTrail;if(trail.length){[scene.cx,scene.cy]=trail[Math.floor(trail.length*.7)];scene.zoom=2;}},
 'see-service':()=>{close();scene.cx=-1;scene.cy=0;scene.zoom=Math.max(1.6,scene.zoom);picked={x:-1,y:0};plan=null;renderCallout();},
 'check-update':()=>offline.check(),'open-update':()=>offline.openUpdate(),'install-game':()=>offline.install(),
 'story-tip':text=>{close();scene.recenter();toast(text);},
 'story-next':()=>{earned=[];close();setTimeout(tellStory,240);},
 'task-voice':id=>{audio.tell('viec-'+id);},
 tale:id=>{const c=storyBook.find(c=>id.endsWith('-'+c.id));if(c)playScene({chapter:c,part:id.startsWith('mo-')?'open':'close',audio,calm:calm()});},
 village:()=>show('village'),quest:()=>show('quest'),world:()=>show('world'),settings:()=>show('settings'),'notice-on':()=>notices.on(),'notice-off':()=>notices.off(),'notice-try':()=>notices.test(),about:()=>show('about'),reset:()=>show('reset'),
 coordinates:()=>show('coordinates'),close:()=>close(),filter:v=>{filter=v;renderDialog();},
 'build-see':seeBuilding,
 'build-pick':v=>{
  if(BUILDINGS[v].era>state.era){showError(`Em cần đạt thời kỳ ${ERAS[BUILDINGS[v].era]} để xây công trình này.`);return;}
  document.querySelector('.toast').classList.remove('visible');
  compactPlot=false;plan=startPlan(state,v);picked=null;close();renderCallout();scene.canvas.focus({preventScroll:true});
 },
 'cancel-build':cancelPlan,
 'commit-build':()=>{
  if(!picked||!plan||busy)return;
  const draft={...plan},tile={...picked};
  transact(s=>{const r=applyPlan(s,draft,tile);if(!r&&!draft.source)quicken(s,activeVillage(s).buildings[key(tile.x,tile.y)]);return r;},()=>{
   plan=null;picked=tile;renderCallout();sound('build');
   if(!draft.source)scene.constructionFx={...tile,start:scene.clock||0};
   toast(draft.source?'Đã lưu cách bố trí mới.':'Đội thợ đã nhận việc xây '+getBuildName(draft.type,state.race).toLowerCase()+'.','success');
  });
 },
 upgrade:track=>{
  if(!picked)return;
  const {x,y}=picked;
  stopWorkVisit();
  const planet=state.active,level=activeVillage(state).buildings[key(x,y)]?.level;
  transact(s=>s.active===planet&&activeVillage(s).buildings[key(x,y)]?.level===level?upgrade(s,x,y,track)||(quicken(s,activeVillage(s).buildings[key(x,y)]),''):'Công trình đã thay đổi.',()=>{renderCallout();scene.constructionFx={x,y,start:scene.clock||0};sound('build');toast(contribution(activeVillage(state).buildings[key(x,y)],state.race)+'.','success');});
 },
 'turn-world':()=>{scene.turn(1);if(plan)renderCallout();},
 'zoom-in':()=>scene.changeZoom(1),'zoom-out':()=>scene.changeZoom(-1),overview:()=>scene.overview(),centre:()=>{if(scene.watch)cancelPlan();scene.onManualPan();scene.recenter();},
 'zoom-region':()=>{close();scene.zoom=.52;scene.recenter();},
 'choose-subject':()=>{learn.subject='';show('learn');},
 'study-subject':v=>ask(v),
 'story-start':()=>villageStory(state).episode===1&&field(state).garden<4?travel('garden'):ask(dailyQuest(state).subject),
 'scratch-toggle':()=>{learn.pad=!learn.pad;renderDialog();},
 'erase-pad':()=>{learn.strokes=[];renderDialog();},
 'mark-word':v=>{const i=Number(v);learn.marks??=new Set();if(learn.marks.has(i))learn.marks.delete(i);else learn.marks.add(i);renderDialog();},
 listen:()=>{
  const q=learn.result?.q??questionFrom(state);
  if(!q?.passage||!window.speechSynthesis)return;
  if(!audio.canSpeak){toast('Em có thể bật Lời nói trong Cài đặt.');return;}
  const read=new SpeechSynthesisUtterance(q.passage.replace('____',learn.chosen||'blank'));
  read.lang='en-GB';read.rate=.84;audio.speak(read);
 },
 'next-question':()=>ask(learn.subject,learn.skill,true),
 'word-basket':v=>{if(!learn.result?.correct){learn.basket=Number(v);renderDialog();}},
 'pack-word':v=>{
  const q=questionFrom(state);if(!q||learn.result?.correct)return;
  const slot=learn.basket??0;learn.baskets??=['',''];
  learn.baskets[slot]=pieces(q,'pair')[Number(v)];learn.basket=1-slot;
  learn.chosen=learn.baskets.every(Boolean)?joinPieces(q,'pair',learn.baskets):'';
  learn.result=null;renderDialog();
 },
 'edit-lamp':v=>{
  const selected=dialog.querySelector('.lantern-wire [aria-pressed=true]');
  const lamp=dialog.querySelector('.lantern-wire [data-value="'+v+'"]');
  selected?.setAttribute('aria-pressed','false');
  if(lamp!==selected)lamp.setAttribute('aria-pressed','true');
 },
 'hang-digit':v=>{
  const lamp=dialog.querySelector('.lantern-wire [aria-pressed=true]');
  if(learn.result?.correct||(!lamp&&learn.chosen.length>=12))return;
  if(lamp){
   const i=Number(lamp.dataset.value);
   learn.chosen=learn.chosen.slice(0,i)+v+learn.chosen.slice(i+1);
  }else learn.chosen+=v;
  learn.result=null;renderDialog();
 },
 'unhang':()=>{if(!learn.result?.correct){learn.chosen=learn.chosen.slice(0,-1);learn.result=null;renderDialog();}},
 'fill-garden':v=>{
  const q=questionFrom(state);if(!q||learn.result?.correct)return;
  learn.planted=Number(v);learn.chosen=v+'/'+q.answer.split('/')[1];learn.result=null;renderDialog();
 },
 'use-choices':()=>{learn.choice=true;learn.chosen='';learn.result=null;renderDialog();},
 extract:v=>{
  if(learn.result?.correct)return;
  const q=questionFrom(state),i=Number(v),r=learn.range;
  learn.range=r?.length===1?[r[0],i]:[i];
  learn.chosen=clean(words(q.passage).slice(Math.min(...learn.range),Math.max(...learn.range)+1).join(' '));
  learn.result=null;renderDialog();
 },
 piece:v=>{
  if(learn.result?.correct)return;
  const q=questionFrom(state),kind=challenge(q),bank=pieces(q,kind);
  learn.ids??=[];if(learn.ids.includes(Number(v)))return;
  learn.ids.push(Number(v));learn.chosen=joinPieces(q,kind,learn.ids.map(i=>bank[i]));learn.result=null;renderDialog();
 },
 'undo-piece':()=>{
  const q=questionFrom(state);if(!q)return;
  const kind=challenge(q),bank=pieces(q,kind);
  learn.range=null;learn.ids?.pop();learn.chosen=joinPieces(q,kind,(learn.ids||[]).map(i=>bank[i]));learn.result=null;renderDialog();
 },
 'pick-answer':v=>{
  const q=questionFrom(state);
  if(!q||learn.result?.correct)return;
  learn.chosen=q.options[Number(v)];learn.result=null;renderDialog();
 },
 hint:()=>useLessonHelp('hint'),
 'lesson-step':()=>useLessonHelp('step'),
 'lesson-try':v=>useLessonHelp('try',v),
 'lesson-solution':()=>useLessonHelp('solution'),
 'lesson-replace':()=>useLessonHelp('replace'),
 'check-answer':()=>{
  const q=questionFrom(state),option=learn.chosen,lesson=learn;
  if(!q||!option||q.id!==learn.subject+'-'+learn.serial)return;
  transact(s=>{
   const before=dailyQuest(s).progress;
   const result=submitLesson(s,q.id,option,Object.fromEntries(subjects.map(k=>[k,SUBJECTS[k].award])),!learn.choice&&challenge(q)!=='choice',lesson.ids);
   if(result.error)return result;
   result.advanced=dailyQuest(s).progress>before;
   result.cupChanged=recordCup(s,result.correct,q);return result;
  },result=>{
   if(layer!=='learn'||learn!==lesson||learn.subject!==q.subject)return;
   learn.reaction=teu.answer(result.correct,learn.retried);
   if(!result.correct)learn.retried=true;
   learn.result=result;learn.advanced=result.advanced;renderDialog();
   const card=dialog.querySelector('.reaction');
   card.classList.add('react-now');
   card.focus({preventScroll:true});
   card.scrollIntoView({block:result.correct?'start':'nearest',behavior:'instant'});
   buzz(result.correct?'cheer':'oops');teu.lesson(result.correct,card,learn.reaction.id);
   if(result.correct)flyReward(dialog,dialog.querySelector('.reaction .price')||card,q.subject,result.amount,state.wallet[q.subject],icon(SUBJECTS[q.subject].icon),number);
   if(result.correct)announce.textContent=`Em nhận ${result.amount} ${SUBJECTS[q.subject].currency}.`;
  });
 },
 claim:v=>{
  const st=villageStory(state);
  transact(s=>claim(s,v),()=>{
   if(v!==st.task.id){renderDialog();sound('good');toast('Phần thưởng đã vào kho chung.','success');return;}
   close();scene.recenter();scene.revealEpisode=st.episode;scene.revealTime=scene.clock||0;
   sound('festival');
   document.querySelector('#reveal').innerHTML=`<article class="village-reveal"><img alt="" src="${st.art}"><div><small>${st.book.title}</small><strong>${st.done}</strong>${price(st.task.reward)}${st.episode===0?colourChoices():''}</div>${round('end-reveal','close','Đóng lời nhắn')}</article>`;
  });
 },
 'lantern-colour':v=>{
  const entry=lanternColours[Number(v)];if(!entry)return;
  scene.lanternColour=entry[1];preferences.setItem('lang-lantern-'+state.seed,v);
  document.querySelectorAll('[data-act="lantern-colour"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===v)));
 },
 'end-reveal':()=>document.querySelector('#reveal').replaceChildren(),
 settle:v=>{worldForm={planet:v,terrain:'valley'};show('settle');},
 'settlement-terrain':v=>{worldForm.terrain=v;renderDialog();},
 found:()=>{
  const {planet,terrain}=worldForm;
  transact(s=>found(s,planet,terrain),()=>{close();syncGame(true);sound('build');toast(`Em đã lập làng trên ${PLANETS[planet].name}.`,'success');});
 },
 'switch-world':v=>transact(s=>{if(!s.worlds[v])return 'Làng này chưa được mở.';s.active=v;return '';},()=>{close();syncGame(true);}),
 'expand-land':()=>transact(s=>expand(s),()=>{renderDialog();toast('Làng đã có thêm đất xây dựng.','success');}),
 'change-sign':id=>{
  const input=dialog.querySelector('#coord-'+id);
  if(Number.isFinite(input.valueAsNumber))input.value=-input.valueAsNumber;
 },
 'coordinate-confirm':()=>{
  const x=document.querySelector('#coord-x').valueAsNumber,y=document.querySelector('#coord-y').valueAsNumber,r=activeVillage(state).radius;
  if(!Number.isInteger(x)||!Number.isInteger(y)||Math.abs(x)>r||Math.abs(y)>r){showError('Em hãy nhập hai số nguyên trong phạm vi làng.');return;}
  goToTile({x,y});
 },
 'square-show':()=>{close();startSquareShow(scene);},
 'join-event':()=>{const e=scene.event;if(!joinEvent(scene))return;scene.eventChanged(null);sound('good');toast(e.words[2],'success');},
 'locate-mayor':()=>{close();scene.locateMayor();},
 fullscreen:()=>toggleFullscreen(),
 mute:()=>audio.update('muted','on',!audio.mix.muted),
 export:()=>download(encodeSave(state)),
 'reset-confirm':()=>replaceWorld(null)
};
app.addEventListener('click',e=>{
 const target=e.target.closest('button[data-act]');
 if(target?.matches('.yard-work [aria-disabled=true]'))return;
 if(target&&mode==='game'&&state&&!canUse(state,target.dataset.act))return notYet(doorFor(target.dataset.act));
 if(target)menuActions[target.dataset.act]?.(target.dataset.value);
});
app.addEventListener('dragstart',e=>{
 const b=e.target.closest('[data-cart-basket]');if(b&&!loadingYard)e.dataTransfer.setData('text/x-cart-basket',b.dataset.cartBasket);
});
app.addEventListener('dragover',e=>{if(e.target.closest('[data-cart-side]'))e.preventDefault();});
app.addEventListener('drop',e=>{
 const side=e.target.closest('[data-cart-side]');if(!side||loadingYard)return;
 e.preventDefault();const i=e.dataTransfer.getData('text/x-cart-basket');
 if(!['0','1','2'].includes(i))return;
 const [planet,rev]=side.dataset.value.split('|');actOnCart([planet,rev,'place',i+','+side.dataset.cartSide].join('|'));
});
app.addEventListener('toggle',e=>{if(!e.target.isConnected)return;if(e.target.matches('.model-case'))learn.modelOpen=e.target.open;if(e.target.matches('.study-settings'))learn.settingsOpen=e.target.open;},true);
app.addEventListener('input',e=>{
 const input=e.target;
 if(input.id==='lesson-number'){
  // Avoid rebuilding the dialog and interrupting the on-screen keyboard.
  const valid=/^\d{0,12}$/.test(input.value);
  learn.chosen=valid?input.value:'';
  learn.result=null;
  input.setAttribute('aria-invalid',String(!valid));
  dialog.querySelector('#number-error').textContent=valid?'':'Chỉ nhập các chữ số từ 0 đến 9.';
  dialog.querySelector('.lantern-wire').innerHTML=lanternDigits(learn.chosen);
  dialog.querySelector('[data-act="check-answer"]').disabled=!learn.chosen;
  dialog.querySelector('.reaction')?.remove();
  return;
 }
 if(input.name==='ribbon')updateCord(dialog);
 if(input.dataset.channel){audio.update(input.dataset.channel,'on',input.checked);return;}
 if(input.dataset.volume){audio.update(input.dataset.volume,'level',Number(input.value)/100);return;}
 if(input.id==='buzz'){setBuzz(input.checked);return;}
 if(input.id==='teu-on'){setTeu(input.checked);if(input.checked)teu.say('chao');else teu.hide();return;}
 if(input.id==='reduce-field'){preferences.setItem('lang-motion',input.checked?'reduce':'auto');motion();return;}
 if(!input.dataset.model)return;
 const q=learn.result?.q??questionFrom(state);if(!q)return;
 learn.modelValue=Number(input.value);
 const box=input.closest('.math-model'),total=Number(input.max);
 if(input.dataset.model==='split'){
  const second=total-learn.modelValue,bar=box.querySelector('.split-bars i');
  bar.style.width=100*learn.modelValue/total+'%';bar.textContent=learn.modelValue;
  box.querySelector('.split-bars b').textContent=second;box.querySelector('output').textContent=`Hai tổ chênh nhau ${learn.modelValue-second} đồ vật.`;
 }else{
  box.querySelectorAll('.fraction-garden i').forEach((v,i)=>v.classList.toggle('painted',i<learn.modelValue));
  box.querySelector('output').textContent=`Đã tô ${learn.modelValue} trong ${total} phần bằng nhau.`;
 }
});
app.addEventListener('keydown',e=>{
 if(scene?.mamFocus&&!dialog.open&&e.key==='Escape'){e.preventDefault();leaveMam(scene);return;}
 if((plan||scene?.watch)&&!dialog?.open&&e.key==='Escape'){e.preventDefault();cancelPlan();}
});
app.addEventListener('change',async e=>{
 if(e.target.dataset.bao)return notices.change(e.target);
 if(e.target.id==='story-all'){const on=e.target.checked;return transact(s=>{if(!s.story||s.story.old)return;if(on)s.story.all=true;else delete s.story.all;},()=>{earned=[];syncGame(false);renderDialog();});}
 const {id,value}=e.target;
 if(layer==='parent'&&(id==='report-days'||id==='report-subject')){
  reportFilter={days:Number(dialog.querySelector('#report-days').value),subject:dialog.querySelector('#report-subject').value};
  renderDialog();
  document.getElementById(id).focus();
  return;
 }
 if(plan&&(id==='plan-gate'||id==='plan-ornament')){
  if(id==='plan-gate')plan.gate=value===''?undefined:Number(value);
  else plan.ornament=value==='none'?undefined:value;
  renderCallout();document.getElementById(id).focus({preventScroll:true});return;
 }
 if(e.target.id==='map-mode'){
  scene.setGraphics(e.target.value);
  preferences.setItem('lang-map-mode',scene.budget.mode);
  close();toast('Đã đổi chế độ vẽ bản đồ.');return;
 }
 if(id==='wild-hour'&&scene.watch){
  scene.watch.preview=value;scene.watch.previewStart=Math.floor(Date.now()/1000);return;
 }
 if(e.target.id==='day-preview'&&scene.visit?.follow){
  scene.visit.preview=e.target.value;scene.visit.previewStart=Math.floor(Date.now()/1000);return;
 }
 if(e.target.id==='sky-preset'){
  scene.skyPreset=e.target.value;
  if(scene.visit?.follow){scene.visit.preview='';renderCallout();}
  close();return;
 }
 if(e.target.id==='study-difficulty'){ask(learn.subject,learn.skill,true,e.target.value);return;}
 if(e.target.id==='study-skill'){ask(learn.subject,e.target.value,true);return;}
});
window.addEventListener('beforeprint',()=>preparePrint(dialog));
window.addEventListener('storage',e=>{
 if(e.key!==STORAGE_KEY&&e.key!==null)return;
 const {state:current,raw}=inspect();
 if(raw===stored)return;
 if(!current||!state||current.seed!==state.seed||mode!=='game'){location.reload();return;}
 if(scene.watch)cancelPlan();
 if(plan){cancelPlan();toast('Làng vừa thay đổi ở thẻ khác. Em hãy chọn lại ô.');}
 stored=raw;
 const moved=current.active!==state.active;
 state=current;syncGame(moved);
 if(layer==='model'){
  close();
  toast('Làng vừa thay đổi ở thẻ khác. Em hãy mở lại sa bàn.');
 }
 if(layer==='space'){
  close();
  toast('Làng đã thay đổi ở thẻ khác. Em hãy xem lại chuyến tàu.');
 }
 if(layer==='room'){
  close();
  toast('Làng đã thay đổi ở thẻ khác. Em hãy vào lại phòng.');
 }
 if(layer==='economy')shiftChoice={};
 if(layer==='learn'&&learn.subject&&current.pending?.subject!==learn.subject){learn.subject='';learn.result=null;}
 if(layer==='learn'&&learn.subject&&current.pending&&current.pending.serial!==learn.serial)resumeLesson(current.pending);
 if(dialog.open&&layer)renderDialog();
});
// A transaction persists synchronously before its UI result. Never save a stale tab
// over another one, or discard a form/placement that exists only on this page.
function canRestart(manual){
 if(busy||warning||plan||document.querySelector('.save-panel[open],.river[open],.post[open],.kd[open],.fm[open],.ft[open],.mg[open],.from-fest[open],.rd[open],.st[open],.show-bar'))return false;
 if(mode==='setup'&&setup.phase!==0)return false;
 if(layer&&!(manual&&layer==='settings'))return false;
 if(!manual&&(state?.pending||picked||scene?.watch||scene?.visit||scene?.production||scene?.mamFocus))return false;
 try{return stored!==undefined&&localStorage.getItem(STORAGE_KEY)===stored;}
 catch{return false;}
}
const offline=connectOffline(toast,canRestart,!!state);
const notices=phoneNotices(()=>state,text=>{
 if(layer==='settings'&&dialog?.open)renderDialog();
 const said=dialog?.querySelector('.notice-said');
 if(said)said.textContent=text;else toast(text);
});
// A tapped notice leads to what it talked about, unless the child is busy.
const openNotice=place=>{if(state&&mode==='game'&&['dino','road','quest'].includes(place)&&!document.querySelector('dialog[open]'))show(place);};
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.type==='notice-open')openNotice(e.data.open);});
const called=location.hash.startsWith('#mo=')?location.hash.slice(4):'';
if(called)history.replaceState(null,'',location.pathname+location.search);
const home=location.hash==='#home';
if(home)history.replaceState(null,'',location.pathname+location.search);
if(state&&!home){enterGame();mirror(state,true);keepStorage();}else startScreen();
offline.presentNotes();
liftSplash(app);
setInterval(tellStory,1500);
openNotice(called);
