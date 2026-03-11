import { useState, useEffect } from "react";

const theme = {
  bg: "#0A0E1A",
  surface: "#111827",
  card: "#1A2235",
  cardBorder: "#1E2D45",
  accent: "#00D4FF",
  accentGreen: "#00E5A0",
  accentPurple: "#7C3AED",
  accentOrange: "#FF6B35",
  accentRed: "#FF3B5C",
  text: "#F0F4FF",
  textMuted: "#6B7A99",
  textSub: "#9AA5C0",
};

const screens = ["Home", "Circle", "AI Plan", "Alerts", "Portfolio"];

const stockData = [
  { name: "AAPL", price: 189.30, change: +1.24, shares: 0, color: "#00E5A0" },
  { name: "NVDA", price: 875.40, change: -0.87, shares: 0, color: "#00D4FF" },
  { name: "TSLA", price: 245.10, change: +3.12, shares: 0, color: "#FF6B35" },
  { name: "MSFT", price: 415.80, change: +0.54, shares: 0, color: "#7C3AED" },
];

const circleMembers = [
  { name: "Pakorn", avatar: "🧑‍💼", score: 92, portfolio: "฿85K", style: "Growth" },
  { name: "Minn", avatar: "👩‍💻", score: 88, portfolio: "฿72K", style: "Growth" },
  { name: "Tan", avatar: "🧑‍🎓", score: 85, portfolio: "฿90K", style: "Balanced" },
  { name: "Yuki", avatar: "👩‍🔬", score: 90, portfolio: "฿68K", style: "Growth" },
];

const alerts = [
  { stock: "NVDA", type: "danger", msg: "Strong downtrend signal detected — 3-day momentum bearish", time: "2m ago", action: "Consider selling" },
  { stock: "AAPL", type: "warning", msg: "High volatility window — earnings report in 48h", time: "1h ago", action: "Monitor closely" },
  { stock: "SPY", type: "info", msg: "Market breadth improving — recovery signal forming", time: "3h ago", action: "Potential buy zone" },
];

const miniChart = (color, up = true) => {
  const points = up
    ? "0,40 10,35 20,38 30,28 40,22 50,25 60,18 70,12 80,15 90,8 100,5"
    : "0,5 10,10 20,8 30,18 40,22 50,18 60,28 70,32 80,28 90,38 100,42";
  return (
    <svg width="100" height="48" viewBox="0 0 100 48">
      <defs>
        <linearGradient id={`g${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,48 ${points} 100,48`} fill={`url(#g${color.replace("#","")})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

function HomeScreen({ setScreen }) {
  const [balance] = useState("฿128,450");
  const [pnl] = useState("+฿4,230");

  return (
    <div style={{ padding: "0 0 80px" }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, #0D1B2E 0%, #1A2A4A 100%)`,
        padding: "48px 20px 28px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40,
          width: 160, height: 160, borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accent}22, transparent 70%)`
        }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ color: theme.textMuted, fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>สวัสดี, Pakorn 👋</div>
            <div style={{ color: theme.text, fontSize: 20, fontWeight: 700, marginTop: 4 }}>พอร์ตโฟลิโอ</div>
          </div>
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentPurple})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18
          }}>🧑‍💼</div>
        </div>
        <div style={{ color: theme.text, fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>{balance}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
          <div style={{
            background: "#00E5A022", color: theme.accentGreen,
            padding: "3px 10px", borderRadius: 20, fontSize: 13, fontWeight: 600
          }}>▲ {pnl} (3.4%)</div>
          <span style={{ color: theme.textMuted, fontSize: 12 }}>วันนี้</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { icon: "📈", label: "ซื้อหุ้น", color: theme.accentGreen },
            { icon: "🔵", label: "INVX Circle", color: theme.accent, action: () => setScreen("Circle") },
            { icon: "🤖", label: "AI Plan", color: theme.accentPurple, action: () => setScreen("AI Plan") },
            { icon: "🔔", label: "แจ้งเตือน", color: theme.accentOrange, action: () => setScreen("Alerts") },
          ].map((a, i) => (
            <button key={i} onClick={a.action} style={{
              flex: 1, background: theme.card, border: `1px solid ${theme.cardBorder}`,
              borderRadius: 16, padding: "14px 0", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 6
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: `${a.color}22`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18
              }}>{a.icon}</div>
              <span style={{ color: theme.textSub, fontSize: 10, fontWeight: 600 }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Watchlist */}
      <div style={{ padding: "20px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ color: theme.text, fontWeight: 700, fontSize: 16 }}>Watchlist</span>
          <span style={{ color: theme.accent, fontSize: 12 }}>ดูทั้งหมด →</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {stockData.map((s, i) => (
            <div key={i} style={{
              background: theme.card, border: `1px solid ${theme.cardBorder}`,
              borderRadius: 16, padding: "14px 16px",
              display: "flex", alignItems: "center", justifyContent: "space-between"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: `${s.color}22`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: s.color, fontWeight: 800, fontSize: 13
                }}>{s.name}</div>
                <div>
                  <div style={{ color: theme.text, fontWeight: 700, fontSize: 15 }}>{s.name}</div>
                  <div style={{ color: theme.textMuted, fontSize: 12 }}>NASDAQ</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {miniChart(s.color, s.change > 0)}
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: theme.text, fontWeight: 700, fontSize: 15 }}>${s.price.toFixed(2)}</div>
                  <div style={{ color: s.change > 0 ? theme.accentGreen : theme.accentRed, fontSize: 12, fontWeight: 600 }}>
                    {s.change > 0 ? "▲" : "▼"} {Math.abs(s.change)}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Alert Banner */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{
          background: `linear-gradient(135deg, ${theme.accentRed}22, ${theme.accentOrange}11)`,
          border: `1px solid ${theme.accentRed}44`,
          borderRadius: 16, padding: "14px 16px",
          display: "flex", alignItems: "center", gap: 12
        }} onClick={() => setScreen("Alerts")}>
          <div style={{ fontSize: 24 }}>⚠️</div>
          <div>
            <div style={{ color: theme.accentRed, fontWeight: 700, fontSize: 13 }}>AI Alert — NVDA</div>
            <div style={{ color: theme.textSub, fontSize: 12 }}>ตลาดผันผวนสูง — AI แนะนำให้ตรวจสอบพอร์ต</div>
          </div>
          <div style={{ marginLeft: "auto", color: theme.textMuted, fontSize: 18 }}>›</div>
        </div>
      </div>
    </div>
  );
}

function CircleScreen() {
  const [tab, setTab] = useState("find");
  const [matched, setMatched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleMatch = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setMatched(true); }, 2000);
  };

  return (
    <div style={{ padding: "0 0 80px" }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, #0D1428 0%, #1A1040 100%)`,
        padding: "48px 20px 24px"
      }}>
        <div style={{ color: theme.textMuted, fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>Strategy</div>
        <div style={{ color: theme.text, fontSize: 24, fontWeight: 800, marginTop: 4 }}>INVX Circle 🔵</div>
        <div style={{ color: theme.textSub, fontSize: 13, marginTop: 6 }}>รวมกลุ่มลงทุนหุ้นเป็นทีม หารค่าธรรมเนียม ใช้ AI จับคู่คนที่เหมาะกับคุณ</div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{ display: "flex", background: theme.card, borderRadius: 12, padding: 4, gap: 4 }}>
          {["find", "my"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: "10px 0", borderRadius: 10,
              background: tab === t ? theme.accent : "transparent",
              border: "none", cursor: "pointer",
              color: tab === t ? "#000" : theme.textMuted,
              fontWeight: tab === t ? 700 : 400, fontSize: 13
            }}>{t === "find" ? "🔍 หา Circle" : "👥 Circle ของฉัน"}</button>
          ))}
        </div>
      </div>

      {tab === "find" ? (
        <div style={{ padding: "16px 20px 0" }}>
          {/* How it works */}
          <div style={{
            background: `linear-gradient(135deg, ${theme.accent}11, ${theme.accentPurple}11)`,
            border: `1px solid ${theme.accent}33`,
            borderRadius: 16, padding: 16, marginBottom: 16
          }}>
            <div style={{ color: theme.accent, fontWeight: 700, fontSize: 14, marginBottom: 10 }}>🤖 AI Matching Engine ทำงานอย่างไร?</div>
            {[
              { icon: "📊", text: "วิเคราะห์ขนาดพอร์ตและเป้าหมายการลงทุนของคุณ" },
              { icon: "🎯", text: "จับคู่กับนักลงทุนที่มี risk profile และ style ใกล้เคียงกัน" },
              { icon: "💰", text: "หารค่าธรรมเนียมซื้อขายตามสัดส่วนที่ลงทุน" },
              { icon: "🔒", text: "สูงสุด 5 คน/Circle — AI ดูแล pool ให้อัตโนมัติ" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span style={{ color: theme.textSub, fontSize: 12 }}>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Preference inputs */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ color: theme.text, fontWeight: 600, fontSize: 14, marginBottom: 10 }}>ตั้งค่า Preference ของคุณ</div>
            {[
              { label: "สไตล์การลงทุน", value: "Long-term Growth", icon: "📈" },
              { label: "ระดับความเสี่ยง", value: "Moderate", icon: "⚖️" },
              { label: "ตลาดที่สนใจ", value: "US Tech, Global ETF", icon: "🌍" },
              { label: "งบการลงทุน/เดือน", value: "฿5,000 – ฿15,000", icon: "💵" },
            ].map((item, i) => (
              <div key={i} style={{
                background: theme.card, border: `1px solid ${theme.cardBorder}`,
                borderRadius: 12, padding: "12px 14px", marginBottom: 8,
                display: "flex", alignItems: "center", justifyContent: "space-between"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 16 }}>{item.icon}</span>
                  <span style={{ color: theme.textMuted, fontSize: 12 }}>{item.label}</span>
                </div>
                <span style={{ color: theme.text, fontSize: 13, fontWeight: 600 }}>{item.value}</span>
              </div>
            ))}
          </div>

          {!matched ? (
            <button onClick={handleMatch} style={{
              width: "100%", padding: "16px 0",
              background: loading
                ? theme.card
                : `linear-gradient(135deg, ${theme.accent}, ${theme.accentPurple})`,
              border: "none", borderRadius: 16, cursor: "pointer",
              color: loading ? theme.textMuted : "#000",
              fontWeight: 700, fontSize: 15,
              transition: "all 0.3s"
            }}>
              {loading ? "🤖 AI กำลังจับคู่..." : "✨ ให้ AI หา Circle ให้ฉัน"}
            </button>
          ) : (
            <div>
              <div style={{
                background: `${theme.accentGreen}11`, border: `1px solid ${theme.accentGreen}44`,
                borderRadius: 12, padding: "10px 14px", marginBottom: 14,
                color: theme.accentGreen, fontWeight: 700, fontSize: 13
              }}>✅ AI พบ Circle ที่เหมาะกับคุณ! (Match Score: 91%)</div>
              {circleMembers.map((m, i) => (
                <div key={i} style={{
                  background: theme.card, border: `1px solid ${theme.cardBorder}`,
                  borderRadius: 14, padding: "14px 16px", marginBottom: 10,
                  display: "flex", alignItems: "center", justifyContent: "space-between"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: "50%",
                      background: `${theme.accent}22`,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22
                    }}>{m.avatar}</div>
                    <div>
                      <div style={{ color: theme.text, fontWeight: 700, fontSize: 14 }}>{m.name}</div>
                      <div style={{ color: theme.textMuted, fontSize: 11 }}>{m.style} • พอร์ต {m.portfolio}</div>
                    </div>
                  </div>
                  <div style={{
                    background: `${theme.accentGreen}22`, color: theme.accentGreen,
                    padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700
                  }}>{m.score}% match</div>
                </div>
              ))}
              <button style={{
                width: "100%", padding: "16px 0",
                background: `linear-gradient(135deg, ${theme.accentGreen}, ${theme.accent})`,
                border: "none", borderRadius: 16, cursor: "pointer",
                color: "#000", fontWeight: 700, fontSize: 15
              }}>เข้าร่วม Circle นี้ 🚀</button>
            </div>
          )}
        </div>
      ) : (
        <div style={{ padding: "16px 20px 0" }}>
          <div style={{
            background: `linear-gradient(135deg, ${theme.accent}22, ${theme.accentPurple}11)`,
            border: `1px solid ${theme.accent}44`,
            borderRadius: 18, padding: 18, marginBottom: 16
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div>
                <div style={{ color: theme.text, fontWeight: 800, fontSize: 16 }}>Tech Circle #7</div>
                <div style={{ color: theme.textMuted, fontSize: 12 }}>4/5 สมาชิก</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: theme.accentGreen, fontWeight: 700 }}>+12.4%</div>
                <div style={{ color: theme.textMuted, fontSize: 12 }}>ผลตอบแทนรวม</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: -8 }}>
              {["🧑‍💼","👩‍💻","🧑‍🎓","👩‍🔬"].map((e, i) => (
                <div key={i} style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentPurple})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, marginLeft: i > 0 ? -8 : 0,
                  border: `2px solid ${theme.surface}`
                }}>{e}</div>
              ))}
            </div>
          </div>
          <div style={{ color: theme.text, fontWeight: 600, marginBottom: 10 }}>หุ้นที่ Circle กำลังถือ</div>
          {[
            { name: "NVDA", share: "40%", value: "฿12,400", color: theme.accent },
            { name: "AAPL", share: "35%", value: "฿10,850", color: theme.accentGreen },
            { name: "MSFT", share: "25%", value: "฿7,750", color: theme.accentPurple },
          ].map((s, i) => (
            <div key={i} style={{
              background: theme.card, border: `1px solid ${theme.cardBorder}`,
              borderRadius: 12, padding: "12px 16px", marginBottom: 8,
              display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: `${s.color}22`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: s.color, fontWeight: 800, fontSize: 11
                }}>{s.name}</div>
                <span style={{ color: theme.text, fontWeight: 600 }}>{s.name}</span>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: theme.text, fontWeight: 600 }}>{s.value}</div>
                <div style={{ color: s.color, fontSize: 12 }}>{s.share}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AIPlanScreen() {
  const [stock, setStock] = useState("AAPL");
  const [target, setTarget] = useState("10");
  const [planned, setPlanned] = useState(false);
  const [step, setStep] = useState(0);

  const price = stock === "AAPL" ? 189.30 : stock === "NVDA" ? 875.40 : 245.10;
  const shares = parseInt(target) || 0;
  const total = (price * shares).toFixed(2);

  const handlePlan = () => {
    setStep(0);
    setPlanned(false);
    const interval = setInterval(() => {
      setStep(s => {
        if (s >= 3) { clearInterval(interval); setPlanned(true); return 3; }
        return s + 1;
      });
    }, 600);
  };

  const monthly = ((price * shares) / 12).toFixed(0);

  return (
    <div style={{ padding: "0 0 80px" }}>
      <div style={{
        background: `linear-gradient(135deg, #0D1428 0%, #1E0F40 100%)`,
        padding: "48px 20px 24px"
      }}>
        <div style={{ color: theme.textMuted, fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>AI Feature</div>
        <div style={{ color: theme.text, fontSize: 24, fontWeight: 800, marginTop: 4 }}>AI Investment Plan 🤖</div>
        <div style={{ color: theme.textSub, fontSize: 13, marginTop: 6 }}>บอก AI ว่าอยากได้หุ้นอะไร — AI จะวางแผนให้คุณเลย</div>
      </div>

      <div style={{ padding: "20px 20px 0" }}>
        {/* Stock picker */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ color: theme.textSub, fontSize: 12, marginBottom: 8 }}>เลือกหุ้นที่ต้องการ</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["AAPL", "NVDA", "TSLA"].map(s => (
              <button key={s} onClick={() => setStock(s)} style={{
                flex: 1, padding: "12px 0",
                background: stock === s ? `${theme.accent}22` : theme.card,
                border: `1px solid ${stock === s ? theme.accent : theme.cardBorder}`,
                borderRadius: 12, cursor: "pointer",
                color: stock === s ? theme.accent : theme.textMuted,
                fontWeight: stock === s ? 700 : 400, fontSize: 14
              }}>{s}</button>
            ))}
          </div>
        </div>

        {/* Stock info */}
        <div style={{
          background: theme.card, border: `1px solid ${theme.cardBorder}`,
          borderRadius: 14, padding: "14px 16px", marginBottom: 14
        }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ color: theme.text, fontWeight: 700, fontSize: 18 }}>{stock}</div>
              <div style={{ color: theme.textMuted, fontSize: 12 }}>ราคาปัจจุบัน</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: theme.text, fontWeight: 700, fontSize: 18 }}>${price.toFixed(2)}</div>
              <div style={{ color: theme.accentGreen, fontSize: 12 }}>▲ 1.24%</div>
            </div>
          </div>
        </div>

        {/* Target input */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ color: theme.textSub, fontSize: 12, marginBottom: 8 }}>จำนวนหุ้นที่ต้องการ (หุ้น)</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["5", "10", "20", "50"].map(v => (
              <button key={v} onClick={() => setTarget(v)} style={{
                flex: 1, padding: "12px 0",
                background: target === v ? `${theme.accentPurple}33` : theme.card,
                border: `1px solid ${target === v ? theme.accentPurple : theme.cardBorder}`,
                borderRadius: 12, cursor: "pointer",
                color: target === v ? "#C4B5FD" : theme.textMuted,
                fontWeight: 700, fontSize: 14
              }}>{v}</button>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div style={{
          background: `${theme.accentPurple}11`, border: `1px solid ${theme.accentPurple}33`,
          borderRadius: 14, padding: "14px 16px", marginBottom: 16
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: theme.textMuted, fontSize: 13 }}>มูลค่ารวมที่ต้องการ</span>
            <span style={{ color: theme.text, fontWeight: 700 }}>${total}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: theme.textMuted, fontSize: 13 }}>ต้องซื้อทีเดียว (Whole Shares)</span>
            <span style={{ color: theme.accentOrange, fontWeight: 700 }}>{target} หุ้น</span>
          </div>
        </div>

        <button onClick={handlePlan} style={{
          width: "100%", padding: "16px 0",
          background: `linear-gradient(135deg, ${theme.accentPurple}, ${theme.accent})`,
          border: "none", borderRadius: 16, cursor: "pointer",
          color: "#fff", fontWeight: 700, fontSize: 15, marginBottom: 16
        }}>🤖 ให้ AI วางแผนให้ฉัน</button>

        {/* AI Steps */}
        {step > 0 && (
          <div style={{ marginBottom: 14 }}>
            {[
              { label: "วิเคราะห์ความสามารถในการออมของคุณ...", done: step >= 1 },
              { label: "คำนวณ plan การฝากเงินรายเดือนที่เหมาะสม...", done: step >= 2 },
              { label: "เปรียบเทียบ INVX Circle vs ซื้อเดี่ยว...", done: step >= 3 },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", gap: 10, alignItems: "center", marginBottom: 8
              }}>
                <div style={{
                  width: 20, height: 20, borderRadius: "50%",
                  background: s.done ? theme.accentGreen : theme.card,
                  border: `1px solid ${s.done ? theme.accentGreen : theme.cardBorder}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, color: s.done ? "#000" : theme.textMuted
                }}>{s.done ? "✓" : "○"}</div>
                <span style={{ color: s.done ? theme.textSub : theme.textMuted, fontSize: 12 }}>{s.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* AI Result */}
        {planned && (
          <div>
            <div style={{
              background: `${theme.accentGreen}11`, border: `1px solid ${theme.accentGreen}44`,
              borderRadius: 16, padding: 16, marginBottom: 12
            }}>
              <div style={{ color: theme.accentGreen, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
                ✅ AI แนะนำ Plan สำหรับ {shares} หุ้น {stock}
              </div>
              {[
                {
                  title: "🗓 แผน 12 เดือน (แนะนำ)",
                  desc: `ฝากเดือนละ ฿${parseInt(monthly * 0.35).toLocaleString()} เข้า In-App Wallet`,
                  sub: "AI จะแจ้งเตือนเมื่อถึงเป้าและราคาเหมาะสม",
                  tag: "ดีที่สุด"
                },
                {
                  title: "🔵 เข้า INVX Circle",
                  desc: "หารค่าธรรมเนียมกับ 4 คน ประหยัดได้ ~70%",
                  sub: "AI จับกลุ่มคนที่มีเป้าหมายเดียวกับคุณ",
                  tag: "ประหยัด"
                },
                {
                  title: "⚡ ซื้อทันที",
                  desc: `จ่าย $${total} ทันที ได้หุ้นครบ ${shares} หุ้น`,
                  sub: "เหมาะถ้ามีเงินพร้อมและราคาดี",
                  tag: null
                }
              ].map((p, i) => (
                <div key={i} style={{
                  background: i === 0 ? `${theme.accentGreen}11` : theme.card,
                  border: `1px solid ${i === 0 ? theme.accentGreen + "55" : theme.cardBorder}`,
                  borderRadius: 12, padding: "12px 14px", marginBottom: 8
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ color: theme.text, fontWeight: 700, fontSize: 13 }}>{p.title}</div>
                    {p.tag && (
                      <div style={{
                        background: theme.accentGreen, color: "#000",
                        padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700
                      }}>{p.tag}</div>
                    )}
                  </div>
                  <div style={{ color: theme.textSub, fontSize: 12, marginTop: 4 }}>{p.desc}</div>
                  <div style={{ color: theme.textMuted, fontSize: 11, marginTop: 3 }}>{p.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AlertsScreen() {
  return (
    <div style={{ padding: "0 0 80px" }}>
      <div style={{
        background: `linear-gradient(135deg, #1A0D0D 0%, #2A1010 100%)`,
        padding: "48px 20px 24px"
      }}>
        <div style={{ color: theme.textMuted, fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>AI Monitor</div>
        <div style={{ color: theme.text, fontSize: 24, fontWeight: 800, marginTop: 4 }}>Market Alerts 🔔</div>
        <div style={{ color: theme.textSub, fontSize: 13, marginTop: 6 }}>AI วิเคราะห์ตลาด 24/7 แจ้งเตือนเมื่อมีสัญญาณสำคัญ</div>
      </div>

      <div style={{ padding: "16px 20px 0" }}>
        {/* AI Status */}
        <div style={{
          background: theme.card, border: `1px solid ${theme.cardBorder}`,
          borderRadius: 14, padding: "14px 16px", marginBottom: 16,
          display: "flex", alignItems: "center", gap: 12
        }}>
          <div style={{
            width: 10, height: 10, borderRadius: "50%",
            background: theme.accentGreen,
            boxShadow: `0 0 8px ${theme.accentGreen}`,
            animation: "pulse 2s infinite"
          }} />
          <div>
            <div style={{ color: theme.text, fontWeight: 600, fontSize: 13 }}>AI กำลังตรวจสอบพอร์ตของคุณ</div>
            <div style={{ color: theme.textMuted, fontSize: 11 }}>อัปเดตล่าสุด: 2 นาทีที่แล้ว • ติดตาม 4 หุ้น</div>
          </div>
        </div>

        {/* Alerts */}
        <div style={{ color: theme.text, fontWeight: 700, marginBottom: 12 }}>การแจ้งเตือนล่าสุด</div>
        {alerts.map((a, i) => {
          const colors = {
            danger: { bg: theme.accentRed, border: `${theme.accentRed}44`, icon: "🔴" },
            warning: { bg: theme.accentOrange, border: `${theme.accentOrange}44`, icon: "🟡" },
            info: { bg: theme.accentGreen, border: `${theme.accentGreen}44`, icon: "🟢" },
          };
          const c = colors[a.type];
          return (
            <div key={i} style={{
              background: `${c.bg}11`, border: `1px solid ${c.border}`,
              borderRadius: 16, padding: "16px", marginBottom: 12
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{c.icon}</span>
                  <span style={{ color: theme.text, fontWeight: 700, fontSize: 14 }}>{a.stock}</span>
                </div>
                <span style={{ color: theme.textMuted, fontSize: 11 }}>{a.time}</span>
              </div>
              <div style={{ color: theme.textSub, fontSize: 13, marginBottom: 10 }}>{a.msg}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{
                  background: `${c.bg}22`, color: c.bg,
                  padding: "6px 12px", borderRadius: 20,
                  fontSize: 12, fontWeight: 700
                }}>AI แนะนำ: {a.action}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{
                    background: "transparent", border: `1px solid ${theme.cardBorder}`,
                    borderRadius: 10, padding: "6px 12px", cursor: "pointer",
                    color: theme.textMuted, fontSize: 12
                  }}>ไม่ดำเนินการ</button>
                  {a.type === "danger" && (
                    <button style={{
                      background: theme.accentRed, border: "none",
                      borderRadius: 10, padding: "6px 12px", cursor: "pointer",
                      color: "#fff", fontSize: 12, fontWeight: 700
                    }}>ขายทันที</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Alert Settings */}
        <div style={{ color: theme.text, fontWeight: 700, marginBottom: 12 }}>ตั้งค่าการแจ้งเตือน</div>
        {[
          { label: "แจ้งเมื่อราคาตก > 5%", on: true },
          { label: "แจ้งเมื่อ AI ตรวจพบ downtrend", on: true },
          { label: "แจ้งก่อนประกาศผลประกอบการ", on: false },
          { label: "แจ้งเมื่อถึงราคาเป้าหมาย", on: true },
        ].map((s, i) => (
          <div key={i} style={{
            background: theme.card, border: `1px solid ${theme.cardBorder}`,
            borderRadius: 12, padding: "14px 16px", marginBottom: 8,
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <span style={{ color: theme.textSub, fontSize: 13 }}>{s.label}</span>
            <div style={{
              width: 44, height: 24, borderRadius: 12,
              background: s.on ? theme.accentGreen : theme.cardBorder,
              position: "relative", cursor: "pointer", transition: "background 0.3s"
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: "50%", background: "#fff",
                position: "absolute", top: 3, left: s.on ? 23 : 3,
                transition: "left 0.3s"
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioScreen() {
  const holdings = [
    { name: "AAPL", shares: 5, price: 189.30, cost: 175.20, color: theme.accentGreen },
    { name: "NVDA", shares: 2, price: 875.40, cost: 820.00, color: theme.accent },
    { name: "TSLA", shares: 3, price: 245.10, cost: 265.00, color: theme.accentOrange },
  ];
  const totalValue = holdings.reduce((a, h) => a + h.shares * h.price, 0);
  const totalCost = holdings.reduce((a, h) => a + h.shares * h.cost, 0);
  const totalPnl = totalValue - totalCost;
  const pct = ((totalPnl / totalCost) * 100).toFixed(2);

  return (
    <div style={{ padding: "0 0 80px" }}>
      <div style={{
        background: `linear-gradient(135deg, #0A1428 0%, #152030 100%)`,
        padding: "48px 20px 24px"
      }}>
        <div style={{ color: theme.textMuted, fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>Overview</div>
        <div style={{ color: theme.text, fontSize: 24, fontWeight: 800, marginTop: 4 }}>พอร์ตโฟลิโอ 📊</div>
        <div style={{ marginTop: 16 }}>
          <div style={{ color: theme.textMuted, fontSize: 12 }}>มูลค่ารวม</div>
          <div style={{ color: theme.text, fontSize: 32, fontWeight: 800 }}>฿{totalValue.toLocaleString("en", { maximumFractionDigits: 0 })}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
            <div style={{
              background: totalPnl >= 0 ? `${theme.accentGreen}22` : `${theme.accentRed}22`,
              color: totalPnl >= 0 ? theme.accentGreen : theme.accentRed,
              padding: "3px 10px", borderRadius: 20, fontSize: 13, fontWeight: 600
            }}>{totalPnl >= 0 ? "▲" : "▼"} ฿{Math.abs(totalPnl).toFixed(0)} ({pct}%)</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 20px 0" }}>
        {/* Allocation donut visual */}
        <div style={{
          background: theme.card, border: `1px solid ${theme.cardBorder}`,
          borderRadius: 16, padding: 16, marginBottom: 16
        }}>
          <div style={{ color: theme.text, fontWeight: 700, marginBottom: 12 }}>การกระจายการลงทุน</div>
          <div style={{ display: "flex", gap: 8 }}>
            {holdings.map((h, i) => {
              const pct = ((h.shares * h.price / totalValue) * 100).toFixed(0);
              return (
                <div key={i} style={{ flex: parseInt(pct) }}>
                  <div style={{
                    height: 8, borderRadius: 4,
                    background: h.color
                  }} />
                  <div style={{ color: h.color, fontSize: 11, fontWeight: 700, marginTop: 4 }}>{h.name} {pct}%</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Holdings */}
        <div style={{ color: theme.text, fontWeight: 700, marginBottom: 12 }}>หุ้นที่ถือครอง</div>
        {holdings.map((h, i) => {
          const value = h.shares * h.price;
          const pnl = h.shares * (h.price - h.cost);
          const pnlPct = ((pnl / (h.shares * h.cost)) * 100).toFixed(2);
          return (
            <div key={i} style={{
              background: theme.card, border: `1px solid ${theme.cardBorder}`,
              borderRadius: 16, padding: "16px", marginBottom: 10
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 12,
                    background: `${h.color}22`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: h.color, fontWeight: 800, fontSize: 12
                  }}>{h.name}</div>
                  <div>
                    <div style={{ color: theme.text, fontWeight: 700 }}>{h.name}</div>
                    <div style={{ color: theme.textMuted, fontSize: 12 }}>{h.shares} หุ้น • ${h.price}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: theme.text, fontWeight: 700 }}>฿{value.toLocaleString("en", { maximumFractionDigits: 0 })}</div>
                  <div style={{ color: pnl >= 0 ? theme.accentGreen : theme.accentRed, fontSize: 12, fontWeight: 600 }}>
                    {pnl >= 0 ? "▲" : "▼"} {Math.abs(pnlPct)}%
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{
                  flex: 1, padding: "10px 0",
                  background: `${theme.accentGreen}22`, border: `1px solid ${theme.accentGreen}44`,
                  borderRadius: 10, cursor: "pointer", color: theme.accentGreen,
                  fontWeight: 700, fontSize: 13
                }}>+ ซื้อเพิ่ม</button>
                <button style={{
                  flex: 1, padding: "10px 0",
                  background: `${theme.accentRed}22`, border: `1px solid ${theme.accentRed}44`,
                  borderRadius: 10, cursor: "pointer", color: theme.accentRed,
                  fontWeight: 700, fontSize: 13
                }}>- ขาย</button>
              </div>
            </div>
          );
        })}

        {/* Fee-Back Guarantee Banner */}
        <div style={{
          background: `linear-gradient(135deg, ${theme.accentPurple}22, ${theme.accent}11)`,
          border: `1px solid ${theme.accentPurple}44`,
          borderRadius: 16, padding: 16, marginTop: 4
        }}>
          <div style={{ color: "#C4B5FD", fontWeight: 700, fontSize: 14, marginBottom: 6 }}>🛡 Fee-Back Guarantee</div>
          <div style={{ color: theme.textSub, fontSize: 12 }}>
            หากการลงทุนขาดทุนเพราะ AI Plan ที่แนะนำ เราคืนค่าธรรมเนียม subscription 100%
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState("Home");

  const navItems = [
    { id: "Home", icon: "🏠", label: "หน้าหลัก" },
    { id: "Circle", icon: "🔵", label: "Circle" },
    { id: "AI Plan", icon: "🤖", label: "AI Plan" },
    { id: "Alerts", icon: "🔔", label: "แจ้งเตือน" },
    { id: "Portfolio", icon: "📊", label: "พอร์ต" },
  ];

  return (
    <div style={{
      background: "#000",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'SF Pro Display', -apple-system, sans-serif",
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { display: none; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>

      {/* Phone frame */}
      <div style={{
        width: 390,
        height: 844,
        background: theme.bg,
        borderRadius: 44,
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 40px 120px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.08)",
        border: "8px solid #1A1A2E"
      }}>
        {/* Status bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 44,
          background: "rgba(10,14,26,0.9)", backdropFilter: "blur(10px)",
          zIndex: 100, display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "0 28px 0 20px",
          borderBottom: `1px solid ${theme.cardBorder}`
        }}>
          <div style={{ color: theme.text, fontSize: 13, fontWeight: 600 }}>9:41</div>
          <div style={{
            width: 120, height: 28, background: "#1A1A2E",
            borderRadius: 14, position: "absolute", left: "50%", transform: "translateX(-50%)"
          }} />
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <span style={{ fontSize: 12 }}>●●●</span>
            <span style={{ color: theme.text, fontSize: 12 }}>🔋</span>
          </div>
        </div>

        {/* Screen content */}
        <div style={{
          position: "absolute", top: 44, bottom: 80, left: 0, right: 0,
          overflowY: "auto", overflowX: "hidden"
        }}>
          {activeScreen === "Home" && <HomeScreen setScreen={setActiveScreen} />}
          {activeScreen === "Circle" && <CircleScreen />}
          {activeScreen === "AI Plan" && <AIPlanScreen />}
          {activeScreen === "Alerts" && <AlertsScreen />}
          {activeScreen === "Portfolio" && <PortfolioScreen />}
        </div>

        {/* Bottom Nav */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 80,
          background: "rgba(17,24,39,0.95)", backdropFilter: "blur(20px)",
          borderTop: `1px solid ${theme.cardBorder}`,
          display: "flex", alignItems: "flex-start", paddingTop: 10
        }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveScreen(item.id)} style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
              gap: 4, background: "none", border: "none", cursor: "pointer", padding: "4px 0"
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: activeScreen === item.id ? `${theme.accent}22` : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, transition: "all 0.2s",
                transform: activeScreen === item.id ? "scale(1.1)" : "scale(1)"
              }}>{item.icon}</div>
              <span style={{
                color: activeScreen === item.id ? theme.accent : theme.textMuted,
                fontSize: 10, fontWeight: activeScreen === item.id ? 700 : 400
              }}>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
