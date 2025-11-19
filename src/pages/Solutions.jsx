import React from "react";

function Solutions() {
  const solutions = [
    {
      title: "Personal Coaching",
      desc: "Tailored 1-on-1 coaching sessions to accelerate professional growth.",
    },
    {
      title: "Team Development",
      desc: "Improve collaboration, communication, and leadership within your team.",
    },
    {
      title: "Data Insights",
      desc: "AI-driven insights to measure progress and outcomes in real-time.",
    },
  ];

  return (
    <section className="bg-blue-50 py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Our <span className="text-blue-600">Solutions</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transform transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Solutions;
