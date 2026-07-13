export default function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 border-t border-white/5 bg-surface text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-4">
          <span className="font-serif italic text-xl">KR</span>
          <span className="text-[10px] uppercase tracking-widest opacity-40">© 2022 Design Collective — All rights reserved.</span>
        </div>

        <div className="text-[10px] uppercase tracking-widest opacity-40">
          Built with <span className="text-white">Precision</span>
        </div>
      </div>
    </footer>
  );
}
