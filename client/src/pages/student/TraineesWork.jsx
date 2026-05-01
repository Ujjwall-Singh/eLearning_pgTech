import image1 from "../../assets/company/image1.jpg";
import image6 from "../../assets/company/image6.jpg";
import imagesPng from "../../assets/company/images.png";
import images2 from "../../assets/company/images2.png";
import images3 from "../../assets/company/images3.png";
import images4 from "../../assets/company/images4.png";
import images5 from "../../assets/company/images5.png";
import logo from "../../assets/company/Logo.png";
import mphasis from "../../assets/company/Mphasis_logo.svg";

const companies = [
  { id: 1, name: "Company 1", logo: image1 },
  { id: 2, name: "Company 2", logo: image6 },
  { id: 3, name: "Company 3", logo: imagesPng },
  { id: 4, name: "Company 4", logo: images2 },
  { id: 5, name: "Company 5", logo: images3 },
  { id: 6, name: "Company 6", logo: images4 },
  { id: 7, name: "Company 7", logo: images5 },
  { id: 8, name: "Company 8", logo: logo },
  { id: 9, name: "Mphasis", logo: mphasis },
  { id: 10, name: "Company 10", logo: image1 },
];

const rows = [
  companies.slice(0, 3),
  companies.slice(3, 7),
  companies.slice(7, 10),
];

export default function TraineesWork() {
  return (
    <section style={sectionStyle}>
      <div style={bgDiamondLeft} />
      <div style={bgDiamondRight} />
      <div style={bgDiamondCenter} />
      <div style={bgDiamondTopRight} />

      <div style={headerWrap}>
        <h2 style={headingStyle}>
          Where Our <span style={gradientText}>Trainees Work</span>
        </h2>
        <p style={subStyle}>
          At PGTECH, every batch tells a success story. With a consistent 100%
          placement record, our trainees secure roles in leading
          organizations - many of them our trusted industry partners. Their
          dedication, skills, and hands-on training turn careers into real-world
          achievements.
        </p>
      </div>

      <div style={gridWrap}>
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} style={rowStyle}>
            {row.map((company, colIdx) => (
              <DiamondCard
                key={company.id}
                company={company}
                delay={rowIdx * 0.12 + colIdx * 0.08}
              />
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: rotate(45deg) translateY(30px); }
          to   { opacity: 1; transform: rotate(45deg) translateY(0);    }
        }
        .diamond-card:hover .diamond-inner {
          background: #ffffff !important;
          box-shadow: 0 20px 60px rgba(0,0,0,0.55) !important;
        }
        .diamond-card:hover {
          transform: rotate(45deg) scale(1.08) !important;
        }
      `}</style>
    </section>
  );
}

function DiamondCard({ company, delay }) {
  return (
    <div
      className="diamond-card"
      style={{
        width: "190px",
        height: "190px",
        transform: "rotate(45deg)",
        flexShrink: 0,
        transition: "transform 0.3s ease",
        animation: `fadeUp 0.6s ease both`,
        animationDelay: `${delay}s`,
        cursor: "default",
      }}
    >
      <div
        className="diamond-inner"
        style={{
          width: "100%",
          height: "100%",
          background: "rgba(255,255,255,0.95)",
          borderRadius: "18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
          transition: "box-shadow 0.3s ease, background 0.3s ease",
          overflow: "hidden",
          padding: "10px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            transform: "rotate(-45deg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "140px",
            gap: "6px",
          }}
        >
          <img
            src={company.logo}
            alt={company.name}
            style={{
              maxWidth: "190px",
              maxHeight: "120px",
              objectFit: "contain",
            }}
          />
        </div>
      </div>
    </div>
  );
}

const sectionStyle = {
  background:
    "linear-gradient(135deg, rgb(191, 219, 254) 0%, rgb(254, 215, 170) 40%, rgb(221, 214, 254) 70%, rgb(191, 219, 254) 100%)",
  width: "100%",
  minHeight: "100vh",
  padding: "72px 40px 80px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  fontFamily: "'Segoe UI', sans-serif",
  boxSizing: "border-box",
  position: "relative",
  overflow: "hidden",
};

const bgDiamondLeft = {
  position: "absolute",
  width: "400px",
  height: "400px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "40px",
  transform: "rotate(45deg)",
  left: "-150px",
  top: "20%",
  pointerEvents: "none",
};

const bgDiamondRight = {
  position: "absolute",
  width: "350px",
  height: "350px",
  background: "rgba(255,255,255,0.12)",
  borderRadius: "35px",
  transform: "rotate(45deg)",
  right: "-120px",
  top: "50%",
  pointerEvents: "none",
};

const bgDiamondCenter = {
  position: "absolute",
  width: "300px",
  height: "300px",
  background: "rgba(255,255,255,0.08)",
  borderRadius: "30px",
  transform: "rotate(45deg)",
  left: "50%",
  top: "10%",
  marginLeft: "-150px",
  pointerEvents: "none",
};

const bgDiamondTopRight = {
  position: "absolute",
  width: "250px",
  height: "250px",
  background: "rgba(255,255,255,0.1)",
  borderRadius: "25px",
  transform: "rotate(45deg)",
  right: "10%",
  bottom: "15%",
  pointerEvents: "none",
};

const headerWrap = {
  maxWidth: "780px",
  textAlign: "center",
  marginBottom: "64px",
  zIndex: 1,
};

const headingStyle = {
  color: "#1f2937",
  fontSize: "clamp(36px, 5.5vw, 60px)",
  fontWeight: "800",
  margin: "0 0 16px",
  letterSpacing: "-0.5px",
  lineHeight: 1.15,
};

const gradientText = {
  background: "linear-gradient(to right, #c0392b, #e74c3c)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const subStyle = {
  color: "rgba(55, 65, 81, 0.85)",
  fontSize: "clamp(15px, 2.5vw, 19px)",
  lineHeight: "1.6",
  margin: 0,
};

const gridWrap = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
  zIndex: 1,
  width: "100%",
};

const rowStyle = {
  display: "flex",
  justifyContent: "center",
  gap: "80px",
  marginBottom: "0px",
};
