const systemPanel=document.createElement('aside');systemPanel.className='system-panel';systemPanel.setAttribute('aria-label','Системная область');
systemPanel.innerHTML=`
 <div class="system-device"><span class="system-device-icon"><img src="assets/system-monitor.svg" alt=""></span><span class="system-device-caption">1024х768 рх монитор</span></div>
 <div class="system-box"><div class="system-white" role="radiogroup" aria-label="Тип окна">
  <button class="system-radio" role="radio" data-system-type="background" aria-checked="true">Фон</button><button class="system-radio" role="radio" data-system-type="color" aria-checked="false">Цвет</button><button class="system-radio" role="radio" data-system-type="trigger" aria-checked="false">Вызывающий элемент</button>
 </div></div>
 <div class="system-box system-configuration">
 <div class="system-implementation" aria-label="Версия компонента">
  <div class="system-mode" role="group" aria-label="Версия компонента"><button data-implementation="improved" aria-pressed="true">Доработки</button><button data-implementation="current" aria-pressed="false">Как сейчас</button></div>
 </div>
 <div class="system-appearance" data-system-section="background" aria-label="Компоновка окна">
  <div class="system-caption">Компоновка окна</div>
  <div class="system-mode" role="group" aria-label="Компоновка окна"><button data-window-layout="1" aria-pressed="false" >Три точки</button><button data-window-layout="2" aria-pressed="true">Список</button><button data-window-layout="3" aria-pressed="false" hidden disabled>вариант 3</button><button data-window-layout="4" aria-pressed="false">Тумблер</button></div>
  <div class="system-caption" data-navigation-control>Навигация для Картинки или видео</div>
  <div class="system-mode" role="group" aria-label="Навигация для Картинки или видео" data-navigation-control><button data-window-navigation="back" aria-pressed="true">Кнопка назад</button><button data-window-navigation="chip" aria-pressed="false">Чипса</button></div>
 </div>
 </div>
 <div class="system-box" data-system-section="background">
  <div class="system-mode" aria-label="Доступные медиа"><button data-media-mode="video" aria-pressed="true">с видео</button><button data-media-mode="photo" aria-pressed="false">только картинка</button></div>
  <div class="system-white" role="radiogroup" aria-label="Состояние фона">
   <button class="system-radio" role="radio" data-system-state="first" aria-checked="true">Первый вход</button>
   <button class="system-radio" role="radio" data-system-state="typical" aria-checked="false">Типовое</button>
   <button class="system-radio nested" role="radio" data-system-state="history" aria-checked="false">Есть история. Нет своих</button>
   <button class="system-radio nested" role="radio" data-system-state="saved" aria-checked="false">Есть история. Есть свои</button>
   <button class="system-radio" role="radio" data-system-state="max" aria-checked="false">Максимальное</button>
  </div>
  <div class="system-caption">Функционал</div>
  <div class="system-white system-functionality" aria-label="Функционал фона">
   <label><input type="checkbox" data-background-feature="photo" checked><span>Картинка</span></label>
   <label><input type="checkbox" data-background-feature="video" checked><span>Видео</span></label>
   <label><input type="checkbox" data-background-feature="texture" checked><span>Текстура (для Цвет в Фон)</span></label>
   <label><input type="checkbox" data-background-feature="effects"><span>Размытие (для Цвет в Фон)</span></label>
  </div>
  <div class="system-caption">Сценарии</div>
  <div class="system-white" role="radiogroup" aria-label="Сценарий фона">
   <button class="system-radio" role="radio" data-system-state="color" aria-checked="false">Настройка цвета</button>
   <button class="system-radio" role="radio" data-system-state="photo" aria-checked="false">Настройка картинки</button>
   <button class="system-radio" role="radio" data-system-state="video" aria-checked="false">Настройка видео</button>
  </div>
 </div>
 <div class="system-box system-gradient-variants" data-system-section="background">
  <div class="system-caption">Варианты выбора начального<br>цвета градиента</div>
  <div class="system-mode" role="group" aria-label="Варианты выбора начального цвета градиента"><button data-gradient-color-variant="window" aria-pressed="false">окно</button><button data-gradient-color-variant="row" aria-pressed="true">строка</button><button data-gradient-color-variant="row2" aria-pressed="false">строка 2</button></div>
 </div>
 <div class="system-box system-color-options" data-system-section="color" aria-label="Настройки цвета" hidden>
  <h2 class="system-heading">Произвольный цвет<br>с выбором из готовых</h2>
  <div class="system-white"><button class="system-radio" role="radio" data-color-state="first" aria-checked="true">Первый вход</button><button class="system-radio" role="radio" data-color-state="typical" aria-checked="false">Типовое</button></div>
  <div class="system-caption">Настройки</div><div class="system-white"><button class="system-radio" role="radio" data-color-state="none" data-color-none aria-checked="false">С элементом "Без цвета"</button></div>
  <h2 class="system-heading">Произвольный цвет<br>без выбора из готовых</h2>
  <div class="system-white" role="radiogroup" aria-label="Произвольный цвет без выбора из готовых"><button class="system-radio" role="radio" data-color-state="absolute" aria-checked="false" aria-describedby="system-absolute-caption">Типовое</button><div class="system-radio-caption" id="system-absolute-caption">в абсолюте</div><button class="system-radio" role="radio" data-color-state="primary" aria-checked="false" aria-describedby="system-primary-caption">Максимальное</button><div class="system-radio-caption" id="system-primary-caption">только для палитр на inside</div></div>
 </div>
 <div class="system-box system-contacts">
  <div class="system-contact"><img src="assets/system-designer.svg" alt=""><div class="system-contact-details"><span>Хорошева Елизавета</span><a class="system-link" href="https://online.saby.ru/opendoc.html?guid=019ed4f2-cfc4-763a-9d8e-5cae6800bbc9&amp;client=3" target="_blank" rel="noopener noreferrer">Согласование макета</a><div class="system-documentation"><a class="system-link" href="https://online.sbis.ru/page/kbase_entity/e21d444a-6582-4d78-a5b9-575d34825fd3?folderId=82f63ae4-9e32-433c-9f9e-a51f708ca628" target="_blank" rel="noopener noreferrer">Описание</a><div class="system-platform-links"><span class="system-platform-icon"><img src="assets/system-web.svg" alt=""></span><a class="system-link" href="https://wi.saby.ru/page/autodoc-ts/ExtControls/richColorPicker/BackgroundDecoration" target="_blank" rel="noopener noreferrer">API</a><a class="system-link" href="https://link.sbis.ru/page/kbase_entity/9493ce80-3092-4d1c-951a-90344850714d?folderId=3c0ac82a-5f79-4ea5-be5c-550eb7d263b8" target="_blank" rel="noopener noreferrer">WI</a></div></div></div></div>
  <div class="system-contact system-developer"><img src="assets/system-web.svg" alt=""><div class="system-contact-details"><span>Бегунов Андрей</span><div class="system-task-links"><span class="system-task-caption">Доработка (загрузка видео, выбор размытия у цвета)</span><a class="system-link" href="https://stage.saby.ru/uuid/019fdc49-11e6-78ad-8261-baee2ea074ce/page/stage-main" target="_blank" rel="noopener noreferrer">Спринт</a></div><div class="system-task-links"><span class="system-task-caption">Основная задача, с согласованием</span><a class="system-link" href="https://project.saby.ru/uuid/77d9c1fb-c2c6-40db-9bb1-d7b977a38221/page/project-main" target="_blank" rel="noopener noreferrer">Проект</a></div></div></div>
 </div>`;
const demoLayout=document.createElement('div');demoLayout.className='demo-layout';$('.editor').before(demoLayout);demoLayout.append($('.editor'),systemPanel);
let mediaVideoAllowed=true,systemState='first',systemColorDraft=null;
const fixtureColor=(color,extra={})=>({color,alpha:100,...extra});
const fixtureGradient=(first,second,extra={})=>fixtureColor(first,{gradient:{type:'linear',angle:124,start:0,end:100,radius:50,colors:[first,second],alphas:[100,100],...extra}});
// Values and order from the typical/maximum frames in Figma.
const systemSavedFixtures=[
 fixtureColor('#FFFBE3'),fixtureGradient('#47B4CD','#47B4CD',{angle:123.69006843,start:35.647,end:83.824,alphas:[15,100]}),fixtureColor('#FFF8EB',{texture:3,swatchTextureSize:'193.5px 28px'}),fixtureColor('#03A2FE'),
 fixtureColor('#E59545'),fixtureColor('#D8B575'),fixtureColor('#47382F'),fixtureColor('#EDEAFA'),fixtureColor('#B3A5FB'),fixtureColor('#512EBB'),
 fixtureGradient('#47382F','#F9F4EF',{angle:123.69006843,start:35.647,end:83.824}),fixtureGradient('#66BACC','#FF00C7',{angle:180,start:40.104}),fixtureGradient('#B8C5C5','#AF04FF',{angle:180,alphas:[100,0]}),
 fixtureColor('#74675F'),fixtureColor('#000000',{alpha:50}),fixtureColor('#E0C491'),fixtureColor('#FD9A71')
];
const systemGreenGradient=fixtureGradient('#4DD66B','#00639C',{angle:52.43140938,start:37.169,end:61.936});
const systemWarmGradient=fixtureGradient('#CC3D00','#FACB5A',{type:'radial',radius:48.24});
const systemHistoryFixtures=[
 fixtureColor('#D8B575'),fixtureColor('#47382F'),systemGreenGradient,fixtureColor('#EEEBFF',{texture:6,swatchTextureSize:'193.5px 28px'}),systemWarmGradient
];
const systemMaximumHistoryFixtures=[
 systemGreenGradient,fixtureColor('#5191DC'),fixtureColor('#BBD3F6'),fixtureColor('#FF1756',{alpha:55}),fixtureColor('#EEEBFF',{texture:6,swatchTextureSize:'193.5px 28px'}),systemWarmGradient,
 fixtureColor('#1DA11D'),fixtureColor('#6AD77D'),fixtureColor('#B3A5FB',{alpha:50}),fixtureColor('#3563E9'),fixtureColor('#21856B'),fixtureColor('#9454C4')
];
function refreshSystemCollections(){renderSaved();syncPin();if(activeScreen==='picker')renderPickerHistory();renderGradientHistory();document.dispatchEvent(new Event('color-collection-change'));}
function hideFirstEntryCollections(){
 collectionDisplay.savedFallback=[];collectionDisplay.historyFallback=[];
 collectionDisplay.hiddenSaved=new Set(savedColors.map(colorKey));
 collectionDisplay.hiddenHistory=new Set(historyColors.map(colorKey));
}
function selectSystemState(state){
 if(state==='video'&&!mediaVideoAllowed)return;
 pickerHistoryPinned.clear();
 if(activeScreen!=='media'&&draft.mode!=='media')systemColorDraft=structuredClone(draft);
 closeColorDialog();closeMediaOverlays();hideTooltip();stopPreviewVideo();
 collectionDisplay.hiddenSaved.clear();collectionDisplay.hiddenHistory.clear();
 if(['first','history','typical','saved','max'].includes(state)){
  collectionDisplay.savedFallback=state==='max'?systemSavedFixtures:state==='typical'||state==='saved'?systemSavedFixtures.slice(0,4):[];
  collectionDisplay.historyFallback=state==='first'?[]:state==='max'?systemMaximumHistoryFixtures:systemHistoryFixtures;
  if(state==='first'||state==='history')collectionDisplay.hiddenSaved=new Set(savedColors.map(colorKey));
  if(state==='first')collectionDisplay.hiddenHistory=new Set(historyColors.map(colorKey));
  if(collectionDisplay.historyEdited)seedHistoryFallback();
 }
 snapshot=structuredClone(applied);
 if(state==='photo'||state==='video'){
  draft={...applied,mode:'media',media:defaultMedia(state)};setScreen('media');renderMediaScreen('media');
 }else{
  draft=structuredClone(systemColorDraft||((applied.mode!=='media')?applied:{color:'#FFFBE3',alpha:100}));
  draft.mode='color';setScreen('palette');update();
 }
 systemState=state;$('#dialog').hidden=false;
 systemPanel.querySelectorAll('[data-system-state]').forEach(button=>button.setAttribute('aria-checked',String(button.dataset.systemState===state)));
 refreshSystemCollections();
}
function setSystemMediaMode(allowVideo){
 mediaVideoAllowed=allowVideo;
 hideTooltip();renderBackgroundPalette(allowVideo?colors:photoOnlyColors);
 $('.editor').classList.toggle('photo-only-mode',!allowVideo);
 systemPanel.querySelectorAll('[data-media-mode]').forEach(button=>button.setAttribute('aria-pressed',String((button.dataset.mediaMode==='video')===allowVideo)));
 systemPanel.querySelector('[data-system-state="video"]').hidden=!allowVideo;
 const title=allowVideo?'Загрузить картинку или видео':'Загрузить';
 if(!$('.upload-title'))$('#media-load-menu .media-load-heading').firstChild.textContent=title;
 $('#media-load-menu').setAttribute('aria-label',title);
 $('[data-file="video"]').hidden=!allowVideo;
 if(!allowVideo&&finderSelection==='video'){finderSelection=null;$('#finder-open').disabled=true;$('[data-file="video"]').classList.remove('selected');}
 if(!allowVideo&&draft.media?.type==='video')selectSystemState('photo');
}
systemPanel.querySelectorAll('[data-system-state]').forEach(button=>button.onclick=()=>selectSystemState(button.dataset.systemState));
systemPanel.querySelectorAll('[data-media-mode]').forEach(button=>button.onclick=()=>setSystemMediaMode(button.dataset.mediaMode==='video'));
function selectSystemType(type){
 const returningToBackground=type==='background'&&systemPanel.querySelector('[data-system-type="background"]').getAttribute('aria-checked')!=='true';
 const returningFromTrigger=type==='background'&&$('.editor').classList.contains('trigger-mode');
 if(typeof renderTriggerDemo==='function')renderTriggerDemo(type==='trigger');
 if(typeof renderColorDemo==='function')renderColorDemo(type==='color');
 if(returningFromTrigger)setSystemMediaMode(true);
 systemPanel.querySelectorAll('[data-system-type]').forEach(button=>button.setAttribute('aria-checked',String(button.dataset.systemType===type)));
 systemPanel.querySelectorAll('[data-system-section]').forEach(section=>section.hidden=section.dataset.systemSection!==type);
 systemPanel.querySelector('.system-contacts').hidden=false;
 systemPanel.querySelector('.system-implementation').hidden=type==='trigger';
 if(typeof syncImplementationMode==='function')syncImplementationMode();
 if(returningToBackground&&systemState==='first'){
  hideFirstEntryCollections();$('#mine-menu').hidden=true;hideTooltip();refreshSystemCollections();
 }
}
systemPanel.querySelectorAll('[data-system-type]').forEach(button=>button.onclick=()=>selectSystemType(button.dataset.systemType));
selectSystemType('background');
setSystemMediaMode(true);selectSystemState('first');

// Appearance controls are independent and retain their selected state between modes.
systemPanel.querySelectorAll('.system-appearance .system-mode').forEach(group=>{
 group.querySelectorAll('button').forEach(button=>button.onclick=()=>{
  group.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 });
});

systemPanel.querySelectorAll('[data-gradient-color-variant]').forEach(button=>button.onclick=()=>{
 gradientColorVariant=button.dataset.gradientColorVariant;
 systemPanel.querySelectorAll('[data-gradient-color-variant]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 if(typeof mediaColorDialog!=='undefined')mediaColorDialog.hidden=true;
 update();
});
