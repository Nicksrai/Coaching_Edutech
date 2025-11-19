import React from "react";

const features = [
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

function Features() {
  return (
    <section className="features" id="features">
      <h2>Our Solutions</h2>
      <div className="feature-grid">
        {features.map((f, i) => (
          <div className="feature-card" key={i}>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
