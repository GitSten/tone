'use client';
import { useEffect, useRef, useState } from 'react';

function rgbToHex(r:number,g:number,b:number){
  return '#' + [r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
}

export default function ColorCanvas({ src, onPick }:{ src:string; onPick:(x:number,y:number,hex:string,rgb:[number,number,number])=>void }){
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dims,setDims] = useState<{w:number;h:number}>({w:0,h:0});

  useEffect(()=>{
    const i = new Image();
    i.onload = ()=>{ draw(i); };
    i.src = src;
  },[src]);

  const draw = (i:HTMLImageElement)=>{
    const c = canvasRef.current; if(!c) return;
    const ctx = c.getContext('2d'); if(!ctx) return;
    const maxW = 960, maxH = 600;
    let { width:w, height:h } = i;
    const r = Math.min(maxW/w, maxH/h, 1);
    w = Math.floor(w*r); h = Math.floor(h*r);
    c.width = w; c.height = h;
    setDims({w,h});
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(i, 0, 0, w, h);
  };

  const handleClick = (e: React.MouseEvent)=>{
    const c = canvasRef.current; if(!c) return;
    const rect = c.getBoundingClientRect();
    const x = Math.floor(e.clientX - rect.left);
    const y = Math.floor(e.clientY - rect.top);
    const ctx = c.getContext('2d'); if(!ctx) return;
    const data = ctx.getImageData(Math.max(0,x-1), Math.max(0,y-1), 3, 3).data;
    let r=0,g=0,b=0,count=0;
    for(let i=0;i<data.length;i+=4){ r+=data[i]; g+=data[i+1]; b+=data[i+2]; count++; }
    r=Math.round(r/count); g=Math.round(g/count); b=Math.round(b/count);
    onPick(x, y, rgbToHex(r,g,b), [r,g,b]);
    // marker
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, 2*Math.PI);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  return (
    <div className="card p-0 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <div className="text-sm text-gray-600">Click anywhere on the fabric to pick a color</div>
        <div className="text-xs text-gray-500">Canvas: {dims.w}×{dims.h}px</div>
      </div>
      <div className="p-2">
        <canvas ref={canvasRef} onClick={handleClick} className="rounded-lg cursor-crosshair w-full h-auto" />
      </div>
    </div>
  );
}
