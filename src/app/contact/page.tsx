export const metadata = {
  title: 'Contact Us | Jan Kalyan Seva',
  description: 'Get in touch with Jan Kalyan Seva desk for queries and feedback.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 pb-4 border-b border-slate-100">
          Contact Us
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <p className="text-slate-600">
            Agar aapke paas kisi scheme ki jankari, correction, ya portal se juda koi sawal ya sujhav hai, toh aap hume email ke madhyam se contact kar sakte hain.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
            <h2 className="text-base font-bold text-slate-900 mb-1">Email Support</h2>
            <p className="text-blue-600 font-semibold text-sm">support@jankalyanseva.in</p>
            <p className="text-xs text-slate-500 mt-1">Hum 24-48 ghante ke andar reply karne ki koshish karte hain.</p>
          </div>

          <div className="text-xs text-slate-500 border-t border-slate-100 pt-4">
            <strong>Note:</strong> Yeh portal ek swatantra educational/informational guide hai. Hum kisi bhi sarkari application form ko verify ya approve karne wale adhikari nahi hain.
          </div>
        </div>
      </div>
    </main>
  );
}