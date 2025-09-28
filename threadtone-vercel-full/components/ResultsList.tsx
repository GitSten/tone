export default function ResultsList({ results }:{ results:any[]|null }){
  if(!results) return <p className="text-gray-500">Click on the image to pick a color.</p>;
  if(results.length===0) return <p>No close matches found.</p>;
  return (
    <ul className="space-y-3">
      {results.map((r: any, idx: number)=>(
        <li key={idx} className="p-3 border rounded flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border" style={{ background:r.hex }} />
            <div>
              <div className="font-medium">{r.brand} {r.line ? r.line+' ' : ''}{r.code}</div>
              <div className="text-sm text-gray-600">ΔE {r.deltaE.toFixed(2)} · {r.name || '—'}</div>
            </div>
          </div>
          {r.product_url && (
            <a className="text-blue-600 underline" href={r.product_url} target="_blank">Buy</a>
          )}
        </li>
      ))}
    </ul>
  );
}
