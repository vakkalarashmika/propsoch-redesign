export default function Services() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-semibold mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold mb-3">Property Analysis</h3>
            <p>80+ property metrics analyzed for safe investment.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold mb-3">Legal Assistance</h3>
            <p>Complete documentation and verification support.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold mb-3">Loan Support</h3>
            <p>Expert guidance through home loan process.</p>
          </div>
        </div>
      </div>
    </section>
  );
}