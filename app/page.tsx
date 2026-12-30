import ParentForm from '../components/ParentForm';

const sampleProviders = [
  { name: 'Sarah’s Home Care', area: 'Rural County, KY', ages: 'Infant–5', openings: 2 },
  { name: 'The Miller Family Care', area: 'Appalachian region', ages: 'Toddler–School age', openings: 1 },
];

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Childcare That Actually Exists in Rural Areas</h1>
      <p className="text-lg mb-6 text-slate-700">
        Big centers need 150 kids to stay open. Most rural towns don't have that. Family home providers do.
        We help parents find them and providers get steady families.
      </p>

      <div className="grid gap-4 mb-10">
        {sampleProviders.map((p) => (
          <div key={p.name} className="bg-white p-5 rounded-lg shadow">
            <h2 className="font-semibold">{p.name}</h2>
            <p className="text-sm text-slate-600">{p.area} · Ages: {p.ages} · Openings: {p.openings}</p>
          </div>
        ))}
      </div>

      <section className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Looking for Care?</h2>
        <ParentForm />
      </section>

      <p className="mt-8 text-sm text-slate-500">Providers: list your home program and receive parent leads. Free to start.</p>
    </main>
  );
}
