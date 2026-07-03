import React, { useState, useEffect } from "react";

/*
  FlagBanner – a colourful, animated Indian flag-hoisting header banner.
  Drop this component into any React app.  It uses inline styles + one
  <style> tag for keyframes so it works without CSS-loader / webpack.
*/

const FlagBanner = ({ title = "Proud Nation", subtitle = "Celebrating Unity in Diversity" }) => {
  const [hoisted, setHoisted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHoisted(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={styles.banner}>
      <style>{`
        @keyframes bgPan {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes hoist {
          0%   { transform: translateY(220px); }
          100% { transform: translateY(0); }
        }
        @keyframes wave {
          0%,100% { transform: translateY(0) skewX(0deg) scaleX(1); }
          20%     { transform: translateY(-2px) skewX(2deg) scaleX(1.02); }
          40%     { transform: translateY(0) skewX(-1deg) scaleX(0.99); }
          60%     { transform: translateY(2px) skewX(1deg) scaleX(1.01); }
          80%     { transform: translateY(0) skewX(-2deg) scaleX(0.98); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0%   { opacity: 0.3; transform: translateX(-100%); }
          100% { opacity: 0.6; transform: translateX(100%); }
        }
      `}</style>

      {/* shimmer overlay */}
      <div style={styles.shimmer} />

      {/* text block */}
      <div style={styles.textBlock}>
        <h1 style={styles.heading}>{title}</h1>
        <p style={styles.sub}>{subtitle}</p>
      </div>

      {/* flagpole assembly */}
      <div style={styles.poleAssembly}>
        {/* pole */}
        <div style={styles.pole}>
          {/* finial (Ashoka Chakra on top) */}
          <div style={styles.finial}>
            <svg width="24" height="24" viewBox="0 0 24 24" style={{ animation: "spin 12s linear infinite" }}>
              <circle cx="12" cy="12" r="10" fill="none" stroke="#000080" strokeWidth="1" />
              {Array.from({ length: 24 }).map((_, i) => (
                <line
                  key={i}
                  x1="12"
                  y1="2"
                  x2="12"
                  y2="22"
                  stroke="#000080"
                  strokeWidth="0.8"
                  transform={`rotate(${i * 15} 12 12)`}
                />
              ))}
              <circle cx="12" cy="12" r="2" fill="#000080" />
            </svg>
          </div>

          {/* flag */}
          <div
            style={{
              ...styles.flagWrap,
              animation: hoisted ? "hoist 2.5s ease-out forwards, wave 2s ease-in-out infinite 2.5s" : undefined,
              transform: hoisted ? undefined : "translateY(220px)",
            }}
          >
            {/* saffron */}
            <div style={{ ...styles.stripe, background: "#FF9932" }} />
            {/* white + chakra */}
            <div style={{ ...styles.stripe, background: "#FFFFFF", position: "relative" }}>
              <div style={styles.chakraBox}>
                <svg width="44" height="44" viewBox="0 0 44 44" style={{ animation: "spin 8s linear infinite" }}>
                  <circle cx="22" cy="22" r="20" fill="none" stroke="#000080" strokeWidth="1.2" />
                  {Array.from({ length: 24 }).map((_, i) => (
                    <line
                      key={i}
                      x1="22"
                      y1="2"
                      x2="22"
                      y2="42"
                      stroke="#000080"
                      strokeWidth="1"
                      transform={`rotate(${i * 15} 22 22)`}
                    />
                  ))}
                  <circle cx="22" cy="22" r="2.5" fill="#000080" />
                </svg>
              </div>
            </div>
            {/* green */}
            <div style={{ ...styles.stripe, background: "#138808" }} />
          </div>
        </div>

        {/* base / stand */}
        <div style={styles.base} />
      </div>
    </div>
  );
};

const styles = {
  banner: {
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    minHeight: "200px",
    padding: "0 40px",
    boxSizing: "border-box",
    background: "linear-gradient(270deg, #FF9932, #FFFFFF, #138808, #FF9932)",
    backgroundSize: "400% 400%",
    animation: "bgPan 8s ease infinite",
    borderBottom: "4px solid #000080",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  shimmer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(120deg, transparent, rgba(255,255,255,0.4), transparent)",
    animation: "shimmer 3s infinite",
    pointerEvents: "none",
  },
  textBlock: {
    zIndex: 2,
    color: "#1a1a1a",
    textShadow: "0 1px 2px rgba(255,255,255,0.8)",
  },
  heading: {
    margin: 0,
    fontSize: "clamp(1.8rem, 4vw, 3rem)",
    fontWeight: 800,
    letterSpacing: "1px",
    color: "#000080",
  },
  sub: {
    margin: "8px 0 0",
    fontSize: "clamp(1rem, 2vw, 1.3rem)",
    fontWeight: 600,
    opacity: 0.9,
  },
  poleAssembly: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginRight: "5vw",
  },
  pole: {
    position: "relative",
    width: "6px",
    height: "240px",
    background: "linear-gradient(to right, #8B4513, #A0522D, #8B4513)",
    borderRadius: "3px",
    boxShadow: "inset -1px 0 2px rgba(0,0,0,0.3), 2px 2px 6px rgba(0,0,0,0.2)",
    overflow: "hidden",
  },
  finial: {
    position: "absolute",
    top: "-12px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "24px",
    height: "24px",
    zIndex: 3,
  },
  flagWrap: {
    position: "absolute",
    top: "10px",
    left: "8px",
    width: "120px",
    height: "80px",
    display: "flex",
    flexDirection: "column",
    borderRadius: "2px",
    boxShadow: "2px 2px 8px rgba(0,0,0,0.25)",
    transformOrigin: "left center",
    zIndex: 2,
  },
  stripe: {
    flex: 1,
    width: "100%",
  },
  chakraBox: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  base: {
    width: "40px",
    height: "12px",
    background: "#5c4033",
    borderRadius: "2px",
    marginTop: "4px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
  },
};

export default FlagBanner;
