'use strict';

function quietSpin(scene){
  let elapsed=0;
  const sparks=new Set();
  function reset(){elapsed=0;for(const spark of sparks)spark.remove();sparks.clear();}
  return {
    get particles(){return sparks.size;},get power(){return 0;},reset,dispose:reset,
    update(dt,speed,enabled){
      if(!enabled){if(sparks.size)reset();return;}
      if(Math.abs(speed)<1){elapsed=0;return;}
      elapsed+=Math.min(.1,dt);
      if(elapsed<.32||sparks.size>=3)return;
      elapsed=0;
      const spark=document.createElement('i');spark.className='branch-glint';
      spark.setAttribute('aria-hidden','true');
      spark.style.left=(39+Math.random()*22)+'%';spark.style.top=(41+Math.random()*41)+'%';
      sparks.add(spark);scene.append(spark);
      spark.addEventListener('animationend',()=>{spark.remove();sparks.delete(spark);},{once:true});
    }
  };
}
// A shorter course of boughs sits in the gaps below each outward-facing tier.
function layeredSpruce(tier,Geometry,Attribute,isCrownTip){
  const outer=shapeBoughs(tier.positions), count=outer.length/3;
  const positions=new Float32Array(outer.length*2), uv=new Float32Array(tier.uv.length*2);
  const colors=new Float32Array(positions.length);const indices=[];
  positions.set(outer);colors.fill(1,0,outer.length);
  uv.set(tier.uv);uv.set(tier.uv,tier.uv.length);
  const angle=.29,cs=Math.cos(angle),sn=Math.sin(angle);
  for(let i=0;i<outer.length;i+=3){
    const x=outer[i],y=outer[i+1],z=outer[i+2],rad=Math.hypot(x,z);
    const scale=.94+.055*Math.sin(5*Math.atan2(z,x)+.4);
    positions.set([(x*cs-z*sn)*scale,y-.078*rad,(x*sn+z*cs)*scale],outer.length+i);
    colors.set([.65,.78,.72],outer.length+i);
  }
  for(const start of [0,count]){
    // The canopy silhouette needs its full angular resolution; the hidden
    // underlayer can use wider strips. Needle detail comes from the texture.
    const stride=tier.columns+1,step=start===0?1:2;
    for(let row=0;row<tier.rows;row+=2)for(let col=0;col<tier.columns;col+=step){
      const a=start+row*stride+col,b=start+Math.min(row+2,tier.rows)*stride+col;
      const span=Math.min(step,tier.columns-col);
      indices.push(a,b,a+span,a+span,b,b+span);
    }
  }
  const tipLight=new Float32Array(count*2);
  if(isCrownTip){
    let bottom=Infinity,top=-Infinity;
    for(let i=1;i<outer.length;i+=3){bottom=Math.min(bottom,outer[i]);top=Math.max(top,outer[i]);}
    for(let i=0;i<tipLight.length;i++){
      const height=(positions[i*3+1]-bottom)/(top-bottom);
      const t=Math.max(0,Math.min(1,(height-.28)/.68));
      tipLight[i]=t*t*(3-2*t);
    }
  }
  const geo=new Geometry();
  geo.setAttribute('tipLight',new Attribute(tipLight,1));
  geo.setAttribute('position',new Attribute(positions,3));geo.setAttribute('color',new Attribute(colors,3));
  geo.setAttribute('uv',new Attribute(uv,2));geo.setIndex(indices);geo.computeBoundingSphere();return geo;
}

async function amberOrnament(source){
  const image=new Image();image.src=source;await image.decode();
  const c=document.createElement('canvas');c.width=image.width;c.height=image.height;
  const g=c.getContext('2d');g.drawImage(image,0,0);
  const x=c.width*.5,y=c.height*.57,size=Math.min(c.width,c.height)*.056;
  g.lineCap='round';g.beginPath();g.moveTo(x-size,y);g.lineTo(x+size,y);g.moveTo(x,y-size);g.lineTo(x,y+size);
  g.lineWidth=size*.51;g.strokeStyle='#805438';g.stroke();g.lineWidth=size*.32;g.strokeStyle='#fff9f0';g.stroke();
  return c;
}
// The body, transition and crown use different UV layouts, but share one colour map.
async function classicFoliage(source){
  const image=new Image();image.src=source;await image.decode();
  const canvas=document.createElement('canvas');
  canvas.width=image.width;canvas.height=image.height;
  const g=canvas.getContext('2d');g.drawImage(image,0,0);
  const frame=g.getImageData(0,0,image.width,image.height);
  const pixels=frame.data,original=new Uint8ClampedArray(pixels);
  for(let i=0;i<pixels.length;i+=4){
    if(!pixels[i+3])continue;
    const green=original[i+1];
    // Follow the lit needle ridges on two scales; leave the hollows dark.
    const x=(i/4)%image.width,y=Math.floor(i/(4*image.width));
    const neighbor=(dx,dy)=>original[(Math.max(0,Math.min(image.height-1,y+dy))*image.width+Math.max(0,Math.min(image.width-1,x+dx)))*4+1];
    const ridge=Math.max(0,green-(neighbor(-2,-2)+neighbor(3,1)+neighbor(1,5))/3);
    const exposed=Math.max(0,green-(neighbor(-8,3)+neighbor(6,7))/2);
    const crystals=((x*43+y*67+x*y*3)%23)/23;
    // Narrow the frost mask to high-contrast, exposed tips; keep the base colour in shadow.
    const tip=Math.max(0,ridge*.019+exposed*.009-.12);
    const glint=Math.min(.53,tip*tip)*(.74+.26*crystals);
    const tint=[189,211,208];
    // Slightly separate exposed needles from the softer inner foliage.
    const needleContrast=.89+.028*Math.tanh((green-68)/42);
    for(let k=0;k<3;k++)pixels[i+k]=original[i+k]*needleContrast*(1-glint)+tint[k]*glint;
  }
  g.putImageData(frame,0,0);
  const foliage=canvas.toDataURL('image/webp',.97);
  const atlas=document.createElement('canvas');
  atlas.width=1024;atlas.height=512;
  const brush=atlas.getContext('2d');
  for(let i=0;i<3;i++)brush.drawImage(canvas,4+i*340,4,336,504);
  return {home:foliage,crownTop:foliage,crownMiddle:foliage,crownBottom:foliage,
    crownBranchLeft:foliage,crownBranchTop:foliage,crownBranchRight:foliage,
    viewerBranchLeft:foliage,viewerBranchTop:foliage,viewerBranchRight:foliage,
    atlas:atlas.toDataURL('image/webp',.97)};
}

// Draw the homepage crystals behind the canopy in a single draw call.
function createSkySnow(Geometry,Attribute,Texture,Material,Points){
  const tile=64,atlas=document.createElement('canvas');
  atlas.width=4*tile;atlas.height=tile;
  const g=atlas.getContext('2d');
  g.font='48px '+holidaySnow.font;g.fillStyle='#ebf2fa';g.textAlign='center';g.textBaseline='middle';
  holidaySnow.glyphs.forEach((glyph,i)=>g.fillText(glyph,(i+.5)*tile,tile/2));
  const map=new Texture(atlas);map.needsUpdate=true;
  const geometry=new Geometry();
  const uniforms={glyphs:{value:map},viewport:{value:[1,1]},pixelRatio:{value:1},time:{value:0}};
  const material=new Material({uniforms,transparent:true,depthWrite:false,
    vertexShader:`attribute vec4 motion;
      attribute vec2 crystal;
      uniform vec2 viewport; uniform float time,pixelRatio;
      varying float angle,opacity,tileIndex;
      void main(){
        float phase=fract(time/motion.x+motion.y);
        float drift=phase<.5?mix(0.,motion.z,2.*phase):mix(motion.z,3.,2.*phase-1.);
        vec2 xy=vec2(position.x*viewport.x+drift+position.y*.5,
          -20.+phase*(viewport.y+40.)+position.y*.5);
        gl_Position=vec4(xy/viewport*vec2(2.,-2.)+vec2(-1.,1.),.99999,1.);
        gl_PointSize=position.y*1.6*pixelRatio;
        angle=radians(motion.w+mix(0.,35.,min(1.,phase*2.))+50.*max(0.,phase*2.-1.));
        opacity=crystal.x*smoothstep(0.,1.8,time);tileIndex=crystal.y;
      }`,
    fragmentShader:`uniform sampler2D glyphs;varying float angle,opacity,tileIndex;
      void main(){
        vec2 p=gl_PointCoord-.5;
        vec2 uv=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p+.5;
        if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))discard;
        float coverage=texture2D(glyphs,vec2((tileIndex+uv.x)/4.,1.-uv.y)).a;
        gl_FragColor=vec4(.922,.949,.980,coverage*opacity);
      }`
  });
  const mesh=new Points(geometry,material);mesh.frustumCulled=false;mesh.renderOrder=-1;
  let previousWidth=0;
  return {mesh,update(time){uniforms.time.value=time;mesh.visible=time>0;},resize(width,height,ratio){
    uniforms.viewport.value=[width,height];uniforms.pixelRatio.value=ratio;
    if(width===previousWidth)return;
    previousWidth=width;
    const positions=[],motion=[],crystals=[];
    for(const p of holidaySnow.particles(width)){
      positions.push(p.x,p.size,0);motion.push(p.duration,p.phase,p.drift,p.angle);crystals.push(p.alpha,p.glyph);
    }
    geometry.dispose();
    geometry.setAttribute('position',new Attribute(positions,3));
    geometry.setAttribute('motion',new Attribute(motion,4));
    geometry.setAttribute('crystal',new Attribute(crystals,2));
  }};
}
