export default function About() {
  return (
    <section className="flex flex-col md:flex-row-reverse items-center gap-10">
      {/* Text Right */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl font-bold text-blue-600">About AppSphere</h2>
        <p className="text-lg text-gray-700">
          AppSphere is more than a tech company; it’s a vision to empower businesses 
          and individuals with powerful apps. From mobile solutions to enterprise 
          platforms, we are committed to building technology that solves real problems 
          in the digital age.
        </p>
      </div>
      {/* Image Left */}
      <div className="md:w-1/2">
        <img
          src="/about.jpg"
          alt="About AppSphere"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
