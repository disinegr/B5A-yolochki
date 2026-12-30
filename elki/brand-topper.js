// Contours from images/favicon.svg
const brandContours = ["M8.90913 12.0288C8.70988 11.7703 8.54686 11.481 8.43797 11.1633L5.74142 3.42095L15.9978 0.262963L19.6218 10.6612C19.7072 10.9103 19.9136 11.1027 20.1791 11.1817C20.4457 11.2644 20.7293 11.2223 20.9565 11.0658L26.0925 7.60969L27.5162 9.46573L22.384 12.9207C21.5164 13.5062 20.4387 13.6652 19.4217 13.3556C18.4047 13.046 17.6335 12.3233 17.3029 11.3714L14.4379 3.15008L8.82835 4.87686L10.7698 10.4412C10.9195 10.878 11.4276 11.1186 11.8942 10.9773L12.6404 13.1541C11.2329 13.5803 9.74179 13.0796 8.91822 12.018L8.90913 12.0288Z","M9.64217 20.9718C9.31826 21.0699 8.97441 21.1222 8.61709 21.1228L-0.0824633 21.1117L-0.0445679 11.0031L11.639 11.0151C11.9195 11.0138 12.1758 10.8923 12.3422 10.6825C12.5074 10.4691 12.5567 10.2032 12.4713 9.95409L10.5911 4.30747L12.9225 3.62133L14.8015 9.26434C15.1192 10.2161 14.9431 11.2297 14.3085 12.0355C13.6739 12.8414 12.6963 13.3048 11.6282 13.3055L2.38817 13.2947L2.36801 18.8235L8.6228 18.8299C9.11203 18.8292 9.53536 18.45 9.53959 17.9904L11.9662 18.0166C11.9496 19.3963 10.9713 20.5653 9.64094 20.9682L9.64217 20.9718Z","M19.0007 23.0429C18.9994 23.362 18.9482 23.6843 18.8368 24.005L16.1491 31.7602L5.88832 28.6596L9.49281 18.2399C9.58161 17.9899 9.53355 17.7255 9.3709 17.5118C9.20826 17.2981 8.95358 17.176 8.668 17.1748L2.35333 17.1427L2.37308 14.8535L8.68775 14.8856C9.75324 14.8897 10.7261 15.3561 11.3529 16.1664C11.9797 16.9767 12.1481 17.9896 11.8191 18.942L8.96559 27.1818L14.5777 28.8771L16.5092 23.2993C16.6618 22.8626 16.4049 22.3865 15.9392 22.2447L16.7093 20.0709C18.1039 20.5013 18.9972 21.729 18.9956 23.0404L19.0007 23.0429Z","M24.1329 15.4274C24.4558 15.5249 24.7703 15.6727 25.0587 15.8682L32.0809 20.6589L25.7152 28.8347L16.282 22.3994C16.0546 22.2451 15.7721 22.2032 15.506 22.2837C15.2399 22.3643 15.0328 22.5546 14.944 22.8046L12.9262 28.4164L10.6092 27.6916L12.6231 22.081C12.9623 21.1335 13.7406 20.4117 14.7586 20.1034C15.7766 19.7951 16.8581 19.9576 17.7206 20.5491L25.1811 25.6374L28.6618 21.1644L23.6124 17.7208C23.2173 17.45 22.6541 17.5329 22.3628 17.9L20.3992 16.5422C21.2744 15.4324 22.7982 15.0227 24.1278 15.425L24.1329 15.4274Z","M17.8681 8.64996C18.0684 8.39005 18.312 8.1569 18.6025 7.96134L25.6373 3.15315L31.9839 11.3122L22.537 17.7754C22.3097 17.9319 22.1788 18.1708 22.1794 18.4335C22.1801 18.6963 22.3092 18.9362 22.5366 19.0904L27.6186 22.5919L26.1698 24.4373L21.089 20.9394C20.2316 20.3503 19.7354 19.4367 19.741 18.4349C19.7428 17.4342 20.2417 16.518 21.1042 15.9301L28.5768 10.822L25.1058 6.35838L20.0479 9.81876C19.6515 10.0902 19.5529 10.6222 19.8379 10.9941L17.8599 12.3263C17.0037 11.2069 17.0535 9.72547 17.8757 8.65962L17.8681 8.64996Z","M17.8681 8.64996C18.0684 8.39005 18.312 8.1569 18.6025 7.96134L25.6373 3.15315L31.9839 11.3122L22.537 17.7754C22.3097 17.9319 22.1788 18.1708 22.1794 18.4335C22.1801 18.6963 22.3092 18.9362 22.5366 19.0904L27.6186 22.5919L26.1698 24.4373L21.089 20.9394C20.2316 20.3503 19.7354 19.4367 19.741 18.4349C19.7428 17.4342 20.2417 16.518 21.1042 15.9301L28.5768 10.822L25.1058 6.35838L20.0479 9.81876C19.6515 10.0902 19.5529 10.6222 19.8379 10.9941L17.8599 12.3263C17.0037 11.2069 17.0535 9.72547 17.8757 8.65962L17.8681 8.64996Z","M8.38697 11.0156L5.74239 3.42486L15.9988 0.26687L19.6228 10.6651C19.7082 10.9142 19.9146 11.1067 20.18 11.1857C20.4467 11.2683 20.7302 11.2262 20.9575 11.0697L26.0935 7.6136L27.5171 9.46964L22.385 12.9246C21.5174 13.5101 20.4397 13.6691 19.4227 13.3595C18.4057 13.0499 17.6344 12.3272 17.3039 11.3753L14.4389 3.15399L8.82933 4.88077L10.7708 10.4451C10.9205 10.8819 11.208 10.9383 11.208 10.9383C11.208 10.9383 8.78023 11.0081 8.39468 11.0133L8.38697 11.0156Z"];
window.createBrandTopper = function(group, size, top, {Shape, ExtrudeGeometry, Mesh, ShaderMaterial, Texture}) {
  const outlines = brandContours.slice(0,5).map(contour => {
    const shape = new Shape();
    for (const [,command,coords] of contour.matchAll(/([MLCZ])([^MLCZ]*)/g)) {
      const points = (coords.match(/-?\d*\.?\d+/g) || []).map(Number);
      for (let i=0; i<points.length; i+=2) {
        points[i] = (points[i]-16)/32;
        points[i+1] = (16-points[i+1])/32;
      }
      if (command === 'M') shape.moveTo(...points);
      if (command === 'L') shape.lineTo(...points);
      if (command === 'C') shape.bezierCurveTo(...points);
      if (command === 'Z') shape.closePath();
    }
    return shape;
  });
  const geometry = new ExtrudeGeometry(outlines, {
    depth:.13, bevelEnabled:true, bevelThickness:.019, bevelSize:.01, bevelSegments:5, curveSegments:8
  });
  geometry.translate(0,0,-.065);
  const artwork=new Texture(makeGlassFace());artwork.needsUpdate=true;
  const material=new ShaderMaterial({
    uniforms:{artwork:{value:artwork}},
    vertexShader:`varying vec3 local;varying vec3 surface;
      void main(){local=position;surface=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform sampler2D artwork;varying vec3 local;varying vec3 surface;
      void main(){
        vec2 uv=(local.xy*32.+18.)/36.;
        vec3 face=texture2D(artwork,uv).rgb;
        float z=clamp(.5+local.z/.17,0.,1.);
        vec3 rim=mix(vec3(.82,.51,.36),vec3(.97,.71,.52),smoothstep(0.,1.,z));
        rim+=vec3(.035,.031,.026)*exp(-22.*abs(z-.82));
        gl_FragColor=vec4(mix(rim,face,smoothstep(.15,.92,abs(normalize(surface).z))),1.);
      }`
  });
  const logo = new Mesh(geometry,material);
  logo.position.set(0,top+size*.52+.04,0);
  logo.scale.setScalar(size*.912);
  logo.rotation.y = -.16;
  group.add(logo);
  for(const name of ['topper','topperShine','topperHalo','topperSparks','topperLights','topperBeams']) group.userData[name].visible=false;

  return {anchor:logo,setVisible(visible){logo.visible=visible;},setDisplayScale(){},
    preload(){},flip(){},update(){},
    dispose(){geometry.dispose();material.dispose();artwork.dispose();}
  };
};
// Vary the length and lift around each tier while keeping the boughs attached at the trunk.
function shapeBoughs(positions){
  const shaped=new Float32Array(positions);
  for(let i=0;i<shaped.length;i+=3){
    const x=positions[i],z=positions[i+2];
    const radius=Math.hypot(x,z);
    const azimuth=Math.atan2(z,x);
    const ripple=Math.sin(azimuth*7+.8)*.047+Math.sin(azimuth*11)*.024;
    shaped[i]=x*(1+ripple);
    shaped[i+1]+=radius*(.035+.035*Math.cos(azimuth*7+.8));
    shaped[i+2]=z*(1+ripple);
  }
  return shaped;
}
// Bake raking light and refraction into the artwork, following the outlines of the five arms.
function makeGlassFace(){
  const size=432,c=document.createElement('canvas');
  c.width=c.height=size;
  const g=c.getContext('2d');
  g.save();g.scale(size/36,size/36);g.translate(2,2);
  for(const path of brandContours.slice(0,5))g.fill(new Path2D(path));
  g.restore();
  const face=g.getImageData(0,0,size,size),p=face.data;
  const distances=new Float32Array(size*size);
  for(let i=0;i<distances.length;i++)distances[i]=p[i*4+3]>100?64:0;
  // Two chamfer passes measure thickness from the nearest outer or inner edge.
  for(const step of [1,-1]){
    for(let y=step>0?1:size-2;y>0&&y<size-1;y+=step){
      for(let x=step>0?1:size-2;x>0&&x<size-1;x+=step){
        const i=y*size+x;
        distances[i]=Math.min(distances[i],distances[i-step]+1,distances[i-step*size]+1,
          distances[i-step*(size+1)]+1.414,distances[i-step*(size-1)]+1.414);
      }
    }
  }
  // Soft relief follows the sign itself, including its interior cutouts.
  const honey=[143,64,37],peach=[249,181,132],cream=[255,230,200];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=y*size+x,d=distances[i];
    const nx=((distances[i+1]-distances[i-1])*.5)||0;
    const ny=((distances[i+size]-distances[i-size])*.5)||0;
    const roll=Math.exp(-d/11);
    const slope=(nx*.58+ny*.81)*roll;
    // A broad, soft reflection sits over a darker core, like the hanging glass.
    const u=(x*36/size-2)/32,v=(y*36/size-2)/32;
    const field=u*.62+v*.78+.10*Math.sin(3.2*u);
    const reflection=Math.exp(-((field-.52)**2)/.024);
    const grain=.012*Math.sin(x*27.3+y*59.7)*Math.sin(x*9.1-y*11.4);
    const transmission=.48+.38*reflection+.12*(1-v)+grain;
    // A curved inner wall catches a narrow reflection along each arm.
    const wall=1-Math.exp(-d/7);
    const caustic=.19*Math.exp(-((wall-.69)**2)/.015)*(.55+.45*reflection);
    const highlight=Math.min(.79,Math.max(0,slope)*.78+.12*Math.exp(-((d-3)**2)/3)+caustic);
    for(let k=0;k<3;k++){
      const body=honey[k]+(peach[k]-honey[k])*transmission;
      p[i*4+k]=body*(1-.18*Math.max(0,-slope))*(1-highlight)+cream[k]*highlight;
    }
    p[i*4+3]=255;
  }
  g.putImageData(face,0,0);
  // Fine frosted engraving on the front of the champagne glass.
  g.save();g.scale(size/36,size/36);g.translate(2,2);
  const mark=new Path2D();
  for(const path of brandContours.slice(0,5))mark.addPath(new Path2D(path));
  g.clip(mark);g.lineWidth=.13;g.lineCap='round';g.strokeStyle='rgba(255,244,226,.20)';
  for(const [x,y,radius] of [[10,4,1.9],[20,12,1.4],[5,18,1.7],[15,26,2],[26,22,1.65],[27,10,1.4]]){
    g.save();g.translate(x,y);g.beginPath();
    for(let arm=0;arm<6;arm++){
      g.moveTo(0,0);g.lineTo(0,-radius);
      g.moveTo(-radius*.23,-radius*.82);g.lineTo(0,-radius*.56);g.lineTo(radius*.23,-radius*.82);
      g.rotate(Math.PI/3);
    }
    g.stroke();g.restore();
  }
  g.restore();return c;
}
