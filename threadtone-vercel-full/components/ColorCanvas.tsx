'use client';
import { useEffect, useRef } from 'react';

function rgbToHex(r:number,g:number,b:number){
  return '#' + [r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
}

export default function ColorCanvas({ src, onPick }:{ src:string; onPick:(x:number,y:number,hex:string,rgb:[number,number,number])=>void }){
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(()=>{
    const i = new Image();
    i.onload = ()=>{ draw(i); };
    i.src = src;
  },[src]);

  const draw = (i:HTMLImageElement)=>{
    const c = canvasRef.current; if(!c) return;
    const ctx = c.getContext('2d'); if(!ctx) return;
    const maxW = 720, maxH = 540;
    let { width:w, height:h } = i;
    const r = Math.min(maxW/w, maxH/h, 1);
    w = Math.floor(w*r); h = Math.floor(h*r);
    c.width = w; c.height = h;
    ctx.drawImage(i, 0, 0, w, h);
  };

  const handleClick = (e: React.MouseEvent)=>{
    const c = canvasRef.current; if(!c) return;
    const rect = c.getBoundingClientRect();
    const x = Math.floor(e.clientX - rect.left);
    const y = Math.floor(e.clientY - rect.top);
    const ctx = c.getContext('2d'); if(!ctx) return;
    const data = ctx.getImageData(x, y, 3, 3).data;
    let r=0,g=0,b=0,count=0;
    for(let i=0;i<data.length;i+=4){ r+=data[i]; g+=data[i+1]; b+=data[i+2]; count++; }
    r=Math.round(r/count); g=Math.round(g/count); b=Math.round(b/count);
    onPick(x, y, rgbToHex(r,g,b), [r,g,b]);
  };

  return (
    <canvas ref={canvasRef} onClick={handleClick} className="border rounded shadow-sm cursor-crosshair" />
  );
}
