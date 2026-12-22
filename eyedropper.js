function bindScreenEyedropper(button,onSelect){
button.disabled=typeof window.EyeDropper!=='function';
button.title='Выбрать цвет с объекта';
button.setAttribute('aria-pressed','false');
button.onclick=async()=>{
  if(button.getAttribute('aria-pressed')==='true')return;
  hideTooltip();
  button.setAttribute('aria-pressed','true');
  try{
    const {sRGBHex}=await new EyeDropper().open();
    const color=sRGBHex.toUpperCase();
    onSelect(color);
  }catch(error){
    if(error.name!=='AbortError')console.error('Не удалось открыть системную пипетку:',error);
  }finally{
    button.setAttribute('aria-pressed','false');
    button.focus({preventScroll:true});
  }
};
}
bindScreenEyedropper($('#dialog > header .icon[aria-label="Пипетка"]'),color=>{
  if(draft.gradient){const index=draft.gradient.presetReversed?1:0;recalculateGradientBase(color,draft.gradient.alphas[index]);}else setEditingColor(color,editingColor().alpha);
  update();
});
bindScreenEyedropper($('#media-color-dialog .icon[aria-label="Пипетка"]'),color=>{mediaColorValue.color=color;renderMediaColor();});
