export const metadata = {
  title: 'Privacy Policy | Jan Kalyan Seva',
  description: 'Privacy policy and user data safety disclosures for Jan Kalyan Seva.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 pb-4 border-b border-slate-100">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <p className="text-slate-600">
            Jan Kalyan Seva aapki niji jankari (privacy) ka samman karta hai. Yeh policy batati hai ki jab aap hamari website visit karte hain toh kaun si information collect hoti hai.
          </p>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Personal Data Collection</h2>
            <p className="text-slate-600">
              Hum kisi bhi citizen ka Aadhaar number, bank account details ya identity documents store nahi karte. Hamara eligibility checker sirf browser session level par chalta hai.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Cookies & Analytics</h2>
            <p className="text-slate-600">
              Hum website ki speed aur performance improve karne ke liye standard Google Analytics aur third-party cookies use kar sakte hain.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}