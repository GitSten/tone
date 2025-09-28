'use client';
import { useState } from 'react';
import ColorCanvas from '@/components/ColorCanvas';
import ResultsList from '@/components/ResultsList';
import { matchRequest } from '@/lib/api';

export default function Page() {
  const [image, setImage] = useState<string | null>(null);
  const [picked, setPicked] = useState<{ x:number; y:number; hex:string; rgb:[number,number,number] } | null>(null);
  const [results, setResults] = useState<any[] | null>(null);

  const onFile = (f: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      setPicked(null);
      setResults(null);
    };
    reader.readAsDataURL(f);
  };

  const onPick = async (x: number, y: number, hex: string, rgb:[number,number,number]) => {
    setPicked({ x, y, hex, rgb });
    const res = await matchRequest({ rgb });
    setResults(res.results);
  };

  return (
    <main>
      <h1 className="text-3xl font-semibold mb-4">Find matching thread/fabric colors</h1>
      <p className="text-gray-600 mb-6">Upload a photo, click the fabric area, and get closest matches.</p>

      <label className="inline-block rounded border px-4 py-2 cursor-pointer mb-4">
        <input hidden type="file" accept="image/*" onChange={e => e.target.files && onFile(e.target.files[0])}/>
        Upload image
      </label>

      {image && (
        <div className="grid md:grid-cols-2 gap-6">
          <ColorCanvas src={image} onPick={onPick} />
          <div>
            {picked && (
              <div className="mb-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded border" style={{ background: picked.hex }} />
                <div className="text-sm">Picked: <code>{picked.hex}</code></div>
              </div>
            )}
            <ResultsList results={results} />
          </div>
        </div>
      )}
    </main>
  );
}
