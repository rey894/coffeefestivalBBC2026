import { useState, FormEvent } from 'react';

const FORM_URL = 'https://readdy.ai/api/form/d7bt37gr4h7u93gnpu6g';

export default function CommunityForm() {
  const [products, setProducts] = useState<string[]>([]);
  const [productInput, setProductInput] = useState('');
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [specialtyInput, setSpecialtyInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const addProduct = () => {
    if (productInput.trim()) { setProducts([...products, productInput.trim()]); setProductInput(''); }
  };
  const addSpecialty = () => {
    if (specialtyInput.trim()) { setSpecialties([...specialties, specialtyInput.trim()]); setSpecialtyInput(''); }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const form = e.currentTarget;
    const data = new URLSearchParams();
    Array.from(form.elements).forEach((el) => {
      const input = el as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (input.name && input.value) data.append(input.name, input.value);
    });
    if (products.length) data.append('products', products.join(', '));
    if (specialties.length) data.append('specialties', specialties.join(', '));
    try {
      await fetch(FORM_URL, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() });
      setSubmitted(true);
    } catch {
      setError('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="apply" className="py-20 bg-gradient-to-b from-primary-50 to-primary-100">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 text-center">
          <div className="max-w-lg mx-auto bg-white rounded-3xl p-12 border border-primary-200">
            <div className="w-20 h-20 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-6">
              <i className="ri-check-line text-4xl text-green-600"></i>
            </div>
            <h3 className="text-3xl font-bold text-primary-900 mb-4">Application Submitted!</h3>
            <p className="text-primary-700">We'll review your application within 3-5 business days and get back to you.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="py-20 bg-gradient-to-b from-primary-50 to-primary-100">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold text-primary-900 mb-6">
            JOIN OUR<span className="block text-primary-700">COFFEE COMMUNITY</span>
          </h2>
          <div className="flex items-center justify-center mb-8">
            <div className="w-20 h-px bg-primary-600"></div>
            <div className="w-3 h-3 bg-primary-600 rounded-full mx-3"></div>
            <div className="w-20 h-px bg-primary-600"></div>
          </div>
          <p className="text-xl text-primary-800 max-w-3xl mx-auto leading-relaxed">
            Are you a coffee farm, roastery, café, or retailer in Bukidnon? Join our directory and connect with coffee enthusiasts, tourists, and fellow entrepreneurs.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <form data-readdy-form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-md rounded-3xl p-4 sm:p-8 md:p-12 border border-primary-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="lg:col-span-2"><h3 className="text-2xl font-bold text-primary-900 mb-6">Basic Information</h3></div>

              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Business Name <span className="text-red-500">*</span></label>
                <input name="business_name" required placeholder="e.g., Lantapan Organic Coffee Collective" className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Business Type <span className="text-red-500">*</span></label>
                <select name="business_type" required className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm">
                  <option value="">Select Business Type</option>
                  <option value="farm">Coffee Farm</option>
                  <option value="roastery">Coffee Roastery</option>
                  <option value="café">Café/Coffee Shop</option>
                  <option value="retailer">Coffee Retailer</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className="block text-lg font-semibold text-primary-900 mb-3">Business Description <span className="text-red-500">*</span></label>
                <textarea name="description" required rows={4} maxLength={500} placeholder="Describe your business..." className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>

              <div className="lg:col-span-2"><h3 className="text-2xl font-bold text-primary-900 mb-6 mt-4">Location Details</h3></div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Municipality <span className="text-red-500">*</span></label>
                <select name="municipality" required className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm">
                  <option value="">Select Municipality</option>
                  {['Valencia','Malaybalay','Manolo Fortich','Lantapan','Quezon','Don Carlos','Kitaotao','Dangcagan','Kibawe','Damulog'].map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Complete Address <span className="text-red-500">*</span></label>
                <input name="address" required placeholder="e.g., Barangay Songco, Lantapan" className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>

              <div className="lg:col-span-2"><h3 className="text-2xl font-bold text-primary-900 mb-6 mt-4">Contact Information</h3></div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Phone Number <span className="text-red-500">*</span></label>
                <input name="phone" required placeholder="+63 917 888 9999" className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Email Address <span className="text-red-500">*</span></label>
                <input name="email" type="email" required placeholder="collective@lantapanorganic.ph" className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Website (Optional)</label>
                <input name="website" placeholder="www.yourbusiness.ph" className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Facebook Page (Optional)</label>
                <input name="facebook" placeholder="YourBusinessPage" className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>

              <div className="lg:col-span-2"><h3 className="text-2xl font-bold text-primary-900 mb-6 mt-4">Business Details</h3></div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Business Size <span className="text-red-500">*</span></label>
                <select name="business_size" required className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm">
                  <option value="">Select Business Size</option>
                  <option value="micro">Micro Enterprise (1-9 employees)</option>
                  <option value="small">Small Enterprise (10-99 employees)</option>
                  <option value="medium">Medium Enterprise (100-199 employees)</option>
                </select>
              </div>
              <div>
                <label className="block text-lg font-semibold text-primary-900 mb-3">Year Established <span className="text-red-500">*</span></label>
                <input name="year_established" type="number" required placeholder="e.g., 2012" className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
              </div>

              <div className="lg:col-span-2"><h3 className="text-2xl font-bold text-primary-900 mb-6 mt-4">Business Hours</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {[['hours_weekday','Monday-Friday','8:00 AM - 4:00 PM'],['hours_saturday','Saturday','9:00 AM - 3:00 PM'],['hours_sunday','Sunday','Closed or By appointment']].map(([n,l,p]) => (
                    <div key={n}>
                      <label className="block text-base font-semibold text-primary-900 mb-3">{l}</label>
                      <input name={n} placeholder={p} className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 bg-white text-primary-900 text-sm" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold text-primary-900 mb-6 mt-4">Products &amp; Services</h3>
                <div className="flex gap-2 mb-3">
                  <input value={productInput} onChange={(e) => setProductInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addProduct())} placeholder="e.g., Organic Coffee Beans" className="flex-1 px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 text-sm" />
                  <button type="button" onClick={addProduct} className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {products.map((p, i) => (
                    <span key={i} className="flex items-center gap-1 px-3 py-1 bg-accent-100 text-primary-800 rounded-full text-sm">
                      {p}
                      <button type="button" onClick={() => setProducts(products.filter((_, j) => j !== i))} className="ml-1 text-primary-500 hover:text-red-500 cursor-pointer"><i className="ri-close-line"></i></button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold text-primary-900 mb-6 mt-4">Specialties &amp; Unique Features</h3>
                <div className="flex gap-2 mb-3">
                  <input value={specialtyInput} onChange={(e) => setSpecialtyInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialty())} placeholder="e.g., 100% Organic, Fair Trade Certified" className="flex-1 px-4 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 text-sm" />
                  <button type="button" onClick={addSpecialty} className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {specialties.map((s, i) => (
                    <span key={i} className="flex items-center gap-1 px-3 py-1 bg-accent-100 text-primary-800 rounded-full text-sm">
                      {s}
                      <button type="button" onClick={() => setSpecialties(specialties.filter((_, j) => j !== i))} className="ml-1 text-primary-500 hover:text-red-500 cursor-pointer"><i className="ri-close-line"></i></button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}

            <div className="mt-12 text-center">
              <button type="submit" disabled={submitting} className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-12 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:scale-105 flex items-center space-x-3 mx-auto whitespace-nowrap cursor-pointer disabled:opacity-60">
                {submitting ? <><i className="ri-loader-4-line animate-spin"></i><span>SUBMITTING...</span></> : <><i className="ri-send-plane-line"></i><span>SUBMIT APPLICATION</span></>}
              </button>
              <p className="text-sm text-primary-600 mt-4">We'll review your application within 3-5 business days</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
