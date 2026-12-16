const colorDemo=document.createElement('section');colorDemo.id='color-demo';colorDemo.hidden=true;colorDemo.setAttribute('aria-label','Демонстрация настройки цвета');
colorDemo.innerHTML='<img class="color-demo-environment" alt="Окружение настройки цвета"><div class="color-palette-mask"></div><button class="color-demo-reopen" aria-label="Открыть настройку цвета"></button><button class="color-variable-row primary" aria-label="Изменить Основной цвет"><i class="color-variable-dot"></i><span>Основной</span><span class="color-variable-code"></span></button><button class="color-variable-row other" aria-label="Изменить Другой цвет"><i class="color-variable-dot"></i><span>Текст</span><span class="color-variable-code"></span></button>';
$('.editor').append(colorDemo);
colorDemo.querySelector('.color-demo-environment').src='assets/color-palette-environment.png';
const colorDemoPalette=['#F6733C','#313E78','#12A12C','#ECB956','#DC2219','#6757B7','#000000','#999999','#2562AA','#8991A9','#FFF8F5','#F5FAFF','#F5FFF7','#FFFCF5','#FFF5F5','#F7F5FF','#FFFFFF'];
const standaloneColors={boundaries:{color:'#F6733C',alpha:100},background:{color:'#F6733C',alpha:100},primary:{color:'#F6733C',alpha:100},other:{color:'#CC3D00',alpha:100},accent:{color:'#F6733C',alpha:100}};
const standaloneHeadings={primary:{name:'Основной',variable:'primary_color'},other:{name:'Текст',variable:'primary_text-color'}};
const colorUsageStates={primary_color:{'Фон':false,'Текст':false,'Граница':false},'primary_text-color':{'Фон':false,'Текст':true,'Граница':false}};
let standaloneState='first',colorDemoActive=false,backgroundCollectionView=null;
const standaloneSavedFixtures=['#47382F','#E0C491','#F9F4EF'].map(color=>({color,alpha:100}));
const standaloneHistoryFixtures=['#74675F','#D8B575','#FFFFFF'].map(color=>({color,alpha:100}));
const usage=document.createElement('div');usage.className='color-usage';usage.hidden=true;$('#media-color-picker').append(usage);
const textColorSettings={mode:'own',source:'Основной',strict:false,saturation:-28,lightness:9,opacity:100,public:true};
const textColorModes=document.createElement('div');textColorModes.className='text-color-modes';textColorModes.hidden=true;
textColorModes.innerHTML='<div class="text-color-toggle" role="group" aria-label="Способ задания цвета"><button data-text-color-mode="derived">Производный</button><button data-text-color-mode="own">Свой цвет</button></div><div class="text-color-derived" hidden><p>Цвет будет рассчитываться автоматически от исходного<br>- просто задайте параметры расчета</p><div class="text-color-source"><span>От цвета</span><div class="text-color-source-field"><button class="text-color-source-button" aria-label="Исходный цвет" aria-haspopup="menu" aria-expanded="false">Основной<img src="assets/arrow.svg" alt=""></button><div class="text-color-source-menu" role="menu" aria-label="От цвета" hidden></div></div></div><div class="color-usage-title">Параметры расчета</div><label class="color-usage-item"><input type="checkbox" data-derived-flag="strict"><span>Строгое переопределение</span></label><div class="text-color-parameters"><label><span>Насыщенность</span><input type="number" data-derived-value="saturation" aria-label="Насыщенность производного цвета"></label><label><span>Светлота</span><input type="number" data-derived-value="lightness" aria-label="Светлота производного цвета"></label><label><span>Непрозрачность</span><input type="number" min="0" max="100" data-derived-value="opacity" aria-label="Непрозрачность производного цвета"></label></div><label class="color-usage-item text-color-public"><input type="checkbox" data-derived-flag="public"><span>Публичный</span></label></div>';
$('#media-color-picker').prepend(textColorModes);
const textColorSourceButton=textColorModes.querySelector('.text-color-source-button'),textColorSourceMenu=textColorModes.querySelector('.text-color-source-menu');
function closeTextColorSourceMenu(){textColorSourceMenu.hidden=true;textColorSourceButton.setAttribute('aria-expanded','false');}
function renderTextColorSourceMenu(){
 textColorSourceMenu.replaceChildren();
 for(const label of ['Основной','Иконки','Обводка','Фон']){
  const item=document.createElement('button');item.textContent=label;item.setAttribute('role','menuitemradio');item.setAttribute('aria-checked',String(textColorSettings.source===label));
  item.onclick=()=>{textColorSettings.source=label;textColorSourceButton.firstChild.textContent=label;closeTextColorSourceMenu();textColorSourceButton.focus();};textColorSourceMenu.append(item);
 }
}
textColorSourceButton.onclick=()=>{const open=textColorSourceMenu.hidden;renderTextColorSourceMenu();textColorSourceMenu.hidden=!open;textColorSourceButton.setAttribute('aria-expanded',String(open));};
document.addEventListener('pointerdown',event=>{if(!textColorModes.querySelector('.text-color-source-field').contains(event.target))closeTextColorSourceMenu();});
textColorModes.addEventListener('keydown',event=>{if(event.key==='Escape'&&!textColorSourceMenu.hidden){event.preventDefault();event.stopPropagation();closeTextColorSourceMenu();textColorSourceButton.focus();}});

function renderTextColorMode(enabled){
 closeTextColorSourceMenu();
 textColorModes.hidden=!enabled;
 const derived=enabled&&textColorSettings.mode==='derived';
 mediaColorDialog.classList.toggle('text-color-derived-dialog',derived);
 $('#media-color-picker .picker-controls').hidden=derived;
 textColorModes.querySelector('.text-color-derived').hidden=!derived;
 textColorModes.querySelectorAll('[data-text-color-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.textColorMode===textColorSettings.mode)));
 for(const input of textColorModes.querySelectorAll('[data-derived-value]'))input.value=textColorSettings[input.dataset.derivedValue];
 for(const input of textColorModes.querySelectorAll('[data-derived-flag]'))input.checked=textColorSettings[input.dataset.derivedFlag];
}
textColorModes.querySelectorAll('[data-text-color-mode]').forEach(button=>button.onclick=()=>{textColorSettings.mode=button.dataset.textColorMode;renderTextColorMode(true);positionColorDialog();});
textColorModes.querySelectorAll('[data-derived-value]').forEach(input=>input.oninput=()=>{textColorSettings[input.dataset.derivedValue]=Number(input.value);});
textColorModes.querySelectorAll('[data-derived-flag]').forEach(input=>input.onchange=()=>{textColorSettings[input.dataset.derivedFlag]=input.checked;});
function renderColorUsage(options){
 renderTextColorMode(options.variable==='primary_text-color');
 usage.hidden=!options.variable;
 if(!options.variable)return;
 const states=colorUsageStates[options.variable];
 usage.innerHTML='<div class="color-usage-title">Где используется</div><div class="color-usage-grid">'+['Фон','Текст','Граница'].map(label=>`<label class="color-usage-item"><input type="checkbox" data-usage="${label}"${states[label]?' checked':''}><span>${label}</span></label>`).join('')+'</div>';
 usage.querySelectorAll('input').forEach(input=>input.onchange=()=>{states[input.dataset.usage]=input.checked;});
}
function paintStandaloneValue(element,value){
 element.style.setProperty('--color-demo-value',value.color||'#fff');element.style.setProperty('--color-demo-alpha',value.alpha/100);element.classList.toggle('empty',value.color===null);
}
function standaloneKey(){return standaloneState==='primary'?'primary':standaloneState==='other'?'other':standaloneState==='absolute'?'accent':standaloneState==='none'?'background':'boundaries';}
function renderStandaloneEnvironment(){
 const variable=standaloneState==='primary'||standaloneState==='other',absolute=standaloneState==='absolute',none=standaloneState==='none';
 colorDemo.querySelector('.color-demo-environment').src=`assets/color-${variable?'variables':absolute?'absolute':none?'none':'palette'}-environment.png`;
 colorDemo.querySelector('.color-palette-mask').hidden=variable||absolute||none;
 const reopen=colorDemo.querySelector('.color-demo-reopen');reopen.hidden=variable;reopen.classList.toggle('absolute',absolute);reopen.classList.toggle('with-no-color',none);paintStandaloneValue(reopen,standaloneColors[standaloneKey()]);
 for(const key of ['primary','other']){const button=colorDemo.querySelector('.color-variable-row.'+key),value=standaloneColors[key];button.hidden=!variable;paintStandaloneValue(button,value);button.querySelector('span').textContent=standaloneHeadings[key].name||'Название';button.querySelector('.color-variable-code').textContent=value.color+Math.round(value.alpha/100*255).toString(16).padStart(2,'0').toUpperCase();}
}
function configureStandaloneCollections(){
 collectionDisplay.hiddenSaved.clear();collectionDisplay.hiddenHistory.clear();
 collectionDisplay.savedFallback=standaloneState==='typical'?standaloneSavedFixtures:[];
 collectionDisplay.historyFallback=standaloneState==='typical'?standaloneHistoryFixtures:[];
 if(collectionDisplay.historyEdited)seedHistoryFallback();
 if(standaloneState==='first'||standaloneState==='none'){
  collectionDisplay.hiddenSaved=new Set(savedColors.map(colorKey));collectionDisplay.hiddenHistory=new Set(historyColors.map(colorKey));
 }
}
function openStandaloneColor(){
 if(!colorDemoActive)return;
 const key=standaloneKey(),variable=key==='primary'||key==='other',absolute=key==='accent',none=key==='background';
 const title=variable?standaloneHeadings[key].name:absolute?'Акцентный':none?'Фон':'Границы';
 const position=variable?{left:616,top:key==='primary'?38:80}:absolute?{left:530,top:55}:none?{left:145,top:239}:{left:192,top:196};
 const anchor=variable?colorDemo.querySelector('.color-variable-row.'+key):colorDemo.querySelector('.color-demo-reopen');
 openColorDialog({value:standaloneColors[key],title,host:colorDemo,anchor,standalone:true,position,palette:colorDemoPalette,allowNone:none,pickerOnly:variable||absolute,hideCollections:variable||absolute,variable:variable?(key==='primary'?'primary_color':'primary_text-color'):'',editableHeading:variable?standaloneHeadings[key]:null,onHeadingChange:renderStandaloneEnvironment,onConfirm:value=>{standaloneColors[key]={...value};renderStandaloneEnvironment();}});
}
function selectStandaloneState(state){
 standaloneState=state;closeColorDialog();configureStandaloneCollections();renderStandaloneEnvironment();
 systemPanel.querySelectorAll('[data-color-state]').forEach(button=>button.setAttribute('aria-checked',String(button.dataset.colorState===(state==='other'?'primary':state))));
 openStandaloneColor();
}
function renderColorDemo(show){
 if(show===colorDemoActive)return;
 closeColorDialog();hideTooltip();
 if(show){
  backgroundCollectionView={savedFallback:collectionDisplay.savedFallback,historyFallback:collectionDisplay.historyFallback,hiddenSaved:new Set(collectionDisplay.hiddenSaved),hiddenHistory:new Set(collectionDisplay.hiddenHistory)};
  colorDemoActive=true;colorDemo.hidden=false;$('.editor').classList.add('color-demo-mode');stopPreviewVideo();
  selectStandaloneState(standaloneState);
 }else{
  colorDemoActive=false;colorDemo.hidden=true;$('.editor').classList.remove('color-demo-mode');
  if(backgroundCollectionView)Object.assign(collectionDisplay,backgroundCollectionView);
  $('#dialog').append(mediaColorDialog);renderSaved();syncPin();
 }
}
colorDemo.querySelector('.color-demo-reopen').onclick=openStandaloneColor;
for(const key of ['primary','other'])colorDemo.querySelector('.color-variable-row.'+key).onclick=()=>selectStandaloneState(key);
systemPanel.querySelectorAll('[data-color-state]').forEach(button=>button.onclick=()=>selectStandaloneState(button.dataset.colorState));
