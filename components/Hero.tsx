import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-white py-20 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Buy Your Dream Home with Confidence
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Data-driven property insights & expert support.
        </p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
          Get Your Property Report
        </button>
      </div>

      <div className="mt-12 flex justify-center">
        <Image
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
          alt="Modern house"
          width={900}
          height={500}
          priority
          className="rounded-lg"
        />
      </div>
    </section>
  );
}