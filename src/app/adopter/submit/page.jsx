'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SubmitPetPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    petName: '',
    type: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    location: '',
    adoptionType: 'Permanent',
    description: '',
    vaccinated: 'No',
    spayedNeutered: 'No',
    goodWithKids: 'Unknown',
    goodWithPets: 'Unknown',
    specialNeeds: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    adoptionFee: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      // Minimal client validation
      const required = ['petName', 'type', 'breed', 'age', 'gender', 'location', 'adoptionType', 'description', 'contactName', 'contactEmail', 'contactPhone'];
      for (const key of required) {
        if (!form[key]) throw new Error('Please fill all required fields.');
      }

      // Simulate API call
      await new Promise((r) => setTimeout(r, 800));

      // Store in localStorage for demo purposes
      const existing = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('furlink_listings') || '[]') : [];
      existing.push({ id: Date.now(), ...form });
      localStorage.setItem('furlink_listings', JSON.stringify(existing));

      // Redirect back to adoption listing
      router.push('/adopter');
    } catch (err) {
      setError(err.message || 'Submission failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main style={{ maxWidth: 900, margin: '30px auto', padding: '0 20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>List a Pet for Adoption</h1>
      <p style={{ color: '#555', marginBottom: 20 }}>Provide details about the pet. Fields marked with * are required.</p>

      {error && (
        <div style={{ marginBottom: 16, padding: 12, background: '#fdecea', color: '#b71c1c', borderRadius: 6 }}>{error}</div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Pet Details */}
        <section style={{ background: '#fff', padding: 16, borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 16 }}>
          <h3 style={{ marginBottom: 12, fontSize: '1.1rem', fontWeight: 700 }}>Pet Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label htmlFor="petName" style={{ fontWeight: 600 }}>Pet Name *</label>
              <input id="petName" name="petName" value={form.petName} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
            <div>
              <label htmlFor="type" style={{ fontWeight: 600 }}>Type *</label>
              <select id="type" name="type" value={form.type} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
                <option>Dog</option>
                <option>Cat</option>
                <option>Rabbit</option>
                <option>Bird</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="breed" style={{ fontWeight: 600 }}>Breed *</label>
              <input id="breed" name="breed" value={form.breed} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
            <div>
              <label htmlFor="age" style={{ fontWeight: 600 }}>Age *</label>
              <input id="age" name="age" placeholder="e.g., 2 years" value={form.age} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
            <div>
              <label htmlFor="gender" style={{ fontWeight: 600 }}>Gender *</label>
              <select id="gender" name="gender" value={form.gender} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            <div>
              <label htmlFor="location" style={{ fontWeight: 600 }}>Location *</label>
              <input id="location" name="location" value={form.location} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
            <div>
              <label htmlFor="adoptionType" style={{ fontWeight: 600 }}>Adoption Type *</label>
              <select id="adoptionType" name="adoptionType" value={form.adoptionType} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
                <option>Permanent</option>
                <option>Temporary</option>
              </select>
            </div>
            <div>
              <label htmlFor="adoptionFee" style={{ fontWeight: 600 }}>Adoption Fee (optional)</label>
              <input id="adoptionFee" name="adoptionFee" value={form.adoptionFee} onChange={handleChange} style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="description" style={{ fontWeight: 600 }}>Description *</label>
              <textarea id="description" name="description" rows={4} value={form.description} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
          </div>
        </section>

        {/* Health & Behavior */}
        <section style={{ background: '#fff', padding: 16, borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 16 }}>
          <h3 style={{ marginBottom: 12, fontSize: '1.1rem', fontWeight: 700 }}>Health & Behavior</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label htmlFor="vaccinated" style={{ fontWeight: 600 }}>Vaccinated</label>
              <select id="vaccinated" name="vaccinated" value={form.vaccinated} onChange={handleChange} style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div>
              <label htmlFor="spayedNeutered" style={{ fontWeight: 600 }}>Spayed/Neutered</label>
              <select id="spayedNeutered" name="spayedNeutered" value={form.spayedNeutered} onChange={handleChange} style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
            <div>
              <label htmlFor="goodWithKids" style={{ fontWeight: 600 }}>Good with Kids</label>
              <select id="goodWithKids" name="goodWithKids" value={form.goodWithKids} onChange={handleChange} style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
                <option>Unknown</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div>
              <label htmlFor="goodWithPets" style={{ fontWeight: 600 }}>Good with Pets</label>
              <select id="goodWithPets" name="goodWithPets" value={form.goodWithPets} onChange={handleChange} style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
                <option>Unknown</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="specialNeeds" style={{ fontWeight: 600 }}>Special Needs (optional)</label>
              <input id="specialNeeds" name="specialNeeds" value={form.specialNeeds} onChange={handleChange} style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
          </div>
        </section>

        {/* Contact Details */}
        <section style={{ background: '#fff', padding: 16, borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 16 }}>
          <h3 style={{ marginBottom: 12, fontSize: '1.1rem', fontWeight: 700 }}>Contact Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label htmlFor="contactName" style={{ fontWeight: 600 }}>Your Name *</label>
              <input id="contactName" name="contactName" value={form.contactName} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
            <div>
              <label htmlFor="contactEmail" style={{ fontWeight: 600 }}>Email *</label>
              <input id="contactEmail" name="contactEmail" type="email" value={form.contactEmail} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
            <div>
              <label htmlFor="contactPhone" style={{ fontWeight: 600 }}>Phone *</label>
              <input id="contactPhone" name="contactPhone" value={form.contactPhone} onChange={handleChange} required style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 6 }} />
            </div>
          </div>
        </section>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <button
            type="button"
            onClick={() => router.push('/adopter')}
            style={{ background: '#e5e7eb', color: '#111827', padding: '10px 16px', border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            style={{ background: '#2563eb', color: 'white', padding: '10px 16px', border: 'none', borderRadius: 6, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Listing'}
          </button>
        </div>
      </form>
    </main>
  );
}