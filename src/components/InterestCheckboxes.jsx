// This component isolates the repeatable interest-checkbox UI while its selected state remains owned by the form.
const interests = ['Food & local culture', 'Nature & outdoors', 'History & museums', 'Relaxation', 'Nightlife', 'Adventure'];

function InterestCheckboxes({ selectedInterests, onChange }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-slate-700">Interests</legend>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((interest) => (
          <label key={interest} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-teal-300 hover:bg-teal-50">
            <input
              type="checkbox"
              value={interest}
              checked={selectedInterests.includes(interest)}
              onChange={onChange}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            {interest}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default InterestCheckboxes;
