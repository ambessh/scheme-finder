export const metadata = {
  title: 'About Us | Jan Kalyan Seva',
  description: 'Learn about Jan Kalyan Seva and our mission to simplify government schemes.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 pb-4 border-b border-slate-100">
          About Jan Kalyan Seva
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <p className="font-medium text-slate-800">
            <strong className="text-blue-600">Jan Kalyan Seva</strong> is a dedicated public utility platform designed to simplify Indian central and state government welfare schemes for common citizens, farmers, students, and CSC operators.
          </p>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Our Mission</h2>
            <p className="text-slate-600">
              Government initiatives often remain underutilized due to scattered information, complicated eligibility criteria, and lack of clear documentation guidelines. Our goal is to aggregate these welfare programs into clean, easy-to-read guides with clear eligibility lists and direct application links.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-3">What We Cover</h2>
            <ul className="space-y-2 text-slate-600 list-disc pl-5">
              <li>Agriculture & Farmer Welfare Initiatives (PM Kisan, KCC, Fasal Bima)</li>
              <li>Financial Inclusion & Direct Benefit Transfers (DBT)</li>
              <li>Women & Child Welfare Programs (Ladli Behna, Sukanya Samriddhi)</li>
              <li>Health, Insurance, and Pension Systems (Ayushman Bharat, PMSYM)</li>
              <li>Education, Skill Development & Student Scholarships</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}