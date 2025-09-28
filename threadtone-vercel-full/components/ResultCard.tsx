export default function ResultCard({ r }:{ r:any }){
  return (
    <div className="card flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded border" style={{ background:r.hex }} />
        <div>
          <div className="font-medium">{r.brand} {r.line ? r.line+' ' : ''}{r.code}</div>
          <div className="text-sm text-gray-600">ΔE {r.deltaE.toFixed(2)} · {r.name || '—'}</div>
        </div>
      </div>
      {r.product_url ? (
        <a className="btn" href={r.product_url} target="_blank">Buy</a>
      ) : (
        <button className="btn opacity-60 cursor-not-allowed" title="Link coming soon">Buy</button>
      )}
    </div>
  );
}
