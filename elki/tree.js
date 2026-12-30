'use strict';

const $ = id => document.getElementById(id);
const scene = $('scene');
const shapes={ball:'Шар',star:'Звезда',bell:'Колокольчик',fir:'Ёлочка'};
const slotShapes = Object.keys(shapes);
const entries = new Map();
const painted = new Map();
let selected, fileVersion=0, database, storageReady=false, renderer;
const graphics = window.elkaImages;
function asset(prefix) {
  return graphics[Object.keys(graphics).find(name=>name.startsWith(prefix))];
}
const emptyImage = {};

let treeAssets;
// Use the renderer's ring sizes so a collection never changes halfway round a branch.
function defaultShape(id){
  let row=0,offset=id;
  while(offset>=window.treeRingSize(row)){offset-=window.treeRingSize(row++);}
  return slotShapes[(offset+row)%slotShapes.length];
}
function snapshot(){
  const appearance={preset:'classic',foliage:'https://yastatic.net/s3/home/elka_2027/elka_textures/home.webp'};
  // Five complete rings for a new tree. Keep older, higher-numbered slots accessible.
  let count=0,row=0;
  const lastSlot=Math.max(-1,...entries.keys());
  while(row<5 || count<=lastSlot || count<=entries.size)count+=window.treeRingSize(row++);
  const items=Array.from({length:count},(_,id)=>{
    const entry=entries.get(id), form=Object.hasOwn(shapes,entry?.shape)?entry.shape:defaultShape(id);
    return {key:'slot:'+id,toyId:entry?String(id):null,title:shapes[form],caption:'',preset:'classic',
      image:{url:painted.get(id)||emptyImage[form],aspect:1,hook:.5},...(id<7?{personalSlot:id}:{})};
  });
  return {initialSection:'crown',appearance,foliage:appearance.foliage,treeAssets,
    starImage:asset('star-Bug'),placeholder:emptyImage.ball,sections:[
      {key:'mine',status:'ready',items:items.slice(0,7),personalSlotCount:7,personalRowCount:1,appearance},
      {key:'mixed',status:'ready',items:items.slice(7),appearance}
    ]};
}
// Short texture keys keep atlas comparisons independent of the encoded photo size.
function textureUrl(canvas){
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    if(blob)resolve(URL.createObjectURL(blob));
    else reject(new Error('Could not encode the ornament texture'));
  },'image/png'));
}
async function decorate(entry){
  const picture=new Image();
  picture.src=entry.photo;
  await picture.decode();
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=400;
  const g=canvas.getContext('2d');
  // The top of the texture is the renderer's branch anchor.
  g.translate(200,0);
  g.strokeStyle='#776345';g.lineWidth=4;g.beginPath();g.moveTo(-2,0);
  g.bezierCurveTo(-15,8,7,23,1,44);g.stroke();
  g.strokeStyle='#d5bd8d';g.lineWidth=1.5;g.stroke();
  g.translate(0,48);
  g.rotate(((entry.id % 5)-2)*.032);
  const paper=g.createLinearGradient(-136,0,142,355);
  paper.addColorStop(0,'#e2e2e2');
  paper.addColorStop(1,'#cacaca');
  g.fillStyle=paper;
  g.fillRect(-142,18,284,332);
  const side=Math.min(picture.width,picture.height);

  g.drawImage(picture,(picture.width-side)/2,(picture.height-side)/2,side,side,-129,31,258,258);

  g.shadowColor='#38221188';g.shadowBlur=3;g.shadowOffsetX=2;
  const clip=g.createLinearGradient(-7,0,7,0);
  clip.addColorStop(0,'#977243');clip.addColorStop(.3,'#ebc48b');clip.addColorStop(.8,'#c59864');clip.addColorStop(1,'#835d37');
  g.fillStyle=clip;g.fillRect(-7,-12,14,48);
  g.shadowBlur=g.shadowOffsetX=0;g.fillStyle='#74624e';g.fillRect(-7,7,14,3);
  if(entry.signature){
    g.fillStyle='#322b27';g.textAlign='center';g.textBaseline='middle';
    let lines=[];
    for(let size=20;size>=8;size--){
      g.font='500 '+size+'px Arial, sans-serif';lines=[''];
      for(const char of entry.signature){
        const i=lines.length-1;
        if(g.measureText(lines[i]+char).width>253)lines.push(char.trimStart());
        else lines[i]+=char;
      }
      const step=size*1.14;
      if(lines.length*step<=49){
        lines.forEach((line,i)=>g.fillText(line,0,319+(i-(lines.length-1)/2)*step));break;
      }
    }
  }
  return textureUrl(canvas);
}
async function updateTree(){
  for(const entry of entries.values())if(!painted.has(entry.id))painted.set(entry.id,await decorate(entry));
  renderer?.applySnapshot(snapshot());
}
function activate(item){
  const key=typeof item==='string'?item:item?.key;
  if(!key?.startsWith('slot:'))return;
  const id=Number(key.slice(5));
  entries.has(id)?view(entries.get(id)):edit(id);
}
const targets=$('targets');
const header=document.querySelector('header');
const hitButtons=new Map();
let lastScroll=0;
function syncTargets(items,scroll){
  if(Math.abs(scroll-lastScroll)>.004){
    const hide=scroll>lastScroll && scroll>.015 && !header.contains(document.activeElement) && !$('editor').open && !$('viewer').open;
    header.classList.toggle('tree-header-hidden',hide);
    lastScroll=scroll;
  }
  const seen=new Set();
  for(const hit of items){
    if(!hit.key?.startsWith('slot:'))continue;
    seen.add(hit.key);
    let b=hitButtons.get(hit.key);
    if(!b){b=document.createElement('button');b.dataset.slot=hit.key;b.onclick=e=>{if(e.detail===0)activate(b.dataset.slot)};targets.append(b);hitButtons.set(hit.key,b);}
    const label=((entries.has(+hit.key.slice(5))?'Посмотреть фото':'Добавить фото')+' — '+shapes[defaultShape(+hit.key.slice(5))]);
    if(b.getAttribute('aria-label')!==label)b.setAttribute('aria-label',label);
    const box=[hit.x,hit.y,hit.width,hit.height].map(Math.round);
    const bounds=box.join(',');
    if(bounds!==b.dataset.bounds){
      b.dataset.bounds=bounds;
      Object.assign(b.style,{left:box[0]+'px',top:box[1]+'px',width:box[2]+'px',height:box[3]+'px'});
    }
  }
  for(const [key,b] of hitButtons)if(b.hidden===seen.has(key))b.hidden=!b.hidden;
}
function reportError(error){console.error(error);$('scene-status').hidden=false;$('scene-status').textContent='Для отображения ёлки включите аппаратное ускорение в браузере.';}
function view(entry) {
  $('full').src=entry.photo;
  $('caption').textContent=entry.signature||'';
  $('caption').hidden=!entry.signature;
  $('viewer').showModal();
}
let draftPhoto='',saving=false;
function refreshForm(){
  $('submit-photo').disabled=saving||!storageReady||!draftPhoto||!$('signature').value.trim();
}
function edit(id){
  selected=id;draftPhoto='';saving=false;fileVersion++;
  $('upload-form').reset();$('thumbnail').hidden=true;$('thumbnail').removeAttribute('src');
  $('drop-text').textContent='Перетащите сюда файл для загрузки';
  $('file-action-text').textContent='Выбрать файл';
  $('file').disabled=false;
  $('status').textContent=storageReady?'':'Хранилище браузера недоступно.';
  refreshForm();$('editor').showModal();
}
$('editor').addEventListener('close',()=>{fileVersion++;draftPhoto='';$('drop-zone').classList.remove('dragging');});
$('signature').addEventListener('input',refreshForm);
for(const d of document.querySelectorAll('dialog')){
  d.querySelector('.close').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
}
async function preparePhoto(file){
  if(!file||saving)return;
  const version=++fileVersion;
  draftPhoto='';$('thumbnail').hidden=true;refreshForm();
  $('status').textContent='Подготовка фото…';
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();img.src=url;await img.decode();
    if(version!==fileVersion)return;
    const ratio=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight));
    const surface=document.createElement('canvas');
    surface.width=Math.max(1,Math.round(img.width*ratio));surface.height=Math.max(1,Math.round(img.height*ratio));
    surface.getContext('2d').drawImage(img,0,0,surface.width,surface.height);
    draftPhoto=surface.toDataURL('image/jpeg',.88);
    $('thumbnail').src=draftPhoto;$('thumbnail').hidden=false;
    $('drop-text').textContent=file.name;$('file-action-text').textContent='Заменить файл';$('status').textContent='';
  }catch{if(version===fileVersion){$('drop-text').textContent='Перетащите сюда файл для загрузки';$('file-action-text').textContent='Выбрать файл';$('status').textContent='Не удалось открыть фото. Выберите JPG, PNG или WebP.';}}
  finally{URL.revokeObjectURL(url);if(version===fileVersion)refreshForm();}
}
$('file').onchange=e=>preparePhoto(e.target.files[0]);
const dropZone=$('drop-zone');
for(const event of ['dragenter','dragover'])dropZone.addEventListener(event,e=>{e.preventDefault();dropZone.classList.add('dragging');});
dropZone.addEventListener('dragleave',e=>{if(!dropZone.contains(e.relatedTarget))dropZone.classList.remove('dragging');});
dropZone.addEventListener('drop',e=>{e.preventDefault();dropZone.classList.remove('dragging');preparePhoto(e.dataTransfer.files[0]);});
$('upload-form').onsubmit=e=>{
  e.preventDefault();if($('submit-photo').disabled)return;
  const version=fileVersion;
  const entry={id:selected,shape:defaultShape(selected),photo:draftPhoto,signature:$('signature').value.trim()};
  saving=true;refreshForm();
  function failed(){
    if(version!==fileVersion)return;
    saving=false;$('status').textContent='Не удалось сохранить фото. Попробуйте ещё раз.';refreshForm();
  }
  try{
    const tx=database.transaction('photos','readwrite');tx.objectStore('photos').add(entry);
    tx.oncomplete=()=>{entries.set(entry.id,entry);if(version===fileVersion)$('editor').close();updateTree();};
    tx.onabort=failed;
  }catch{failed();}
};
function openCollection(){
  return new Promise(resolve=>{
    try{
      const request=indexedDB.open('b5a-holiday-tree',3);
      request.onupgradeneeded=event=>{
        const store=event.oldVersion===0
          ? request.result.createObjectStore('photos',{keyPath:'id'})
          : request.transaction.objectStore('photos');
        if(event.oldVersion===1)store.clear();
        for(const {id,photo,signature} of demoTreePhotos){
          const lookup=store.get(id);
          lookup.onsuccess=()=>{
            const current=lookup.result;
            if(!current)store.add({id,photo,signature});
            else if(current.photo===photo)store.put({...current,signature});
          };
        }
      };
      request.onerror=()=>resolve();
      request.onblocked=()=>{
        scene.dataset.storageBlocked='true';
        resolve();
        $('scene-status').hidden=false;
        $('scene-status').textContent='Закройте другие вкладки с ёлкой, чтобы обновить фотографии.';
      };
      request.onsuccess=()=>{
        delete scene.dataset.storageBlocked;
        database=request.result;
        database.onversionchange=()=>database.close();

        const all=database.transaction('photos').objectStore('photos').getAll();
        all.onerror=()=>resolve();
        all.onsuccess=async()=>{
          for(const entry of all.result)entries.set(entry.id,entry);
          storageReady=true;
          try{await updateTree();}catch(error){reportError(error);}finally{resolve();}
          refreshForm();
          if($('editor').open)$('status').textContent='';
          if(scene.classList.contains('tree-ready'))$('scene-status').hidden=true;
        };
      };
    }catch{storageReady=false;resolve();}
  });
}

async function startTree(){
try{
  [treeAssets]=await Promise.all([classicFoliage(graphics['b5a-classic.webp']),openCollection(), ...slotShapes.map(async key=>{
    const canvas=await amberOrnament(holidayMaterials[key+'.png']);
    emptyImage[key]=await textureUrl(canvas);
  })]);
  renderer=window.mountYandexTree(scene,snapshot(),{
    platform:matchMedia('(pointer:coarse)').matches?'touch':'desktop',
    reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,soundEnabled:false,
    onActivate:activate,onFrame:syncTargets,onError:reportError
  });
  renderer.ready.then(()=>{
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      scene.classList.add('tree-ready');
      $('scene-status').hidden=!scene.dataset.storageBlocked;
    }));
  }).catch(reportError);
}catch(error){reportError(error);}


}
startTree();
