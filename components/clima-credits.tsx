import Image from "next/image";

export function ClimaCredits() {
  return (
    <section aria-label="CliMa project credits" className="my-5 flex flex-wrap gap-5 rounded-2xl bg-white p-4 text-slate-900">
      <div>
        <p className="mb-2 text-sm font-semibold">A product of</p>
        <div className="flex flex-wrap items-center gap-4">
          <Image src="/partners/cpe.png" alt="Center for People & Environ" width={120} height={48} className="h-12 w-28 object-contain" />
          <div className="flex items-center gap-2">
            <Image src="/logo.jpg" alt="" width={42} height={42} className="rounded-md" />
            <span className="text-sm font-bold">Cynexsys IT</span>
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">Funded by</p>
        <Image src="/partners/cata-earth.png" alt="CATA Earth" width={145} height={41} className="h-12 w-36 rounded-md bg-slate-900 p-2 object-contain" />
      </div>
    </section>
  );
}
