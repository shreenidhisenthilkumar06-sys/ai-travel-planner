// This component owns the planner inputs and combines smaller field components into a reusable form.
import { useState } from 'react';
import FormField from './FormField';
import InterestCheckboxes from './InterestCheckboxes';

const inputClass = 'block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100';

function TravelPlannerForm() {
  // Each field uses state so React is always the single source of truth for what the user entered.
  const [destination, setDestination] = useState('');
  const [numberOfDays, setNumberOfDays] = useState('');
  const [budget, setBudget] = useState('');
  const [travelers, setTravelers] = useState('');
  const [travelStyle, setTravelStyle] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([]);

  function handleInterestChange(event) {
    const { value, checked } = event.target;
    setSelectedInterests((currentInterests) => (
      checked
        ? [...currentInterests, value]
        : currentInterests.filter((interest) => interest !== value)
    ));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Frontend-only placeholder: an API request can be added here in a later step.
    console.log({ destination, numberOfDays, budget, travelers, travelStyle, selectedInterests });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-2xl shadow-slate-950/10 sm:p-8 lg:p-10">
      <div className="mb-8 flex flex-col gap-2 border-b border-slate-100 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Plan your escape</h2>
          <p className="mt-1 text-slate-500">Choose the details that matter most to you.</p>
        </div>
        <span className="w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-700">Step 1 of 1</span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Destination" htmlFor="destination" hint="City, country, or a region">
          <input id="destination" type="text" value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="e.g. Kyoto, Japan" className={inputClass} required />
        </FormField>

        <FormField label="Number of days" htmlFor="number-of-days">
          <input id="number-of-days" type="number" min="1" value={numberOfDays} onChange={(event) => setNumberOfDays(event.target.value)} placeholder="e.g. 7" className={inputClass} required />
        </FormField>

        <FormField label="Budget" htmlFor="budget" hint="Your total estimated budget">
          <select id="budget" value={budget} onChange={(event) => setBudget(event.target.value)} className={inputClass} required>
            <option value="">Select a range</option>
            <option value="budget">Budget-friendly</option>
            <option value="moderate">Moderate</option>
            <option value="luxury">Luxury</option>
          </select>
        </FormField>

        <FormField label="Number of travelers" htmlFor="travelers">
          <input id="travelers" type="number" min="1" value={travelers} onChange={(event) => setTravelers(event.target.value)} placeholder="e.g. 2" className={inputClass} required />
        </FormField>

        <div className="md:col-span-2">
          <FormField label="Travel style" htmlFor="travel-style">
            <select id="travel-style" value={travelStyle} onChange={(event) => setTravelStyle(event.target.value)} className={inputClass} required>
              <option value="">Select your pace</option>
              <option value="relaxed">Relaxed and unhurried</option>
              <option value="balanced">Balanced exploration</option>
              <option value="fast-paced">Fast-paced adventure</option>
            </select>
          </FormField>
        </div>

        <div className="md:col-span-2">
          <InterestCheckboxes selectedInterests={selectedInterests} onChange={handleInterestChange} />
        </div>
      </div>

      <button type="submit" className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-teal-600 px-5 py-4 font-bold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-200 sm:w-auto">
        Generate Trip
        <span aria-hidden="true" className="ml-2 text-lg">→</span>
      </button>
    </form>
  );
}

export default TravelPlannerForm;
