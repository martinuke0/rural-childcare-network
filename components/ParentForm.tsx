'use client';

import { useState } from 'react';

export default function ParentForm() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('Inquiry sent. Local providers will be notified.');
        form.reset();
      } else {
        setStatus('Try again later.');
      }
    } catch {
      setStatus('Connection issue.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Parent Name</label>
        <input name="name" required className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Phone / Email</label>
        <input name="contact" required className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Town / County</label>
        <input name="location" required placeholder="Rural area near you" className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Child ages</label>
        <input name="ages" placeholder="e.g. 2 and 4 years" className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Days / hours needed</label>
        <input name="schedule" placeholder="Mon–Fri, 7am–5pm" className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <button type="submit" disabled={loading} className="bg-amber-600 text-white px-6 py-3 rounded font-medium hover:bg-amber-700">
        {loading ? 'Sending...' : 'Find Providers'}
      </button>
      {status && <p className="text-amber-700 font-medium">{status}</p>}
    </form>
  );
}
