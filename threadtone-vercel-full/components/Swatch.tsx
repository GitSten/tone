export default function Swatch({ hex, label }:{ hex:string; label?:string }){
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg border shadow-inner" style={{ background: hex }} />
      <div className="text-sm">
        <div className="font-medium">{hex}</div>
        {label && <div className="text-gray-600">{label}</div>}
      </div>
    </div>
  );
}
