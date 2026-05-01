export default function WhyPGTECH() {
  const cards = [
    {
      title: "Support",
      text: "At PGTech, students receive complete academic support including certification, attendance tracking, performance reports, PPT guidance, and project documentation, ensuring a structured and professional learning experience.",
    },
    {
      title: "Training",
      text: "We focus on live project-based training where learners work on real-world tasks, improving practical skills and industry readiness, along with regular doubt sessions for better understanding.",
    },
    {
      title: "Value",
      text: "PGTech also provides free study material, performance tracking, and special group discounts, making quality education affordable while helping students learn effectively and grow together.",
    },
  ];

  return (
    <section style={sectionStyle}>
      <h2 style={headingStyle}>
        Why <span style={gradientText}>PGTECH Solutions</span>
      </h2>

      <div style={rowStyle}>
        {cards.map((card) => (
          <div key={card.title} style={cardStyle} className="pgtech-card">
            <h3 style={cardTitleStyle}>{card.title}</h3>
            <hr style={hrStyle} />
            <p style={cardTextStyle}>{card.text}</p>
          </div>
        ))}
      </div>

      <style>{`
        .pgtech-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .pgtech-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 0 0 1.5px rgba(220,38,38,0.8),
                      0 20px 48px rgba(0,0,0,0.5) !important;
        }
      `}</style>
    </section>
  );
}

const sectionStyle = {
  background:
    "linear-gradient(135deg, rgb(191, 219, 254) 0%, rgb(254, 215, 170) 40%, rgb(221, 214, 254) 70%, rgb(191, 219, 254) 100%)",
  width: "100%",
  padding: "64px 40px 72px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  fontFamily: "'Segoe UI', sans-serif",
  boxSizing: "border-box",
};

const headingStyle = {
  color: "#1f2937",
  fontSize: "clamp(32px, 5.5vw, 56px)",
  fontWeight: "800",
  textAlign: "center",
  margin: "0 0 48px",
  letterSpacing: "-0.5px",
};

const gradientText = {
  background: "linear-gradient(to right, #c0392b, #e74c3c)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const rowStyle = {
  display: "flex",
  gap: "20px",
  width: "100%",
  maxWidth: "1100px",
  alignItems: "stretch",
};

const cardStyle = {
  flex: 1,
  background: "rgba(255,255,255,0.95)",
  borderRadius: "18px",
  border: "1.5px solid rgba(220,38,38,0.3)",
  boxShadow: "0 4px 20px rgba(0,0,0,0.28)",
  padding: "36px 28px 40px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const cardTitleStyle = {
  color: "#1f2937",
  fontSize: "26px",
  fontWeight: "800",
  margin: "0 0 14px",
  textAlign: "center",
  letterSpacing: "0.3px",
};

const hrStyle = {
  width: "70%",
  height: "2px",
  background:
    "linear-gradient(90deg, transparent, rgba(220,38,38,0.5), transparent)",
  border: "none",
  margin: "0 0 28px",
};

const cardTextStyle = {
  color: "rgba(55, 65, 81, 0.85)",
  fontSize: "14.5px",
  lineHeight: "1.85",
  textAlign: "center",
  margin: 0,
};
