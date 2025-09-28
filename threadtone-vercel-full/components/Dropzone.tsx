'use client';
import { useCallback, useRef } from 'react';

export default function Dropzone({ onFile }:{ onFile:(f:File)=>void }){
  const inputRef = useRef<HTMLInputElement>(null);
  const onDrop = useCallback((e: React.DragEvent)=>{
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if(f) onFile(f);
  },[onFile]);
  return (
    <div
      onDragOver={(e)=>e.preventDefault()}
      onDrop={onDrop}
      className="card border-dashed"
      role="button"
      tabIndex={0}
      onClick={()=>inputRef.current?.click()}
      onKeyDown={(e)=>{ if(e.key==='Enter' || e.key===' '){ inputRef.current?.click(); }}}
    >
      <input ref={inputRef} hidden type="file" accept="image/*" onChange={e=>e.target.files && onFile(e.target.files[0])} />
      <div className="flex flex-col items-center justify-center h-40 gap-2 text-center">
        <div className="text-5xl">🖼️</div>
        <div className="text-sm text-gray-600">Drag & drop an image here, or click to browse</div>
        <div className="text-xs text-gray-500">PNG • JPG • up to ~8 MB</div>
      </div>
    </div>
  );
}
