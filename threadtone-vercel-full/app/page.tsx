'use client';
import { useState } from 'react';
import Dropzone from '@/components/Dropzone';
import ColorCanvas from '@/components/ColorCanvas';
import Swatch from '@/components/Swatch';
import ResultCard from '@/components/ResultCard';
import { matchRequest } from '@/lib/api';

export default function Page(){
  const [image, setImage] = useState<string | null>(null);
  const [picked, setPicked] = useState<{x:number;y:number;hex:string;rgb:[number,number,number]}|null>(null);
  const [results, setResults] = useState<any[]|null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);

  const onFile = (f: File) => {
    const reader = new FileReader();
    reader.onload = () => { setImage(reader.result as string); setPicked(null); setResults(null); setError(null); };
    reader.readAsDataURL(f);
  };

  const onPick = async (x:number,y:number,hex:string,rgb:[number,number,number]) => {
    setPicked({x,y,hex,rgb}); setLoading(true); setError(null);
    try{
      const res = await matchRequest({ rgb });
      setResults(res.results);
    }catch(e:any){
      setError(e?.message || 'Match failed');
      setResults([]);
    }finally{ setLoading(false); }
  };

  return (
    <main className="grid lg:grid-cols-[1fr_380px] gap-6">
      <section className="space-y-4">
        {!image ? (
          <Dropzone onFile={onFile} />
        ) : (
          <ColorCanvas src={image} onPick={onPick} />
        )}
        <div className="card">
          <h2 className="font-semibold mb-2">Tips for accurate matching</h2>
          <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
            <li>Photograph in daylight if possible.</li>
            <li>Avoid hard shadows and glossy highlights.</li>
            <li>Click a flat, uniform area of the fabric.</li>
          </ul>
        </div>
      </section>

      <aside className="space-y-4">
        <div className="card">
          <h2 className="font-semibold mb-3">Your Pick</h2>
          {picked ? <Swatch hex={picked.hex} label="3×3 average" /> : <p className="text-sm text-gray-600">Upload an image and click on it to pick a color.</p>}
        </div>

        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Closest Matches</h2>
            {loading && <span className="text-xs text-gray-500">Computing…</span>}
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {!results && <p className="text-sm text-gray-600">No matches yet.</p>}
          {results && results.length===0 && <p className="text-sm">No close matches found.</p>}
          {results && results.map((r:any, i:number)=>(<ResultCard key={i} r={r} />))}
        </div>

        <div className="text-xs text-gray-500 text-center">
          ΔE2000 distance is used. Lower is closer. Results are estimates; real materials may differ under different lighting.
        </div>
      </aside>
    </main>
  );
}
