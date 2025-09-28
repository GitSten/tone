export default function Topbar(){
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-6 rounded bg-black" />
          <span className="font-semibold">ThreadTone</span>
        </div>
        <nav className="text-sm text-gray-600 flex items-center gap-4">
          <a href="#" className="hover:text-gray-900">Docs</a>
          <a href="#" className="hover:text-gray-900">Blog</a>
          <a href="#" className="btn">Get Pro</a>
        </nav>
      </div>
    </header>
  );
}
