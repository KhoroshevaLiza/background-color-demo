// Section dimensions live for this demo session, independently of media settings.
const sectionEditor=$('.editor');
const sectionBounds={left:104,right:918,top:142,bottom:740,minWidth:80,minHeight:80};
const sectionSize={left:104,right:918,bottom:590};
let sectionDrag=null;
const sectionHandles=['left','right','bottom'].map(edge=>{
 const handle=document.createElement('button');handle.className='section-resize-handle';handle.dataset.edge=edge;
 handle.setAttribute('aria-label',edge==='bottom'?'Нижняя граница картинки':edge==='left'?'Левая граница картинки':'Правая граница картинки');
 handle.title=edge==='bottom'?'Перетащите, чтобы изменить высоту':'Перетащите, чтобы изменить ширину';handle.hidden=true;sectionEditor.append(handle);
 handle.onpointerdown=event=>{
  if(event.button!==0)return;
  event.preventDefault();hideTooltip();
  sectionDrag={id:event.pointerId,x:event.clientX,y:event.clientY,left:sectionSize.left,right:sectionSize.right,bottom:sectionSize.bottom,scaleY:sectionEditor.getBoundingClientRect().height/sectionEditor.offsetHeight,scale:sectionEditor.getBoundingClientRect().width/sectionEditor.offsetWidth};
  handle.setPointerCapture(event.pointerId);sectionEditor.classList.add('section-resizing');sectionEditor.classList.toggle('section-resizing-vertical',edge==='bottom');
 };
 handle.onpointermove=event=>{
  if(!sectionDrag||sectionDrag.id!==event.pointerId)return;
  const delta=(event.clientX-sectionDrag.x)/sectionDrag.scale;
  if(edge==='bottom')sectionSize.bottom=Math.max(sectionBounds.top+sectionBounds.minHeight,Math.min(sectionBounds.bottom,sectionDrag.bottom+(event.clientY-sectionDrag.y)/sectionDrag.scaleY));
  else if(edge==='left')sectionSize.left=Math.max(sectionBounds.left,Math.min(sectionSize.right-sectionBounds.minWidth,sectionDrag.left+delta));
  else sectionSize.right=Math.min(sectionBounds.right,Math.max(sectionSize.left+sectionBounds.minWidth,sectionDrag.right+delta));
  syncSectionResize();
 };
 const finish=event=>{if(sectionDrag?.id!==event.pointerId)return;sectionDrag=null;sectionEditor.classList.remove('section-resizing','section-resizing-vertical');if(handle.hasPointerCapture(event.pointerId))handle.releasePointerCapture(event.pointerId);};
 handle.onpointerup=finish;handle.onpointercancel=finish;handle.onlostpointercapture=finish;
 handle.onkeydown=event=>{
  const vertical=edge==='bottom';
  if(!(vertical?['ArrowUp','ArrowDown','Home','End']:['ArrowLeft','ArrowRight','Home','End']).includes(event.key))return;
  event.preventDefault();const delta=(event.key==='ArrowLeft'||event.key==='ArrowUp'?-1:1)*(event.shiftKey?20:4);
  const min=vertical?sectionBounds.top+sectionBounds.minHeight:edge==='left'?sectionBounds.left:sectionSize.left+sectionBounds.minWidth,max=vertical?sectionBounds.bottom:edge==='left'?sectionSize.right-sectionBounds.minWidth:sectionBounds.right;
  sectionSize[edge]=event.key==='Home'?min:event.key==='End'?max:Math.max(min,Math.min(max,sectionSize[edge]+delta));syncSectionResize();
 };
 return handle;
});
function syncSectionResize(){
 const enabled=applied.mode==='media'&&applied.media?.type==='photo'&&!['trigger-mode','color-demo-mode','photo-only-mode'].some(name=>sectionEditor.classList.contains(name));
 sectionEditor.classList.toggle('section-resizable',enabled);
 const width=sectionSize.right-sectionSize.left,height=sectionSize.bottom-sectionBounds.top;
 sectionEditor.style.setProperty('--section-left',sectionSize.left+'px');sectionEditor.style.setProperty('--section-width',width+'px');sectionEditor.style.setProperty('--section-height',height+'px');
 sectionEditor.classList.toggle('section-narrow',enabled&&width<350);sectionEditor.classList.toggle('section-tiny',enabled&&width<160);
 for(const handle of sectionHandles){handle.hidden=!enabled;handle.setAttribute('aria-valuetext',Math.round(handle.dataset.edge==='bottom'?height:width)+' пикселей');}
}
const renderResizableSection=renderApplied;
renderApplied=function(...args){const result=renderResizableSection(...args);syncSectionResize();return result;};
new MutationObserver(syncSectionResize).observe(sectionEditor,{attributes:true,attributeFilter:['class']});
syncSectionResize();
