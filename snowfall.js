'use strict';
const holidaySnow = {
  glyphs: ['❄', '❅', '❆'],
  font: '"Segoe UI Symbol", sans-serif',
  particles(width) {
    const count=Math.min(48,Math.ceil(width/22));
    return Array.from({length:count},(_,i)=>{
      const depth=Math.random(), duration=17+(1-depth)*13;
      return {glyph:i%3,x:(i+Math.random())/count,size:5+depth*10,alpha:.22+depth*.48,
        duration,phase:Math.random(),drift:Math.random()*52-26,angle:Math.random()*60};
    });
  }
};
