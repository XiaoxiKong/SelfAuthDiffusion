'use strict';
const $ = (sel, parent=document) => parent.querySelector(sel);
const $$ = (sel, parent=document) => [...parent.querySelectorAll(sel)];
const html=document.documentElement;
let chinese=html.lang==='zh-CN';
const tr=(en,zh)=>chinese?zh:en;
const glyphs={
  pointer:'<path d="m4 3 6.2 16.8 2.4-6.5 6.7-2.6L4 3Z"/><path d="m13 13 7 7M14 4l1-2m3 5 2-1"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2.2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 19 6-5 3 2 5-6 3 4"/>',
  github:'<path fill="currentColor" stroke="none" d="M12 .8A11.5 11.5 0 0 0 8.36 23.2c.58.11.78-.25.78-.56 0-.28-.01-1.02-.02-1.99-3.19.7-3.86-1.54-3.86-1.54-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.69 1.24 3.34.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.69 0-1.25.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.09 0 4.42-2.69 5.4-5.25 5.68.42.36.78 1.06.78 2.14 0 1.54-.02 2.78-.02 3.17 0 .31.21.68.79.56A11.5 11.5 0 0 0 12 .8Z"/>',
  moon:'<path d="M20.8 14A8.9 8.9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
  sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
  paper:'<path d="M6 2h8l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM14 2v6h5.5M8 12h8m-8 4h6"/>',
  stack:'<path d="m12 2 10 5.5L12 13 2 7.5 12 2Zm-10 10L12 17.5 22 12M2 16.5 12 22l10-5.5"/>',
  quotes:'<path stroke="none" fill="currentColor" d="M10.7 5.2v3.2c-2.9.4-4 2-4.3 3.6h4.3v7H3.1v-5.1c0-5 2.3-8 7.6-8.7Zm10.4 0v3.2c-2.8.4-4 2-4.3 3.6h4.3v7h-7.6v-5.1c0-5 2.3-8 7.6-8.7Z"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  columns:'<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M8.6 4v16m6.8-16v16"/>',
  slider:'<path d="M12 2v20M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4m8-14h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4M5 12h3m8 0h3"/>',
  mask:'<rect x="3" y="3" width="18" height="18" rx="3"/><path fill="currentColor" stroke="none" d="M3 3h9v9H3zm9 9h9v9h-9Z"/>',
  expand:'<path d="M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.4m0-9v.3" stroke-width="2.15"/>',
  contrast:'<circle cx="12" cy="12" r="9"/><path fill="currentColor" stroke="none" d="M12 3a9 9 0 0 0 0 18Z"/>',
  prev:'<path d="m14.5 6-6 6 6 6"/>',next:'<path d="m9.5 6 6 6-6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  drag:'<path d="m8.5 7-5 5 5 5m7-10 5 5-5 5"/>',
  zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  minus:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  key:'<circle cx="8" cy="8" r="5"/><path d="m11.5 11.5 10 10m-6-6 3-3m-1 5 3-3"/>',
  decode:'<path d="M3 5v14m4-9v9m4-16v16m5-12v12m5-7v7" stroke-width="2.4"/>',
  scan:'<path d="M9 3H5a2 2 0 0 0-2 2v4m0 6v4a2 2 0 0 0 2 2h4m6 0h4a2 2 0 0 0 2-2v-4m0-6V5a2 2 0 0 0-2-2h-4"/><circle cx="12" cy="12" r="4"/>',
  shield:'<path d="M12 2c3 2 6 3 9 3v6c0 6-5.5 9.5-9 11-3.5-1.5-9-5-9-11V5c3 0 6-1 9-3Z"/><path d="m8 12 3 3 5-6"/>'
};
const svg=name=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[name]+'</svg>';
$$('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));
function nameButton(el,text){
  el.setAttribute('aria-label',text);
  el.title=text;
}
function storePreference(key,value){try{localStorage.setItem('authmark-'+key,value)}catch{}}

// A static field of sampled waves, drawn at the display resolution and faded near the title.
function field(){
  const c=$('#field'),w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);
  if(!w||!h)return;
  c.width=w*d;c.height=h*d;
  const ctx=c.getContext('2d');ctx.scale(d,d);
  const dark=html.dataset.theme==='dark',small=w<700;
  const span=Math.min(w*(small?.32:.34),625);
  ctx.fillStyle=dark?'#80aaff':'#4074f7';
  for(let side=0;side<2;side++){
    for(let row=-19;row<=21;row++){
      const v=row/20;
      for(let i=-18;i<span;i+=small?5:6){
        const t=i/span;
        const rise=side?Math.sin(5.15*t-.17+v*.24):Math.sin(t*5.65+.71-v*.39);
        const y=h*(.64+rise*.154+v*(.174+.051*Math.cos(t*6+.4+side))+.09*t);
        const shift=v*19*Math.sin(t*5.7+v*.75);
        const x=side?w-i-shift:i+shift;
        const fadeX=Math.pow(1-t,1.45);
        ctx.globalAlpha=fadeX*Math.max(0,1-Math.abs(v)**1.55)*(dark?.57:small?.22:.58);
        ctx.beginPath();ctx.arc(x,y,small?.82:1.05-.26*t,0,Math.PI*2);ctx.fill();
      }
    }
  }
}
function syncTheme(){
  const isDark=html.dataset.theme==='dark';
  $('#theme').innerHTML=svg(isDark?'sun':'moon');
  nameButton($('#theme'),isDark?tr('Light mode','浅色模式'):tr('Dark mode','深色模式'));
  $('meta[name="theme-color"]').content=isDark?'#10141d':'#ffffff';
  field();
}
$('#theme').onclick=()=>{
  html.dataset.theme=html.dataset.theme==='dark'?'light':'dark';
  storePreference('theme',html.dataset.theme);syncTheme();
};
new ResizeObserver(field).observe($('.hero'));
function menu(open){
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=svg(open?'close':'menu');
  $('#nav').classList.toggle('open',open);
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')&&$('#nav').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}});
const links=$$('#nav a');
for(const anchor of $$('a[href^="#"]')){
  anchor.addEventListener('click',e=>{
    if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.defaultPrevented)return;
    const target=$(anchor.hash);if(!target)return;
    e.preventDefault();menu(false);
    if(location.hash!==anchor.hash){try{history.pushState(null,'',anchor.hash)}catch{location.hash=anchor.hash}}
    const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
    if(anchor.hash==='#overview')scrollTo({top:0,behavior});
    else target.scrollIntoView({behavior,block:'start'});
    if(anchor.classList.contains('skip'))$('#help').focus({preventScroll:true});
  });
}
function followPage(){
  const atEnd=scrollY+innerHeight>=html.scrollHeight-3;
  const current=atEnd?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<Math.min(innerHeight*.28,155)).at(-1)||links[0];
  links.forEach(a=>{if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',followPage,{passive:true});
addEventListener('resize',followPage);

// All eight experimental masks were predicted from input.png (edit + distortion).
// Fig. S4 also supplies the intermediate edit.png for the four FLUX scenes.
const scenes=[
  ['pizza','Pizza','披萨','Fruit replaced part of the pizza.','盘中的部分披萨被替换为水果。','flux','BrushNet','noise'],
  ['boat','Rowboat','小船','The rowboat was removed from the water.','水面上的小船被移除。','flux','LaMA','JPEG 45'],
  ['bear','Giant bear','巨型玩偶','A toy figure replaced the giant teddy bear behind the woman.','人物身后的巨型泰迪熊被替换为玩具人偶。','sd','BrushNet','brightness'],
  ['bouquet','Bouquet','餐桌花束','A vase of flowers was inserted among the glasses.','玻璃杯之间新增了一瓶花。','sd','Splicing','noise'],
  ['lamb','Lamb','羊羔','The lamb resting on the straw was removed.','趴在稻草上的小羊被移除。','sd','LaMA','JPEG 45'],
  ['lounge','Living room','客厅','A teddy bear was added above the coffee table.','茶几上方新增了一只泰迪熊。','flux','Splicing','blur'],
  ['elephant','Elephant','大象','A giraffe replaced the elephant statue.','大象雕像被替换为长颈鹿。','sd','SD-Inpaint','blur'],
  ['cake','Cake','蛋糕','The exposed slice of cake was removed.','切开的蛋糕内部被移除。','flux','SD-Inpaint','brightness'],
  ['alps','Alpine valley','山谷','A castle was added to the hillside.','山坡上新增了一座城堡。','illustration','','']
];
const requestedSample=new URLSearchParams(location.search).get('sample');
let active=Math.max(0,scenes.findIndex(([key])=>key===requestedSample)),mode='panels',split=53;
const asset=(id,type)=>'assets/'+id+'/'+type+(type==='thumb'?'.webp':id==='alps'?'.jpeg':'.png');
const pic=(id,type,alt,cls='')=>'<img src="'+asset(id,type)+'" alt="'+alt+'" draggable="false" class="'+cls+'">';
const tag=(text,cls='')=>'<span class="tag '+cls+'">'+text+'</span>';
const tile=(img,label,cls='')=>'<div class="frame">'+img+tag(label,cls)+'</div>';
function drawHighlight(el,id){
  const mask=new Image();
  mask.onload=()=>{
    if(!el.isConnected)return;
    const w=mask.naturalWidth,h=mask.naturalHeight;
    el.width=w;el.height=h;
    const ctx=el.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(mask,0,0);
    const pixels=ctx.getImageData(0,0,w,h),p=pixels.data;
    const region=new Uint8Array(w*h);
    for(let k=0;k<region.length;k++)region[k]=p[k*4]>127;
    const thickness=Math.max(1,Math.round(w/360));
    const at=(x,y)=>region[Math.max(0,Math.min(h-1,y))*w+Math.max(0,Math.min(w-1,x))];
    const edge=(x,y,r,v)=>at(x+r,y)!==v||at(x-r,y)!==v||at(x,y+r)!==v||at(x,y-r)!==v;
    for(let k=0;k<region.length;k++){
      const idx=k*4,x=k%w,y=(k/w)|0,v=region[k],outline=edge(x,y,thickness,v);
      if(outline){p[idx]=255;p[idx+1]=195;p[idx+2]=37;p[idx+3]=255}
      else if(edge(x,y,thickness+1,v)){p[idx]=255;p[idx+1]=249;p[idx+2]=209;p[idx+3]=220}
      else {p[idx]=3;p[idx+1]=8;p[idx+2]=17;p[idx+3]=v?0:255}
    }
    ctx.putImageData(pixels,0,0);
    el.style.opacity=Number($('#opacity').value)/100;
    // Keep the contour bright when the surroundings are only partly dimmed.
    const border=document.createElement('canvas');border.width=w;border.height=h;border.setAttribute('aria-hidden','true');
    for(let k=0;k<region.length;k++)if(p[k*4]===3)p[k*4+3]=0;
    border.getContext('2d').putImageData(pixels,0,0);
    el.after(border);border.style.opacity=Math.min(1,Number($('#opacity').value)/8);
  };
  mask.src=predictedMasks[id];
}
function highlight(){
  const slider=$('#opacity'),val=Number(slider.value);
  slider.style.setProperty('--value',val+'%');
  $('#opacity-control output').textContent=val+'%';
  const el=$('#highlight');
  if(el){el.style.opacity=val/100;if(el.nextElementSibling?.tagName==='CANVAS')el.nextElementSibling.style.opacity=Math.min(1,val/8)}
}
$('#opacity').addEventListener('input',highlight);
function buildThumbs(){
  const holder=$('#thumbs');
  holder.innerHTML=scenes.map(([id,en,zh],i)=>'<button class="thumb" data-sample="'+i+'" aria-pressed="'+(i===active)+'" title="'+tr(en,zh)+'" aria-label="'+tr(en,zh)+'">'+pic(id,'thumb','')+'</button>').join('');
}
function setScene(n,focus=false){
  const last=active;
  active=(n+scenes.length)%scenes.length;
  if(last!==active && /^https?:$/.test(location.protocol)){
    const url=new URL(location.href);
    if(active===0)url.searchParams.delete('sample');
    else url.searchParams.set('sample',scenes[active][0]);
    url.hash='demo';
    try{history.replaceState(history.state,'',url)}catch{}
  }
  const thumbs=$$('.thumb'),target=thumbs[active],holder=$('#thumbs');
  thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',i===active));
  if(focus)target.focus({preventScroll:true});
  const r=target.getBoundingClientRect(),b=holder.getBoundingClientRect();
  if(r.left<b.left+5||r.right>b.right-5)holder.scrollLeft+=r.left-b.left-b.width/2+r.width/2;
  stage();
}
function stage(){
  const [id,en,zh,desc,cn,model,edit,degradation]=scenes[active],name=tr(en,zh),descText=tr(desc,cn);
  const illustration=model==='illustration',flux=model==='flux';
  const distortion={
    noise:[tr('noise','高斯噪声'),tr('Gaussian noise (σ = 0.07)','高斯噪声（σ = 0.07）')],
    blur:[tr('blur','高斯模糊'),tr('Gaussian blur (radius 2)','高斯模糊（半径 2）')],
    brightness:[tr('jitter','亮度扰动'),tr('brightness jitter (parameter 2)','亮度扰动（参数 2）')],
    'JPEG 45':['JPEG',tr('JPEG compression (quality 45)','JPEG 压缩（质量 45）')]
  }[degradation];
  const root=$('#stage'),orig=tr('Original','原图'),edited=tr('Tampered only','仅篡改'),local=tr('Localization','篡改定位');
  const tampered=illustration?tr('Tampered','篡改图'):tr('Tampered + ','篡改 + ')+distortion[0];
  const before=pic(id,'source',name+' · '+orig),after=pic(id,'input',name+' · '+tampered);
  const result=tile(after+'<canvas id="highlight" aria-hidden="true"></canvas>',local,'result');
  $('#scene-text').innerHTML='<strong>'+name+'</strong> &nbsp;'+descText;
  const caption=$('#scene-meta'),note=$('#input-note');
  note.hidden=illustration;
  note.textContent='';
  if(illustration){
    caption.textContent=tr('Method illustration · Generative edit','方法示意 · 生成式编辑');
  }else{
    const fig=flux?'S4':id==='elephant'?'S3':'3';
    caption.textContent=(flux?'FLUX.1-schnell':'SD 2.1')+' · '+(edit==='Splicing'?tr(edit,'图像拼接'):edit)+' · '+tr('Fig. ','图 ')+fig;
    note.textContent=tr('The mask was predicted from the tampered image after '+distortion[1]+'.','模型使用经过'+distortion[1]+'的篡改图预测定位掩码。');
  }
  $('#mask-note').hidden=mode!=='masks';
  $('#opacity-control').hidden=mode==='masks';
  $('#viewer').dataset.mode=mode;
  root.dataset.view=mode;
  root.classList.toggle('four-stages',flux&&mode==='panels');
  $$('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  if(mode==='panels'){
    const intermediate=flux?tile(pic(id,'edit',name+' · '+edited),edited):'';
    root.innerHTML=tile(before,orig)+intermediate+tile(after,tampered)+result;
  }else if(mode==='slider'){
    root.innerHTML='<div class="frame compare" style="--split:'+split+'%">'+after+pic(id,'source',name+' · '+orig,'divided')+tag(orig)+tag(tampered,'right')+
      '<span class="divider"><span>'+svg('drag')+'</span></span><input class="scrub" type="range" min="0" max="100" value="'+split+'" aria-label="'+tr('Original image revealed','显示原图的比例')+'"></div>'+result;
    const handle=$('.scrub');
    const adjust=()=>{
      split=Number(handle.value);
      handle.parentNode.style.setProperty('--split',split+'%');
      handle.setAttribute('aria-valuetext',split+'% '+orig);
      $('.compare .tag').style.opacity=Math.min(1,split/12);
      $('.compare .right').style.opacity=Math.min(1,(100-split)/12);
    };
    handle.oninput=adjust;adjust();
  }else{
    const maskName=illustration?tr('Illustrated mask','示意掩码'):tr('Predicted mask','预测掩码');
    const mask=tile(pic(id,'ours',maskName),maskName,'result');
    if(illustration){
      root.innerHTML=tile(before,orig)+tile(after,tampered)+mask;
      $('#mask-note').textContent=tr('White marks the illustrated tamper region. Choose an experimental example to compare predictions with ground truth.','白色为示意图中的篡改区域。选择其他实验样例可对比预测掩码与真实掩码。');
    }else{
      root.innerHTML=tile(pic(id,'gt',tr('Ground truth mask','真实掩码')),tr('Ground truth','真实掩码'))+
        tile(pic(id,'tag','TAG-WM'),'TAG-WM')+mask;
      if(flux){
        $('#mask-note').textContent=tr('White indicates the edited region. The middle mask is the TAG-WM prediction.','白色像素表示篡改区域，中间为 TAG-WM 的预测掩码。');
        return;
      }
      const options=[['tag','TAG-WM'],['gen','GenPTW'],['guard','EditGuard'],['tru','TruFor']];
      const middle=$$('.frame',root)[1];
      middle.querySelector('.tag').remove();
      const select=document.createElement('select');select.className='baseline';
      select.innerHTML=options.map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('');
      nameButton(select,tr('Comparison','对比方法'));middle.append(select);
      select.onchange=()=>{const img=$('img',middle);img.src=asset(id,select.value);img.alt=select.selectedOptions[0].textContent};
      $('#mask-note').textContent=tr('White pixels indicate the edited region. Use the middle menu to switch methods. TAG-WM uses a shared latent reference. Other methods use aligned scenes that may differ at the pixel level.','白色像素表示篡改区域。使用中间图片上的菜单切换对比方法。TAG-WM 使用共享潜变量参考。其他方法的场景已对齐，像素可能略有不同。');
    }
  }
  if($('#highlight'))drawHighlight($('#highlight'),id);
}
$('#modes').onclick=e=>{const btn=e.target.closest('[data-mode]');if(btn){mode=btn.dataset.mode;stage()}};
$('#thumbs').onclick=e=>{const btn=e.target.closest('button');if(btn)setScene(+btn.dataset.sample)};
$('#thumbs').onkeydown=e=>{
  if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){
    e.preventDefault();
    setScene(({ArrowRight:active+1,ArrowLeft:active-1,Home:0,End:scenes.length-1})[e.key],true);
  }
};
$('#prev').onclick=()=>setScene(active-1);
$('#next').onclick=()=>setScene(active+1);
const focusView=$('#focus-view'),viewer=$('#viewer');
function syncExpand(){
  $('#expand').innerHTML=svg(focusView.open?'close':'expand');
  nameButton($('#expand'),focusView.open?tr('Exit expanded view','退出放大'):tr('Expand demo','放大演示'));
}
$('#expand').onclick=()=>{
  if(focusView.open){focusView.close();return}
  $('#demo').style.minHeight=viewer.offsetHeight+'px';
  focusView.append(viewer);focusView.showModal();syncExpand();$('#expand').focus({preventScroll:true});
};
focusView.onclose=()=>{
  $('#demo').prepend(viewer);$('#demo').style.minHeight='';syncExpand();$('#expand').focus({preventScroll:true});
};
$('#help').onclick=()=>$('#guide').showModal();
$$('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
for(const d of [$('#guide'),$('#diagram')]){
  d.addEventListener('click',e=>{
    const rect=d.getBoundingClientRect();
    if(e.target===d&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))d.close();
  });
}

const phases=[
  ['key','Embed by swapping pairs','交换成对数值，嵌入水印',
    'A key selects pairs of positive and negative values in the initial noise. Each bit determines which pairs to swap. The generator sees the same values in a new arrangement.',
    '密钥在初始噪声中选出正负成对的数值。每个水印位与密钥共同决定保留或交换哪些数值。生成器收到的数值集合保持不变，只有排列发生变化。'],
  ['image','Edit or distort the image','图像编辑与失真',
    'In this example, a castle is added to the hillside. Compression or blur can also affect the whole image. The verifier must distinguish local edits from these global changes.',
    '示例中，山坡上新增了一座城堡。压缩或模糊还会影响整张图像。验证时需要区分局部篡改与全图失真。'],
  ['decode','Recover the first reading','加权解码，初步恢复水印',
    'The verifier inverts the image and uses the supplied generation record to find the same pairs. Pairs with a clearer signal and lower inversion uncertainty get more weight.',
    '验证者反演待测图像，利用给定的生成记录找到相同的数值对。信号更明显、反演误差更小的数值对在解码时获得更高权重。'],
  ['scan','Locate the edit','重建参考，定位篡改',
    'The first reading and the key reconstruct a reference in latent space. Sign mismatches reveal suspect regions without additional training. An optional trained branch refines the mask.',
    '根据初步解码的水印和密钥，在潜空间重建参考。无需额外训练，即可根据符号不一致的位置找到可疑区域。可选的训练分支能进一步细化掩码。'],
  ['shield','Read the watermark again','降低可疑区域权重，重新解码',
    'The mask reduces the influence of pairs that overlap the suspected edit. A second pass recovers the final payload from the remaining evidence.',
    '篡改掩码降低了与可疑区域重叠的数值对的权重。第二轮解码再根据剩余证据恢复最终水印。']
];
// Paths follow the gutters in the paper figure, in its original 2123 × 1207 coordinates.
// The key straddles the upper gutter. Keep the entire symbol with the embedding step.
const phaseAreas=[
  'M0 0H1378V406H253V452Q253 465 240 465H145Q132 465 132 452V406H0Z',
  'M1378 0H2123V406H1378Z',
  'M0 406H132V452Q132 465 145 465H240Q253 465 253 452V406H2123V789H0Z',
  'M0 789H1421V1207H0Z',
  'M1421 789H2123V1207H1421Z'
];
let currentPhase=-1;
function focusPhase(index){
  currentPhase=index;
  $$('#steps details').forEach((item,i)=>{item.open=i===index});
  $$('.method-figure [data-region]').forEach(area=>{
    const active=Number(area.dataset.region)===index;
    area.setAttribute('aria-pressed',String(active));
    area.classList.toggle('dimmed',index!==-1&&!active);
  });
  $$('.show-pipeline').forEach(btn=>{btn.disabled=index===-1});
  $('#diagram-title').textContent=index===-1?tr('Watermarking pipeline','水印嵌入、定位与校正解码'):tr(phases[index][1],phases[index][2]);
}
function switchPhase(index){
  focusPhase(currentPhase===index?-1:index);
}
function method(){
  $('#steps').innerHTML=phases.map(([icon,en,zh,text,cn],i)=>
    '<details class="step-detail" name="method"><summary><i class="step-icon">'+svg(icon)+'</i><span>'+tr(en,zh)+'</span>'+svg('down')+'</summary><p>'+tr(text,cn)+'</p></details>').join('');
  $$('#steps summary').forEach((heading,i)=>{
    heading.onclick=e=>{e.preventDefault();switchPhase(i)};
  });
  $$('.method-figure').forEach(figure=>{
    $('.phase-map',figure)?.remove();
    const name=tr('Select a region in the watermarking pipeline','选择水印流程图中的区域');
    const controls=phases.map(([,en,zh],i)=>{
      const label=tr(en,zh);
      return '<path d="'+phaseAreas[i]+'" data-region="'+i+'" role="button" tabindex="0" aria-label="'+label+'"><title>'+label+'</title></path>';
    }).join('');
    figure.insertAdjacentHTML('beforeend','<svg class="phase-map" role="group" aria-label="'+name+'" viewBox="0 0 2123 1207" preserveAspectRatio="none">'+controls+'</svg>');
    $$('[data-region]',figure).forEach((area,i)=>{
      area.addEventListener('click',()=>switchPhase(i));
      area.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)switchPhase(i)}
      });
    });
  });
  focusPhase(currentPhase);
}
$$('.show-pipeline').forEach(button=>button.onclick=()=>focusPhase(-1));
function diagramZoom(zoomed){
  const el=$('.diagram-scroll');
  el.classList.toggle('zoomed',zoomed);
  $('#scale').innerHTML=svg(zoomed?'minus':'zoom');
  nameButton($('#scale'),zoomed?tr('Fit diagram','适应窗口'):tr('Actual size','原始大小'));
  const selected=$('[aria-pressed="true"]',el);
  if(zoomed&&selected){
    const box=el.getBoundingClientRect(),part=selected.getBoundingClientRect();
    el.scrollLeft+=part.left-box.left+(part.width-el.clientWidth)/2;
    el.scrollTop+=part.top-box.top+(part.height-el.clientHeight)/2;
  }else{
    el.scrollLeft=0;el.scrollTop=0;
  }
}
$('#open-diagram').onclick=()=>{$('#diagram').showModal();diagramZoom(false)};
$('#scale').onclick=()=>diagramZoom(!$('.diagram-scroll').classList.contains('zoomed'));

let topic='recovery', sortKey='fid', descending=false, point=extraction.img2img.x.length-1;
function methodName(name){
  if(name==='Proposed')return tr('Ours','本文方法');
  if(name==='None')return tr('No watermark','无水印');
  return name;
}
function descriptions(){
  return {
    recovery:tr('On SD 2.1, SelfAuthDiffusion recovers 99.5% of watermark bits after local edits and 95.8% after additional degradation. Using the predicted mask for a second pass improves the latter result from 93.9% to 95.8%.','在 SD 2.1 上，SelfAuthDiffusion 对局部编辑图像的水印提取位准确率为 99.5%。编辑后再施加退化时，利用预测掩码进行第二轮解码，将位准确率从 93.9% 提升至 95.8%。'),
    quality:tr('On SD 2.1, the unwatermarked baseline scores 71.84 FID and 0.3543 CLIPScore. SelfAuthDiffusion scores 71.23 and 0.3547 respectively, with similar alignment between the prompts and the generated images.','在 SD 2.1 上，无水印基线的 FID 为 71.84，CLIPScore 为 0.3543。SelfAuthDiffusion 的两项指标分别为 71.23 和 0.3547，生成图像与提示词的匹配程度接近无水印基线。'),
    localization:tr('How much of the edited area does each method find? After local editing and degradation, SelfAuthDiffusion achieves a mean IoU of 0.864 on SD 2.1 and 0.838 on FLUX.1-schnell. Pixel-level evaluation requires spatially aligned edits.','各方法能定位多少篡改区域？在局部编辑并叠加退化后，SelfAuthDiffusion 在 SD 2.1 和 FLUX.1-schnell 上的平均 IoU 分别达到 0.864 和 0.838。像素级评估限于空间对齐的编辑。'),
    detection:tr('Can the verifier still detect the watermark? Across nine distortions on SD 2.1, SelfAuthDiffusion reaches a mean ROC-AUC of 0.9984 and a true positive rate of 95.71% at a 0.1% false positive rate.','经历图像退化后，还能检测到水印吗？在 SD 2.1 的九类退化测试中，SelfAuthDiffusion 的平均 ROC-AUC 为 0.9984。在误报率为 0.1% 时，平均真正率为 95.71%。')
  };
}
$('#topics').onclick=e=>{
  const b=e.target.closest('button');if(!b||b.dataset.topic===topic)return;
  topic=b.dataset.topic;
  sortKey=topic==='quality'?'fid':'tpr';descending=sortKey==='tpr';showChart();
};
$('#topics').onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const buttons=$$('#topics button'),index=buttons.indexOf(e.target);
  if(index===-1)return;
  const twoRows=matchMedia('(max-width:1020px)').matches;
  const next={ArrowRight:index+1,ArrowLeft:index-1,Home:0,End:buttons.length-1};
  if(twoRows){next.ArrowDown=index+2;next.ArrowUp=index-2}
  if(!Object.hasOwn(next,e.key))return;
  e.preventDefault();
  const target=buttons[(next[e.key]+buttons.length)%buttons.length];
  target.focus({preventScroll:true});target.click();
};
const cols={
  fid:['FID ↓',2],clip:['CLIPScore ↑',4],lpips:['LPIPS ↓',4],auc:['ROC-AUC ↑',4],tpr:['TPR ↑',2]
};
function showTable(){
  const q=topic==='quality',columns=q?['fid','clip','lpips']:['auc','tpr'];
  const rows=quality.filter(d=>q||d.auc!==null).sort((a,b)=>{
    if(a[sortKey]==null)return 1;if(b[sortKey]==null)return -1;
    return (descending?-1:1)*(a[sortKey]-b[sortKey]);
  });
  $('#table-title').textContent=q?tr('Image generation quality','图像生成质量对比'):tr('Detection after distortion','退化后的水印检测');
  const headings=columns.map(k=>{
    const active=k===sortKey,dir=active?(descending?'descending':'ascending'):'none';
    const label=tr('Sort by ','按此指标排序 ')+cols[k][0];
    return '<th scope="col" aria-sort="'+dir+'"><button type="button" data-sort="'+k+'" title="'+label+'" aria-label="'+label+'">'+cols[k][0]+'</button></th>';
  });
  const head='<thead><tr><th scope="col">'+tr('Method','方法')+'</th>'+headings.join('')+'</tr></thead>';
  const body=rows.map(row=>{
    const ours=row.name==='Proposed',label=ours?'SelfAuthDiffusion':methodName(row.name);
    return '<tr class="'+(ours?'ours':row.name==='None'?'baseline-row':'')+'"><th scope="row">'+(ours?'<span class="full-method">'+label+'</span><span class="short-method">'+methodName(row.name)+'</span>':label)+'</th>'+
      columns.map(k=>{
        const val=row[k],display=val===null?'—':k==='tpr'?(val*100).toFixed(2)+'%':val.toFixed(cols[k][1]);
        const best=val!==null&&val===(['fid','lpips'].includes(k)?Math.min:Math.max)(...rows.map(r=>r[k]).filter(n=>n!==null));
        return '<td>'+(best?'<strong>'+display+'</strong>':display)+'</td>';
      }).join('')+'</tr>';
  }).join('');
  $('#results-table').innerHTML=head+'<tbody>'+body+'</tbody>';
  $('#table-info').textContent=tr('Table 1. Select a metric to sort. Arrows indicate the preferred direction. ','论文表 1。点击指标可排序，箭头表示指标的优化方向。')+(q?
    tr('FID compares image distributions. CLIPScore measures prompt alignment. LPIPS measures the perceptual difference from the corresponding unwatermarked image. Latent methods can change the generation trajectory, which limits LPIPS comparisons with post-processing methods.','FID 衡量图像分布差异，CLIPScore 衡量图文匹配程度。LPIPS 衡量与对应无水印图像的感知差异。潜变量水印可能改变生成轨迹，因此跨嵌入机制的 LPIPS 数值仅供参考。'):
    tr('Averages over nine distortions with 500 positive and 1,500 negative scores per condition. TPR is measured at 0.1% FPR. This test measures image-level detection. Bit accuracy is reported under Watermark extraction.','每种条件包含 500 个正样本分数和 1,500 个负样本分数，表中为九类退化的平均值。TPR 在 0.1% 误报率下测量。这里评估图像级水印检测，水印位准确率见“水印提取”。'));
}
$('#results-table').onclick=e=>{
  const b=e.target.closest('[data-sort]');if(!b)return;
  const k=b.dataset.sort;descending=sortKey===k?!descending:!['fid','lpips'].includes(k);sortKey=k;
  showTable();$('#results-table [data-sort="'+k+'"]').focus({preventScroll:true});
};
const curveLabels={
  img2img:['Img2Img strength','重生成强度'],jpeg:['JPEG quality','JPEG 质量'],blur:['Blur radius','模糊半径'],noise:['Noise standard deviation','噪声标准差'],
  crop:['Crop scale','裁剪比例'],resize:['Resize scale','缩放比例'],brightness:['Brightness factor','亮度系数'],dropout:['Dropout rate','像素丢失率'],transmission:['Transmission rounds','传输轮数']
};
const colors=['var(--accent)','#e16a3f','#159879','#aa69cc','#8391a7'];
function plotCurves(){
  if(topic!=='recovery')return;
  const key=$('#condition').value,{x,bitAcc}=extraction[key],lines=Object.entries(bitAcc);
  const label=tr(...curveLabels[key]),slider=$('#severity');
  slider.max=x.length-1;slider.value=point;slider.setAttribute('aria-label',label);slider.setAttribute('aria-valuetext',label+' '+x[point]);
  const w=Math.max(218,$('#plot').clientWidth),ht=235,left=49,top=16,bottom=ht-33,right=w-18;
  const pos=i=>left+(right-left)*i/(x.length-1),least=Math.min(...Object.values(bitAcc).flat());
  const min=Math.min(.8,Math.max(0,Math.floor(least*5)/5)),height=v=>top+(1-v)/(1-min)*(bottom-top);
  let body='';
  for(let j=0;j<5;j++){
    const v=min+(1-min)*j/4,y=height(v);
    body+='<path d="M'+left+' '+y+'H'+right+'" stroke="var(--border)" stroke-dasharray="3 3"/><text x="'+(left-10)+'" y="'+(y+4)+'" text-anchor="end">'+Math.round(v*100)+'%</text>';
  }
  x.forEach((num,i)=>{
    body+='<text x="'+pos(i)+'" y="'+(bottom+23)+'" text-anchor="middle" style="'+(i===point?'fill:var(--accent);font-weight:700':'')+'">'+num+'</text>';
  });
  body+='<path stroke="var(--accent)" opacity=".5" stroke-dasharray="4 3" d="M'+pos(point)+' '+top+'V'+bottom+'"/>';
  lines.map(([,arr],j)=>{
    const points=arr.map((v,i)=>pos(i)+','+height(v)).join(' ');
    return '<polyline fill="none" stroke="'+colors[j]+'" stroke-width="'+(j?1.9:3.1)+'" stroke-linejoin="round" points="'+points+'"/>'+
      arr.map((v,i)=>'<circle cx="'+pos(i)+'" cy="'+height(v)+'" r="'+(i===point?4.8:2.8)+'" fill="'+colors[j]+'" stroke="var(--surface)" stroke-width="1.2"/>').join('');
  }).reverse().forEach(line=>body+=line);
  $('#plot').innerHTML='<svg viewBox="0 0 '+w+' '+ht+'" aria-hidden="true">'+body+'</svg>';
  $('#readouts').innerHTML='<div class="setting"><span>'+label+'</span><strong>'+x[point]+'</strong></div>'+lines.map(([name,arr],j)=>
    '<div class="reading" style="--swatch:'+colors[j]+'"><span>'+methodName(name)+'</span><b>'+(arr[point]*100).toFixed(2)+'%</b></div>').join('');
  $('#condition-note').textContent=tr('SD 2.1 · Approximate BitAcc values read from the vector curves in Supplementary Fig. S2. Drag the slider or select a point to compare settings. GS, TAG-WM and our method carry 256 bits. GenPTW and EditGuard carry 64 bits.','SD 2.1 · 位准确率为补充材料图 S2 矢量曲线的近似读数。拖动滑块或点击曲线可切换测试档位。GS、TAG-WM 和本文方法使用 256 位水印，GenPTW 与 EditGuard 使用 64 位水印。')+
    (key==='img2img'?tr(' Img2Img uses localization-assisted re-decoding for our method and TAG-WM.','Img2Img 实验中，本文方法与 TAG-WM 均采用定位辅助的二次解码。'):'');
}
$('#condition').onchange=()=>{point=extraction[$('#condition').value].x.length-1;plotCurves()};
$('#severity').oninput=e=>{point=Number(e.target.value);plotCurves()};
$('#plot').onclick=e=>{
  const box=$('#plot').getBoundingClientRect(),last=extraction[$('#condition').value].x.length-1;
  point=Math.max(0,Math.min(last,Math.round((e.clientX-box.left-49)/(box.width-67)*last)));plotCurves();
};
new ResizeObserver(()=>plotCurves()).observe($('#plot'));

let generator='sd';
function showChart(){
  const recovery=topic==='recovery', bars=recovery||topic==='localization';
  $('#bar-panel').hidden=$('#edit-protocol').hidden=!bars;
  $('#table-panel').hidden=bars;
  $('#condition-panel').hidden=!recovery;
  $('#metric').parentElement.hidden=recovery;
  $$('#topics button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.topic===topic));
  $('#result-summary').textContent=descriptions()[topic];
  if(!bars){showTable();return}
  if(recovery)plotCurves();
  const index=recovery?3:Number($('#metric').value),isFlux=generator==='flux',edit=$('#edit').value;
  $$('#models button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.model===generator));
  $('#edit').parentElement.hidden=isFlux;
  $('#edit-protocol').textContent=(isFlux?tr('Table 3. FLUX.1-schnell results are averages across the four edit types.','论文表 3。FLUX.1-schnell 的结果为四类编辑的平均值。'):tr('Tables 2 and 4. “All edits” averages four editing methods. The degraded average for our method uses the aggregate reported in Table 4. Other averages use the rounded rows in Table 2.','论文表 2 和表 4。“全部编辑方式”取四类编辑的平均值。本文方法在编辑后退化条件下的均值采用表 4 汇总结果，其他均值由表 2 已舍入的数据计算。'))+tr(' The proposed method uses the trained refinement branch.','本文方法采用可训练的细化分支。');
  const titles=[tr('Pixel-level AUC','像素级 AUC'),tr('Intersection over union (IoU)','交并比（IoU）'),tr('Pixel-level F1 score','像素级 F1 分数'),tr('Watermark bit accuracy','水印位准确率')];
  const defs=[
    tr('Pixel AUC measures how well the scores separate edited from unedited pixels.','像素级 AUC 衡量预测分数区分篡改与未篡改像素的能力。'),
    tr('IoU is the overlap between the predicted and true masks divided by their union.','IoU 是预测掩码与真实掩码的交集面积除以二者的并集面积。'),
    tr('F1 is the harmonic mean of precision and recall for the edited pixels.','F1 是篡改像素精确率与召回率的调和平均数。'),
    tr('Bit accuracy is the fraction of watermark bits recovered correctly.','位准确率是正确恢复的水印位数占全部水印位数的比例。')+
      (isFlux?'':tr(' PAI reports image-level detection, and TruFor does not recover bits. Both are excluded here.','PAI 报告图像级检测准确率，TruFor 不恢复水印，因此两者未列入比较。'))
  ];
  $('#metric-name').textContent=titles[index];
  $('#metric-info').textContent=defs[index]+tr(' Higher is better.','数值越高越好。');
  const format=v=>{const rounded=Math.round((v+Number.EPSILON)*1000);return index===3?(rounded/10).toFixed(1)+'%':(rounded/1000).toFixed(3)};
  $('#chart').innerHTML=Object.entries(benchmark[generator]).map(([name,rows])=>{
    const chosen=(isFlux||edit==='avg')?rows:[rows[Number(edit)]];
    if(chosen[0][index]===null)return '';
    // Table 4 gives the aggregate before individual editing results were rounded in Table 2.
    const fullAggregate=[0.976,0.864,0.921,0.958];
    const value=i=>!isFlux&&edit==='avg'&&name==='Proposed'&&i>=4?
      fullAggregate[i-4]:chosen.reduce((s,r)=>s+r[i],0)/chosen.length;
    return '<div class="chart-row"><span>'+methodName(name)+'</span><div class="bars">'+[value(index),value(index+4)].map((v,n)=>
      '<div class="bar" style="--w:'+(v*100)+'%"><span class="sr">'+(n?tr('Edit and degradation','编辑后退化'):tr('Edit only','仅编辑'))+'</span><b>'+format(v)+'</b></div>').join('')+'</div></div>';
  }).join('');
}
$('#models').onclick=e=>{const btn=e.target.closest('[data-model]');if(btn){generator=btn.dataset.model;showChart()}};
$('#edit').onchange=showChart;
$('#metric').onchange=showChart;
let copyTimer;
function resetCopy(){
  $('#copy').innerHTML=svg('copy')+'<span>'+tr('Copy BibTeX','复制 BibTeX')+'</span>';
  $('#copied').textContent='';
}
$('#copy').onclick=async()=>{
  const bib=$('#bib'),content=bib.textContent;
  let copied=false;
  try{await navigator.clipboard.writeText(content);copied=true}
  catch{
    const selection=getSelection(),range=document.createRange();range.selectNodeContents(bib);
    selection.removeAllRanges();selection.addRange(range);
    try{copied=document.execCommand('copy')}catch{}
    if(copied)selection.removeAllRanges();
  }
  const message=copied?tr('Copied','已复制'):tr('Selected · Ctrl/Cmd+C','已选中，请手动复制');
  $('#copied').textContent=message;
  $('#copy').innerHTML=svg(copied?'check':'copy')+'<span>'+message+'</span>';
  clearTimeout(copyTimer);copyTimer=setTimeout(resetCopy,2300);
};
const phrases=$$('[data-zh]').map(el=>[el,el.textContent]);
function renderLanguage(){
  html.lang=chinese?'zh-CN':'en';
  phrases.forEach(([el,en])=>el.textContent=tr(en,el.dataset.zh));
  nameButton($('#language'),tr('切换到中文','Switch to English'));
  nameButton($('#menu'),tr('Menu','菜单'));
  $('.code-link').title=tr('Private GitHub repository · Access required','GitHub 私有仓库，需要访问权限');
  $('#condition').setAttribute('aria-label',tr('Distortion','图像退化类型'));
  $('#topics').setAttribute('aria-label',tr('Results by task','按任务查看实验结果'));

  nameButton($('#prev'),tr('Previous example','上一个样例'));
  nameButton($('#next'),tr('Next example','下一个样例'));
  nameButton($('#help'),tr('How to use the demo','演示说明'));
  nameButton($('#open-diagram'),tr('Enlarge pipeline diagram','放大流程图'));
  $$('.close').forEach(b=>nameButton(b,tr('Close','关闭')));
  for(const [sel,en,zh] of [['#metric','Metric','指标'],['#edit','Editing method','编辑方式'],['#models','Generator','生成模型'],['#modes','Demo view','演示模式'],['#thumbs','Examples','实验样例'],['#nav','Page sections','章节']]){
    $(sel).setAttribute('aria-label',tr(en,zh));
  }
  syncTheme();syncExpand();buildThumbs();setScene(active);method();showChart();resetCopy();followPage();
}
$('#language').onclick=()=>{chinese=!chinese;renderLanguage();storePreference('lang',html.lang)};
renderLanguage();
