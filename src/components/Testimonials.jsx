import React from "react";

function Testimonials() {
  const testimonials = [
    {
      quote:
        "SkillCoach helped me find clarity in my career path. The sessions were transformative.",
      author: "Priya Sharma, Student",
    },
    {
      quote:
        "Our team communication improved drastically after just a few coaching sessions.",
      author: "Arjun Patel, HR Manager",
    },
    {
      quote:
        "The personalized feedback and AI-based tracking system were game-changers for us.",
      author: "Sneha Verma, Project Lead",
    },
  ];

  return (
    <section className="py-16 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          What Our <span className="text-blue-600">Clients Say</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-blue-50 p-8 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <p className="text-gray-700 italic mb-6">“{item.quote}”</p>
              <h4 className="text-blue-700 font-semibold">{item.author}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
