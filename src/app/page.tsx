export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-10">
      {/* Text Left */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl font-bold text-blue-600">Welcome to AppSphere</h2>
        <p className="text-lg text-gray-700">
          At AppSphere, we craft modern applications that make life easier, smarter, 
          and more connected. Our focus is on innovation, design, and technology to 
          create digital solutions that truly make an impact.
        </p>
      </div>
      {/* Image Right */}
      <div className="md:w-1/2">
        <img
          src="/home.jpg"
          alt="Modern app development"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
