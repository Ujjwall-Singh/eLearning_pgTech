// ─────────────────────────────────────────────
//  CollegePartners.jsx  –  Infinite RTL marquee
// ─────────────────────────────────────────────

import logo1  from "../../assets/colllage/1677950374216.jpg";
import logo2  from "../../assets/colllage/1732602967286.jpg";
import logo3  from "../../assets/colllage/bf45e29e0d3cfd97a2663db7ee73fe2e.jpg";
import logo4  from "../../assets/colllage/guru-nanak-dev-university-logo-2C4DA7BCC1-seeklogo.com.png";
import logo5  from "../../assets/colllage/I._K._Gujral_Punjab_Technical_University_logo.png";
import logo6  from "../../assets/colllage/images.jpg";
import logo7  from "../../assets/colllage/images.png";
import logo8  from "../../assets/colllage/images-(1).jpg";
import logo9  from "../../assets/colllage/images-(2).jpg";
import logo10 from "../../assets/colllage/images-(3).jpg";
import logo11 from "../../assets/colllage/sukhmani-logo.jpg";

const partners = [
  { id: 1,  name: "IKGPTU",                        logo: logo5  },
  { id: 2,  name: "Sviet",               logo: logo2  },
  { id: 3,  name: "Chandigarh University",                        logo: logo3  },
  { id: 4,  name: "SSGI",                           logo: logo11 },
  { id: 5,  name: "Guru Nanak Dev University",      logo: logo4  },
  { id: 6,  name: "LR Group Of Institutes",                logo: logo1  },
  { id: 7,  name: "GZSCCET",                logo: logo6  },
  { id: 8,  name: "BUEST",                logo: logo7  },
  { id: 9,  name: "ABVGIET",                logo: logo8  },
  { id: 10, name: "Indo Global Group Of Colleges",                logo: logo9  },
  { id: 11, name: "Government Polytechnic Bilaspur",                logo: logo10 },
];

// Duplicate so the scroll loops seamlessly
const marqueeItems = [...partners, ...partners];

export default function CollegePartners() {
  return (
    <section style={sectionStyle}>
      {/* Background glow */}
      <div style={glowStyle} />

      {/* Heading */}
      <h2 style={headingStyle}>
        Our Trusted <span style={gradientText}>College Partners</span>
      </h2>
      <p style={subStyle}>
        Connected with top colleges – empowering students with hands‑on
        internships and successful placements
      </p>

      {/* Marquee */}
      <div style={marqueeWrapper}>
        {/* Left fade edge */}
        <div style={{ ...fadeEdge, left: 0, background: "linear-gradient(to right, rgb(191, 219, 254) 0%, transparent 100%)" }} />
        {/* Right fade edge */}
        <div style={{ ...fadeEdge, right: 0, background: "linear-gradient(to left, rgb(191, 219, 254) 0%, transparent 100%)" }} />

        <div style={marqueeTrack}>
          {marqueeItems.map((p, i) => (
            <div key={i} style={cardStyle} className="partner-card">
              <div style={logoWrapStyle}>
                <img src={p.logo} alt={p.name} style={logoImgStyle} />
              </div>
              <span style={cardNameStyle}>{p.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Keyframes + hover */}
      <style>{`
        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .partner-card:hover {
          transform: translateY(-7px) scale(1.05) !important;
          border-color: #c0392b !important;
          box-shadow: 0 14px 36px rgba(0,0,0,0.45) !important;
        }
      `}</style>
    </section>
  );
}

// ─── Styles ───────────────────────────────────

const sectionStyle = {
  background:
    "linear-gradient(135deg, rgb(191, 219, 254) 0%, rgb(254, 215, 170) 40%, rgb(221, 214, 254) 70%, rgb(191, 219, 254) 100%)",
  width: "100%",
  padding: "120px 0 100px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  fontFamily: "'Segoe UI', sans-serif",
  boxSizing: "border-box",
  position: "relative",
  overflow: "hidden",
};

const glowStyle = {
  position: "absolute",
  width: "600px",
  height: "600px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(30,80,200,0.22) 0%, transparent 70%)",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  pointerEvents: "none",
};

const headingStyle = {
  color: "#1f2937",
  fontSize: "clamp(32px, 5.5vw, 56px)",
  fontWeight: "800",
  textAlign: "center",
  margin: "0 0 16px",
  letterSpacing: "-0.5px",
  zIndex: 1,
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
  textAlign: "center",
  maxWidth: "720px",
  lineHeight: "1.6",
  margin: "0 0 52px",
  padding: "0 20px",
  zIndex: 1,
};

const marqueeWrapper = {
  width: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 1,
};

const fadeEdge = {
  position: "absolute",
  top: 0,
  bottom: 0,
  width: "120px",
  zIndex: 2,
  pointerEvents: "none",
};

const marqueeTrack = {
  display: "flex",
  gap: "32px",
  padding: "12px 16px 20px",
  width: "max-content",
  animation: "marqueeScroll 30s linear infinite",
};

const cardStyle = {
  background: "rgba(255,255,255,0.97)",
  borderRadius: "20px",
  padding: "28px 24px 24px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
  width: "220px",
  flexShrink: 0,
  border: "2px solid transparent",
  boxShadow: "0 4px 20px rgba(0,0,0,0.28)",
  transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
  cursor: "default",
};

const logoWrapStyle = {
  width: "100px",
  height: "100px",
  borderRadius: "16px",
  overflow: "hidden",
  background: "#f6f6f6",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1.5px solid #e8e8e8",
};

const logoImgStyle = {
  width: "100%",
  height: "100%",
  objectFit: "contain",
};

const cardNameStyle = {
  color: "#c0392b",
  fontWeight: "700",
  fontSize: "14px",
  textAlign: "center",
  lineHeight: "1.35",
};
