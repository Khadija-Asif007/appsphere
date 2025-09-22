export default function Contact() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-10">
      {/* Text Left */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl font-bold text-blue-600">Get in Touch</h2>
        <p className="text-lg text-gray-700">
          Have an idea or project in mind? Let’s collaborate! Reach out to us for app 
          development, UI/UX design, or digital transformation solutions. Together, 
          we can bring your vision to life.
        </p>
      </div>
      {/* Image Right */}
      <div className="md:w-1/2">
        <img
          src="/contact.jpg"
          alt="Contact AppSphere"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
