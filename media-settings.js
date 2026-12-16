const editedPhotoImages=new Map();
function editedPhotoPixels(value){if(!editedPhotoImages.has(value.sourceData)){const img=new Image();img.src=value.sourceData;editedPhotoImages.set(value.sourceData,img);}return editedPhotoImages.get(value.sourceData);}
const photoPixelsImage=new Image();
const buildingsPixelsImage=new Image();buildingsPixelsImage.src=mediaBuildingsSource;
const photoCache=new Map(),dominantCache=new Map();
photoPixelsImage.src=mediaPhotoSource;
photoPixelsImage.onload=()=>{if(activeScreen==='media')renderMediaScreen('media');if(applied.mode==='media')renderAppliedMedia();};
const mediaPositions=[['Слева сверху','left top'],['По центру сверху','center top'],['Справа сверху','right top'],['Слева по центру','left center'],['По центру','center center'],['Справа по центру','right center'],['Слева снизу','left bottom'],['По центру снизу','center bottom'],['Справа снизу','right bottom']];
function positionPointText(point){return `${Math.round(point.x)}% ${Math.round(point.y)}%`;}
function mediaPositionLabel(value){return value.positionPoint?positionPointText(value.positionPoint):value.position;}
function mediaPositionCSS(value){return value.positionPoint?`${value.positionPoint.x}% ${value.positionPoint.y}%`:mediaPositions.find(([label])=>label===value.position)?.[1]||'center center';}
function photoCropCanvas(value,size){
  const photoPixelsImage=value.sourceData?editedPhotoPixels(value):value.photoId==='buildings'?buildingsPixelsImage:windowPhotoPixels();
  if(!photoPixelsImage.naturalWidth)return null;
  const crop=value.crop||{x:0,y:0,width:1,height:1};
  const canvas=document.createElement('canvas');canvas.width=size||Math.max(1,Math.round(crop.width*photoPixelsImage.naturalWidth));canvas.height=size||Math.max(1,Math.round(crop.height*photoPixelsImage.naturalHeight));
  canvas.getContext('2d').drawImage(photoPixelsImage,crop.x*photoPixelsImage.naturalWidth,crop.y*photoPixelsImage.naturalHeight,crop.width*photoPixelsImage.naturalWidth,crop.height*photoPixelsImage.naturalHeight,0,0,canvas.width,canvas.height);return canvas;
}
function windowPhotoPixels(){return photoPixelsImage;}
function dominantPhotoColor(value){
  const key=JSON.stringify([value.sourceData||value.photoId,value.crop||null]);if(dominantCache.has(key))return dominantCache.get(key);
  const canvas=photoCropCanvas(value,64);if(!canvas)return '#FFFFFF';
  const pixels=canvas.getContext('2d').getImageData(0,0,64,64).data,buckets=new Map();
  for(let i=0;i<pixels.length;i+=4){const r=pixels[i],g=pixels[i+1],b=pixels[i+2],light=(r+g+b)/3;if(light<25||light>240)continue;const key=[r>>5,g>>5,b>>5].join(',');const bucket=buckets.get(key)||[0,0,0,0];bucket[0]++;bucket[1]+=r;bucket[2]+=g;bucket[3]+=b;buckets.set(key,bucket);}
  const winner=[...buckets.values()].sort((a,b)=>b[0]-a[0])[0];const color=winner?'#'+winner.slice(1).map(c=>Math.round(c/winner[0]).toString(16).padStart(2,'0')).join('').toUpperCase():'#808080';dominantCache.set(key,color);return color;
}
function tiledPhoto(value={}){
  const key=value.sourceData||value.photoId||'original';if(photoCache.has(key))return photoCache.get(key);
  const canvas=photoCropCanvas({...value,crop:null});if(!canvas)return null;const tile={url:canvas.toDataURL('image/png'),width:canvas.width,height:canvas.height};photoCache.set(key,tile);return tile;
}
function paintMediaSurface(host,source,overlay,value,target){
  const tile=value.type==='photo'&&value.fit==='Замостить'?tiledPhoto(value):null;
  let layer=host.querySelector('.media-tile-layer');
  if(!layer){layer=document.createElement('div');layer.className='media-tile-layer';host.insertBefore(layer,source);}
  const position=mediaPositionCSS(value);
  // Stretch fills the section proportionally, cropping the overflow rather than distorting the image.
  source.style.objectFit=value.fit==='Вписать'?'contain':'cover';
  source.style.objectPosition=position;
  source.style.position='absolute';source.style.width='100%';source.style.height='100%';source.style.left='0';
  source.style.top='0';source.style.transform='none';source.style.aspectRatio='auto';source.style.right='';
  // The applied crop keeps its intrinsic size when either section dimension changes.
  // Only the small settings preview scales the fragment to its own height.
  if(value.type==='photo'&&value.fit==='Кадрировать'){
    const original=$('#media-preview-image'),width=source.naturalWidth||original.naturalWidth,height=source.naturalHeight||original.naturalHeight;
    if(value.crop&&width&&height)source.style.aspectRatio=(width*value.crop.width)+' / '+(height*value.crop.height);
    source.style.width='auto';source.style.left='50%';source.style.right='auto';source.style.transform='translateX(-50%)';source.style.objectPosition='center center';
    if(target==='applied'&&width&&height){
      source.style.width=(width*(value.crop?.width||1))+'px';
      source.style.height=(height*(value.crop?.height||1))+'px';
      source.style.top='50%';source.style.transform='translate(-50%,-50%)';
    }
  }
  source.style.visibility=tile?'hidden':'visible';source.style.opacity=1;source.style.filter=mediaFilter(value,target);
  layer.hidden=!tile;
  if(tile){layer.style.backgroundImage=`url("${tile.url}")`;layer.style.backgroundSize=target==='applied'?`${tile.width}px ${tile.height}px`:'auto 100%';layer.style.backgroundPosition='center center';layer.style.filter=mediaFilter(value,target);}
  overlay.style.background=mediaOverlay(value);overlay.style.opacity=1;
  host.style.opacity=value.alpha/100;
}
function renderMediaSettings(){
  const value=draft.media;if(!value)return;
  $('#media-style').disabled=false;
  paintMediaSurface($('.media-preview-visual'),$('#media-preview-image'),$('#media-preview-style'),value,'preview');
  const gradient=value.style===1||value.style===2;
  $('#media-style-color-row').hidden=!gradient;
  if(gradient){const color=value.styleColor||dominantPhotoColor(value),alpha=value.styleAlpha??100;styleGradientColorCircle($('#media-style-color i'),color,alpha);$('#media-style-color>span').textContent=value.styleColor?color+(alpha<100?', '+alpha/100:''):'Доминантный';$('#media-style-color').style.background=`linear-gradient(to bottom right,${color}00,${color}26)`;$('#media-style-color-reset').hidden=!value.styleColor;}
}
function placeMediaPopup(element,anchor,{left=0,top=0,height,width}={}){
  const rect=anchor.getBoundingClientRect(),dialog=$('#dialog').getBoundingClientRect();
  const x=Math.max(8,Math.min(window.innerWidth-(width||element.offsetWidth)-20,rect.left+left));
  const y=Math.max(8,Math.min(window.innerHeight-(height||element.offsetHeight)-8,rect.top+top));
  element.style.left=(x-dialog.left)+'px';element.style.top=(y-dialog.top)+'px';
}
function closeSettingsMenus(){hideTooltip();$('#media-options-menu').hidden=true;$('#media-position-menu').hidden=true;}
function menuCloseButton(close){const button=document.createElement('button');button.className='media-menu-close';button.setAttribute('aria-label','Закрыть меню');const img=document.createElement('img');img.src='assets/close.svg';img.alt='';button.append(img);button.onclick=close;return button;}
$('#media-fit').onclick=()=>{
  closeSettingsMenus();const menu=$('#media-options-menu');menu.className='media-options-menu media-fit-menu';menu.replaceChildren();
  for(const fit of ['Вписать','Растянуть','Кадрировать','Замостить']){const button=document.createElement('button');button.className='media-fit-option';button.setAttribute('role','menuitemradio');button.setAttribute('aria-checked',String(draft.media.fit===fit));const dot=document.createElement('img');dot.src=draft.media.fit===fit?'assets/menu-radio-selected.svg':'assets/menu-radio-empty.svg';dot.alt='';button.append(dot,document.createTextNode(fit));button.onclick=()=>{menu.hidden=true;if(fit==='Кадрировать'){showCrop({...draft.media,fit},{displayOnly:true});}else patchMedia({fit});};menu.append(button);}
  menu.append(menuCloseButton(()=>menu.hidden=true));menu.hidden=false;placeMediaPopup(menu,$('#media-fit'),{left:-30,top:-18,height:170,width:156});
};
const positionMenu=document.createElement('section');positionMenu.id='media-position-menu';positionMenu.hidden=true;positionMenu.setAttribute('aria-label','Расположение');
positionMenu.innerHTML='<div class="media-position-heading"><span>Расположение</span><button id="media-position-apply" class="success" aria-label="Сохранить расположение"><img src="assets/save.svg" alt=""></button><button id="media-position-cancel" aria-label="Отменить расположение"><img src="assets/close.svg" alt=""></button></div><div class="media-position-content"><div id="media-position-grid"></div></div>';
$('#dialog').append(positionMenu);
const positionHeading=positionMenu.querySelector('.media-position-heading');
let positionWindowDrag=null;
positionHeading.onpointerdown=event=>{
 if(event.button!==0||event.target.closest('button,input'))return;
 event.preventDefault();event.stopPropagation();
 const rect=positionMenu.getBoundingClientRect(),parent=positionMenu.offsetParent;
 positionWindowDrag={id:event.pointerId,x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,scale:parent.getBoundingClientRect().width/parent.offsetWidth};
 positionHeading.setPointerCapture(event.pointerId);
};
positionHeading.onpointermove=event=>{
 const drag=positionWindowDrag;if(!drag||drag.id!==event.pointerId)return;
 const parent=positionMenu.offsetParent.getBoundingClientRect(),rect=positionMenu.getBoundingClientRect();
 const left=Math.max(8,Math.min(window.innerWidth-rect.width-8,drag.left+event.clientX-drag.x));
 const top=Math.max(8,Math.min(window.innerHeight-44*drag.scale-8,drag.top+event.clientY-drag.y));
 positionMenu.style.left=(left-parent.left)/drag.scale+'px';positionMenu.style.top=(top-parent.top)/drag.scale+'px';
};
const finishPositionWindowDrag=event=>{if(positionWindowDrag?.id!==event.pointerId)return;positionWindowDrag=null;if(positionHeading.hasPointerCapture(event.pointerId))positionHeading.releasePointerCapture(event.pointerId);};
positionHeading.onpointerup=positionHeading.onpointercancel=positionHeading.onlostpointercapture=finishPositionWindowDrag;

let pendingMediaPosition=4,pendingMediaPoint=null,positionPointDrag=null;
// Recolor the supplied position glyphs for the current selection without changing their shapes.
const positionIconFilters=document.createElementNS('http://www.w3.org/2000/svg','svg');
positionIconFilters.setAttribute('width','0');positionIconFilters.setAttribute('height','0');positionIconFilters.style.position='absolute';positionIconFilters.setAttribute('aria-hidden','true');
positionIconFilters.innerHTML='<defs><filter id="position-selected-color" color-interpolation-filters="sRGB"><feFlood flood-color="#7b62f8"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="position-hover-color" color-interpolation-filters="sRGB"><feFlood flood-color="#3a14f5"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>';document.body.append(positionIconFilters);
function pendingPositionValue(){return pendingMediaPoint?{position:positionPointText(pendingMediaPoint),positionPoint:{...pendingMediaPoint},positionChosen:true}:{position:mediaPositions[pendingMediaPosition][0],positionPoint:null,positionChosen:true};}
function previewPendingPosition(){paintMediaSurface($('.media-preview-visual'),$('#media-preview-image'),$('#media-preview-style'),{...draft.media,...pendingPositionValue()},'preview');}
function choosePositionPreset(index){pendingMediaPosition=index;pendingMediaPoint=null;renderPositionGrid();previewPendingPosition();}
function arbitraryPositionIcon(point){
  const grid=$('#media-position-grid'),style=getComputedStyle(grid);
  const height=grid.getBoundingClientRect().height||parseFloat(style.width)*547/877;
  const y=point.y/100*height,iconHeight=30.6062;
  if(Math.abs(y-(15))<=iconHeight/2)return 1;
  if(Math.abs(y-(height-15))<=iconHeight/2)return 7;
  return 4;
}
function renderPositionGrid(){
  const grid=$('#media-position-grid');grid.replaceChildren();positionMenu.classList.toggle('buildings-position',draft.media.photoId==='buildings');positionMenu.classList.toggle('contain-position',draft.media.fit==='Вписать');
  const background=document.createElement('img');background.className='position-background';background.src=photoSource(draft.media);background.alt='';if(draft.media.fit==='Вписать')background.style.objectPosition=mediaPositionCSS(pendingPositionValue());grid.append(background);grid.style.aspectRatio=draft.media.sourceWidth?draft.media.sourceWidth+' / '+draft.media.sourceHeight:draft.media.photoId==='buildings'?'300 / 900':'877 / 547';
  // Wide edited sources retain their proportions while keeping the position editor usable.
  grid.style.width='';positionMenu.style.width='';grid.style.minHeight='';
  if(draft.media.fit==='Растянуть'){
    const ratio=draft.media.sourceWidth?draft.media.sourceWidth/draft.media.sourceHeight:draft.media.photoId==='buildings'?1/3:877/547;
    const width=Math.min(600,600*ratio,Math.max(draft.media.photoId==='buildings'?200:318,100*ratio));
    grid.style.width=width+'px';positionMenu.style.width=Math.max(232,width+32)+'px';
  }
  const veil=document.createElement('span');veil.className='position-background-veil';grid.append(veil);
  mediaPositions.forEach(([label],index)=>{
    const selected=!pendingMediaPoint&&index===pendingMediaPosition;
    const button=document.createElement('button');button.className='position-point';button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(selected));button.dataset.position=index;
    button.style.left=['15px','50%','calc(100% - 15px)'][index%3];button.style.top=['15px','50%','calc(100% - 15px)'][Math.floor(index/3)];
    const icon=document.createElement('img');icon.className='position-icon position-icon-'+index;icon.src='assets/position-grid-'+index+'.svg';icon.alt='';button.append(icon);
    button.onclick=()=>choosePositionPreset(index);grid.append(button);
  });
  if(pendingMediaPoint){
    const marker=document.createElement('button');marker.className='position-point position-free-point';marker.setAttribute('aria-pressed','true');marker.setAttribute('aria-label','Произвольное расположение: '+positionPointText(pendingMediaPoint));
    marker.style.left=pendingMediaPoint.x+'%';marker.style.top=pendingMediaPoint.y+'%';
    const shape=arbitraryPositionIcon(pendingMediaPoint);
    marker.innerHTML=`<img class="position-icon position-icon-${shape}" src="assets/position-grid-${shape}.svg" alt="">`;
    marker.onkeydown=event=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
      event.preventDefault();const step=event.shiftKey?10:1;
      pendingMediaPoint.x=Math.max(0,Math.min(100,pendingMediaPoint.x+(event.key==='ArrowLeft'?-step:event.key==='ArrowRight'?step:0)));
      pendingMediaPoint.y=Math.max(0,Math.min(100,pendingMediaPoint.y+(event.key==='ArrowUp'?-step:event.key==='ArrowDown'?step:0)));
      renderPositionGrid();previewPendingPosition();grid.querySelector('.position-free-point').focus({preventScroll:true});
    };
    grid.append(marker);
  }
}
function chooseArbitraryPosition(event){
  const rect=$('#media-position-grid').getBoundingClientRect();
  pendingMediaPoint={x:Math.round(Math.max(0,Math.min(100,(event.clientX-rect.left)/rect.width*100))*10000)/10000,y:Math.round(Math.max(0,Math.min(100,(event.clientY-rect.top)/rect.height*100))*10000)/10000};
  pendingMediaPosition=-1;renderPositionGrid();previewPendingPosition();
}
const positionGrid=$('#media-position-grid');
function syncPositionPointSpacing(){
 const width=positionGrid.clientWidth,height=positionGrid.clientHeight;if(!width||!height)return;
 // Three rows/columns, 15px to the outer centers, and 7px visible dots.
 positionGrid.classList.toggle('position-points-crowded',Math.min((width-30)/2-7,(height-30)/2-7)<12);
}
new ResizeObserver(syncPositionPointSpacing).observe(positionGrid);

positionGrid.onpointerdown=event=>{
  if(event.button!==0||event.target.closest('[data-position]'))return;
  event.preventDefault();positionPointDrag=event.pointerId;positionGrid.setPointerCapture(event.pointerId);chooseArbitraryPosition(event);
};
positionGrid.onpointermove=event=>{if(positionPointDrag===event.pointerId)chooseArbitraryPosition(event);};
positionGrid.onpointerup=positionGrid.onpointercancel=event=>{if(positionPointDrag!==event.pointerId)return;positionPointDrag=null;if(positionGrid.hasPointerCapture(event.pointerId))positionGrid.releasePointerCapture(event.pointerId);};
positionGrid.onlostpointercapture=()=>{positionPointDrag=null;};
$('#media-position').onclick=()=>{closeSettingsMenus();const index=mediaPositions.findIndex(([label])=>label===draft.media.position);pendingMediaPoint=draft.media.positionPoint?{...draft.media.positionPoint}:null;pendingMediaPosition=pendingMediaPoint?-1:index<0?4:index;renderPositionGrid();positionMenu.hidden=false;placeMediaPopup(positionMenu,$('#media-position'),{left:-16,top:-12,height:positionMenu.offsetHeight,width:positionMenu.offsetWidth});};
$('#media-position-apply').onclick=()=>{patchMedia(pendingPositionValue());positionMenu.hidden=true;};
$('#media-position-cancel').onclick=()=>{positionMenu.hidden=true;renderMediaSettings();};
$('#media-style').onclick=()=>{
  const video=draft.media.type==='video';
  closeSettingsMenus();const menu=$('#media-options-menu');menu.className='media-options-menu media-style-menu'+(video?' media-video-style-menu':'');menu.replaceChildren();
  const labels=video?['Оригинал\nвидео','','','Затемнение\nвидео','Осветление\nвидео']:['Оригинал\nкартинки','Горизонтальный\nградиент','Вертикальный\nградиент','Затемнение\nкартинки','Осветление\nкартинки'];
  const indices=video?[0,3,4]:[0,1,2,3,4];
  indices.forEach(index=>{const label=labels[index],button=document.createElement('button');button.className='media-style-option';button.classList.toggle('contrast-caption',index===0||index===3);button.setAttribute('aria-label',label.replace('\n',' '));button.setAttribute('aria-pressed',String(draft.media.style===index));const picture=document.createElement('div');picture.className='media-style-picture';const image=document.createElement('img');image.src=video?'assets/video-poster.png':photoSource(draft.media);image.alt='';applyPhotoCrop(image,draft.media);const overlay=document.createElement('div');overlay.className='media-style-overlay';overlay.style.background=mediaOverlay({...draft.media,style:index,strength:50,styleColor:undefined,styleAlpha:100});picture.append(image,overlay);const caption=document.createElement('span');caption.textContent=label;button.append(picture,caption);button.onclick=()=>{const patch={style:index,strength:50};if(index===1||index===2){patch.styleColor=undefined;patch.styleAlpha=100;}patchMedia(patch);menu.hidden=true;};menu.append(button);});
  menu.append(menuCloseButton(()=>menu.hidden=true));menu.hidden=false;placeMediaPopup(menu,$('#media-style'),{left:-20,top:video?-53:0,height:indices.length*130+(indices.length-1)*6+(video?16:24),width:250});
};
$('#media-style-color').onclick=()=>openMediaColorDialog();
$('#media-style-color-reset').onclick=()=>patchMedia({styleColor:undefined,styleAlpha:100});
renderMediaScreen(activeScreen);
