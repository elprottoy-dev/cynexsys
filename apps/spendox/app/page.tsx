import Install from "./install";
import Spendox from "./spendox";

export default function Page() {
  return <main className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-6 sm:px-8 sm:py-10">
    <header className="flex flex-wrap items-center justify-between gap-5"><div>
      <h1 className="text-5xl font-extrabold tracking-tight">Spendo<span className="text-lime-300">X</span></h1>
      <p className="mt-3 text-slate-300">Track expenses in BDT and download spending reports.</p>
    </div><Install /></header>
    <Spendox />
    <footer className="border-t border-slate-700 pt-4 text-sm text-slate-400">Powered by Cynexsys IT</footer>
  </main>;
}
