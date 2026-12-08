export const metadata = {
  title: 'Disclaimer | Jan Kalyan Seva',
  description: 'Government non-affiliation disclaimer and educational disclosure.',
};

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 pb-4 border-b border-slate-100">
          Disclaimer
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900 text-sm font-semibold">
            Jan Kalyan Seva ek niji (private) informational portal hai aur kisi bhi sarkari vibhag ya mantralay se affiliated nahi hai.
          </div>

          <p className="text-slate-600">
            Portal par uplabdh sabhi yojanaon ki jankari, eligibility, aur dastavezon ki suchi public domain mein uplabdh official notifications se li gayi hai. Kisi bhi yojana mein aavedan karne se pehle kripya official sarkari portal par jankari verify karein.
          </p>
        </div>
      </div>
    </main>
  );
}