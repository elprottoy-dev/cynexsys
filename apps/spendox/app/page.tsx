import Spendox from "./spendox";

export default function Page() {
  return <main className="mx-auto grid w-full max-w-5xl gap-8 px-5 py-12">
    <header>
      <h1 className="text-5xl font-extrabold tracking-tight">Spendo<span className="text-lime-300">X</span></h1>
      <p className="mt-3 text-slate-300">Track expenses in BDT and download spending reports.</p>
    </header>
    <Spendox />
    <footer className="border-t border-slate-700 pt-4 text-sm text-slate-400">Powered by Cynexsys IT</footer>
  </main>;
}
