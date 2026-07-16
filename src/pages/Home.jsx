// This page composes the travel planner screen; page files keep full-screen layouts out of App.jsx.
import TravelPlannerForm from '../components/TravelPlannerForm';

function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50">
      <section className="relative isolate bg-slate-950 px-6 pb-24 pt-16 text-white sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_#0f766e_0,_transparent_35%),radial-gradient(circle_at_left,_#2563eb_0,_transparent_30%)] opacity-70" />
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-teal-300">Wanderwise</p>
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Your next great trip starts with a few details.</h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">Tell us what kind of escape you have in mind. We will use these preferences to shape your future itinerary.</p>
          </div>
        </div>
      </section>

      <section className="relative mx-auto -mt-12 max-w-6xl px-6 pb-16 sm:px-10 lg:px-16">
        <TravelPlannerForm />
      </section>
    </main>
  );
}

export default Home;
