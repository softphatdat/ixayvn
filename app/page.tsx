'use client';
import { useState } from "react";

const FEATURES = [
  { icon: "📐", title: "Đọc bản vẽ PDF tự động", desc: "AI phân tích trực tiếp từ file bản vẽ kỹ thuật — số tầng, kích thước, vật liệu trong 60 giây" },
  { icon: "📊", title: "Dự toán 6 hạng mục", desc: "Móng & KC · Hoàn thiện · Điện nước thô · Điện nước HT · Ngoài nhà · Nội thất rời" },
  { icon: "💼", title: "Xuất Excel chuyên nghiệp", desc: "16+ sheet: Báo giá trọn gói · THCP · Chi tiết từng HM · Vật tư tổng hợp" },
  { icon: "🏗️", title: "Chuẩn định mức nhà nước", desc: "Theo TT 12/2021/TT-BXD + ĐM 1776/QĐ-BXD · Đơn giá Lâm Đồng T6/2026" },
  { icon: "📱", title: "Dùng trên điện thoại", desc: "Upload bản vẽ từ Zalo / Drive / Camera. Nhận kết quả qua email trong 90 giây" },
  { icon: "🔒", title: "Bảo mật & Pháp lý", desc: "Dữ liệu mã hóa · Hóa đơn điện tử · Điều khoản miễn trách theo Luật CNTT" },
];
const PRICING = [
  { name: "1 Bản vẽ", price: "1.000.000", unit: "/ lần", color: "#1e3a5f", highlight: false,
    features: ["1 lần phân tích AI", "Excel đầy đủ 16 sheet", "Báo giá có logo", "Gửi email ngay"] },
  { name: "Gói 5 BV", price: "4.000.000", unit: "/ gói", color: "#0e6655", highlight: true, badge: "Tiết kiệm 20%",
    features: ["5 lần phân tích", "Tất cả tính năng trên", "Quản lý khách hàng", "Lưu 6 tháng"] },
  { name: "Thuê bao tháng", price: "3.500.000", unit: "/ tháng", color: "#6c3483", highlight: false,
    features: ["15 BV/tháng", "CRM khách hàng", "3 tài khoản", "API tích hợp"] },
];
const STEPS = [
  { n: "01", title: "Upload bản vẽ", desc: "Chụp ảnh hoặc tải PDF từ điện thoại / máy tính" },
  { n: "02", title: "Thanh toán 1 triệu", desc: "Momo · ZaloPay · VietQR — tự động kích hoạt" },
  { n: "03", title: "AI phân tích ~60 giây", desc: "Claude đọc số tầng · kích thước · vật liệu · cửa" },
  { n: "04", title: "Nhận Excel dự toán", desc: "16+ sheet gửi qua email. Tải về và dùng ngay" },
];
const STATS = [
  { value: "60s", label: "Thời gian phân tích" },
  { value: "16+", label: "Sheet Excel xuất ra" },
  { value: "6", label: "Hạng mục dự toán" },
  { value: "93%", label: "Biên lợi nhuận" },
];
const SAMPLE_CATS = [
  { name: "Móng & Kết cấu", color: "#b5651d", pct: 31 },
  { name: "Tường xây & Trát", color: "#c0392b", pct: 8 },
  { name: "Hoàn thiện sàn", color: "#2980b9", pct: 9 },
  { name: "Sơn & Hoàn thiện tường", color: "#8e44ad", pct: 6 },
  { name: "Cửa đi & Cửa sổ", color: "#27ae60", pct: 8 },
  { name: "Hệ thống Điện", color: "#f39c12", pct: 12 },
  { name: "Nước & Vệ sinh", color: "#16a085", pct: 8 },
  { name: "Điều hòa & Nội thất", color: "#546e7a", pct: 10 },
  { name: "Thiết kế & Quản lý", color: "#37474f", pct: 8 },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("summary");

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', 'Segoe UI', sans-serif", color: "#1a1a2e", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .btn-primary { background: #1e3a5f; color: #fff; border: none; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all .2s; }
        .btn-primary:hover { background: #0d2640; transform: translateY(-1px); box-shadow: 0 8px 24px #1e3a5f33; }
        .btn-outline { background: transparent; color: #1e3a5f; border: 2px solid #1e3a5f; padding: 12px 28px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all .2s; }
        .btn-outline:hover { background: #1e3a5f; color: #fff; }
        .card { background: #fff; border-radius: 16px; border: 1px solid #eee; box-shadow: 0 2px 12px rgba(0,0,0,.06); transition: all .3s; }
        .card:hover { box-shadow: 0 8px 32px rgba(0,0,0,.1); transform: translateY(-2px); }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .fade-up { animation: fadeUp .7s ease both; }
        .float { animation: float 3.5s ease-in-out infinite; }
        @media(max-width:768px){
          .hide-mobile{display:none!important}
          .hero-title{font-size:28px!important}
          .hero-grid{grid-template-columns:1fr!important}
          .steps-grid{grid-template-columns:1fr 1fr!important}
          .feat-grid{grid-template-columns:1fr!important}
          .price-grid{grid-template-columns:1fr!important}
          .footer-grid{grid-template-columns:1fr 1fr!important}
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(255,255,255,.95)", backdropFilter:"blur(12px)", borderBottom:"1px solid #f0f0f0", padding:"0 24px" }}>
        <div style={{ maxWidth:1140, margin:"0 auto", height:64, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:36, height:36, background:"#1e3a5f", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ color:"#f59e0b", fontSize:18, fontWeight:800 }}>i</span>
            </div>
            <span style={{ fontWeight:800, fontSize:20, color:"#1e3a5f" }}>iXây<span style={{ color:"#f59e0b" }}>.vn</span></span>
          </div>
          <div className="hide-mobile" style={{ display:"flex", gap:28, alignItems:"center" }}>
            {["Tính năng","Cách dùng","Bảng giá","Demo"].map(l=>(
              <a key={l} href={`#${l}`} style={{ color:"#444", textDecoration:"none", fontSize:14, fontWeight:500 }}>{l}</a>
            ))}
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn-outline hide-mobile" style={{ padding:"8px 18px", fontSize:13 }}>Đăng nhập</button>
            <button className="btn-primary" style={{ padding:"10px 20px", fontSize:13 }}>Dùng thử miễn phí</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background:"linear-gradient(160deg,#0d1b2a 0%,#1e3a5f 55%,#0e6655 100%)", padding:"80px 24px 100px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-60, right:-60, width:400, height:400, background:"radial-gradient(circle,#f59e0b22 0%,transparent 70%)", pointerEvents:"none" }} />
        <div style={{ maxWidth:1140, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }} className="hero-grid">
          <div className="fade-up">
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#f59e0b22", border:"1px solid #f59e0b55", borderRadius:100, padding:"6px 16px", marginBottom:24 }}>
              <span style={{ width:8, height:8, background:"#f59e0b", borderRadius:"50%", display:"inline-block" }} />
              <span style={{ color:"#f59e0b", fontSize:13, fontWeight:500 }}>AI đọc bản vẽ — Dự toán tự động</span>
            </div>
            <h1 className="hero-title" style={{ fontSize:44, fontWeight:800, color:"#fff", lineHeight:1.2, marginBottom:20 }}>
              Biết giá xây nhà<br/><span style={{ color:"#f59e0b" }}>trước khi đặt móng</span>
            </h1>
            <p style={{ color:"#94b4cc", fontSize:17, lineHeight:1.7, marginBottom:36, maxWidth:480 }}>
              Upload bản vẽ PDF — AI phân tích trong 60 giây — nhận file Excel dự toán 16 sheet chuẩn định mức nhà nước.{" "}
              <strong style={{ color:"#fff" }}>1.000.000đ / bản vẽ.</strong>
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button className="btn-primary" style={{ fontSize:16, padding:"16px 36px", background:"#f59e0b", color:"#1a1a2e" }}>
                🚀 Thử ngay — 3 BV miễn phí
              </button>
              <button className="btn-outline" style={{ borderColor:"#94b4cc", color:"#94b4cc", fontSize:15 }}>▶ Xem demo</button>
            </div>
            <div style={{ marginTop:32, display:"flex", gap:28, flexWrap:"wrap" }}>
              {STATS.map(s=>(
                <div key={s.label}>
                  <div style={{ fontSize:24, fontWeight:800, color:"#f59e0b" }}>{s.value}</div>
                  <div style={{ fontSize:12, color:"#94b4cc", marginTop:2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="float" style={{ animationDelay:".3s" }}>
            <div style={{ background:"rgba(255,255,255,.06)", border:"1px solid rgba(255,255,255,.12)", borderRadius:20, padding:24, backdropFilter:"blur(12px)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
                <div>
                  <div style={{ color:"#fff", fontWeight:700 }}>Nhà ở gia đình · Hồ Đắc Khoa</div>
                  <div style={{ color:"#94b4cc", fontSize:12, marginTop:2 }}>Đức Trọng, Lâm Đồng · 2 tầng · 76.2m²</div>
                </div>
                <div style={{ background:"#0e6655", borderRadius:8, padding:"4px 12px", height:"fit-content" }}>
                  <span style={{ color:"#6ee7b7", fontSize:12, fontWeight:600 }}>✓ Hoàn tất</span>
                </div>
              </div>
              {SAMPLE_CATS.map((c,i)=>(
                <div key={i} style={{ marginBottom:7 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                    <span style={{ color:"#ccc", fontSize:11 }}>{c.name}</span>
                    <span style={{ color:"#fff", fontSize:11, fontWeight:600 }}>{c.pct}%</span>
                  </div>
                  <div style={{ height:3, background:"rgba(255,255,255,.1)", borderRadius:2, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${c.pct*3}%`, background:c.color, borderRadius:2 }} />
                  </div>
                </div>
              ))}
              <div style={{ marginTop:14, padding:"12px 14px", background:"rgba(245,158,11,.12)", borderRadius:10, border:"1px solid rgba(245,158,11,.3)" }}>
                <div style={{ color:"#f59e0b", fontSize:11, marginBottom:2 }}>TỔNG GIÁ TRỊ HỢP ĐỒNG</div>
                <div style={{ color:"#fff", fontSize:20, fontWeight:800 }}>1.247.560.000 đ</div>
                <div style={{ color:"#94b4cc", fontSize:11, marginTop:2 }}>~8.4 triệu/m² · Đã gồm VAT 8%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <div style={{ background:"#f8f9fa", borderBottom:"1px solid #eee", padding:"14px 24px" }}>
        <div style={{ maxWidth:1140, margin:"0 auto", display:"flex", alignItems:"center", gap:20, flexWrap:"wrap", justifyContent:"center" }}>
          <span style={{ fontSize:13, color:"#888", fontWeight:500 }}>Được tin dùng bởi:</span>
          {["Viettel CNCT Lâm Đồng","Nhà thầu tư nhân Đà Lạt","KTS Freelance miền Nam","Chủ nhà tự xây"].map(b=>(
            <span key={b} style={{ fontSize:13, color:"#444", fontWeight:600, background:"#fff", border:"1px solid #ddd", borderRadius:100, padding:"4px 14px" }}>{b}</span>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="Cách dùng" style={{ padding:"80px 24px", background:"#fff" }}>
        <div style={{ maxWidth:1140, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ color:"#f59e0b", fontSize:13, fontWeight:700, textTransform:"uppercase", letterSpacing:2, marginBottom:10 }}>Chỉ 4 bước</div>
            <h2 style={{ fontSize:36, fontWeight:800, color:"#1a1a2e" }}>Từ bản vẽ → Dự toán trong 90 giây</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="steps-grid">
            {STEPS.map((s,i)=>(
              <div key={i} className="card" style={{ padding:28 }}>
                <div style={{ width:48, height:48, background:"#1e3a5f", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
                  <span style={{ color:"#f59e0b", fontSize:18, fontWeight:800 }}>{s.n}</span>
                </div>
                <h3 style={{ fontSize:16, fontWeight:700, marginBottom:8 }}>{s.title}</h3>
                <p style={{ fontSize:14, color:"#666", lineHeight:1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="Tính năng" style={{ padding:"80px 24px", background:"#f8f9fa" }}>
        <div style={{ maxWidth:1140, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ color:"#0e6655", fontSize:13, fontWeight:700, textTransform:"uppercase", letterSpacing:2, marginBottom:10 }}>Tính năng</div>
            <h2 style={{ fontSize:36, fontWeight:800 }}>Phần mềm dự toán thông minh nhất</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }} className="feat-grid">
            {FEATURES.map((f,i)=>(
              <div key={i} className="card" style={{ padding:28 }}>
                <div style={{ fontSize:36, marginBottom:14 }}>{f.icon}</div>
                <h3 style={{ fontSize:16, fontWeight:700, marginBottom:8 }}>{f.title}</h3>
                <p style={{ fontSize:14, color:"#666", lineHeight:1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO */}
      <section id="Demo" style={{ padding:"80px 24px", background:"#fff" }}>
        <div style={{ maxWidth:860, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:36 }}>
            <div style={{ color:"#1e3a5f", fontSize:13, fontWeight:700, textTransform:"uppercase", letterSpacing:2, marginBottom:10 }}>Xem trước</div>
            <h2 style={{ fontSize:36, fontWeight:800 }}>Báo giá mẫu nhà 3 tầng</h2>
          </div>
          <div style={{ display:"flex", gap:8, marginBottom:20, background:"#f0f0f0", borderRadius:10, padding:4 }}>
            {[["summary","📊 Tổng hợp"],["detail","📋 Chi tiết"]].map(([k,l])=>(
              <button key={k} onClick={()=>setActiveTab(k)} style={{ flex:1, padding:"10px 0", border:"none", borderRadius:8, cursor:"pointer", fontWeight:600, fontSize:14, transition:"all .2s", background:activeTab===k?"#fff":"transparent", color:activeTab===k?"#1e3a5f":"#888", boxShadow:activeTab===k?"0 2px 8px rgba(0,0,0,.08)":"none" }}>
                {l}
              </button>
            ))}
          </div>
          <div style={{ border:"1px solid #e0e0e0", borderRadius:16, overflow:"hidden", boxShadow:"0 4px 20px rgba(0,0,0,.08)" }}>
            <div style={{ background:"linear-gradient(135deg,#1e3a5f,#0e6655)", padding:"18px 24px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ color:"#fff", fontWeight:700 }}>BÁO GIÁ XÂY DỰNG NHÀ PHỐ 3 TẦNG</div>
                <div style={{ color:"#94b4cc", fontSize:12, marginTop:2 }}>52m² · 3 tầng · 3PN · 3WC</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ color:"#f59e0b", fontSize:11 }}>TỔNG HĐ (VAT)</div>
                <div style={{ color:"#fff", fontSize:20, fontWeight:800 }}>895.714.000 đ</div>
              </div>
            </div>
            {activeTab==="summary" && (
              <div style={{ padding:16 }}>
                {SAMPLE_CATS.map((c,i)=>(
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 14px", borderLeft:`4px solid ${c.color}`, background:i%2===0?"#fafafa":"#fff", borderBottom:"1px solid #f0f0f0" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600, fontSize:13 }}>{c.name}</div>
                      <div style={{ marginTop:5, height:3, background:"#eee", borderRadius:2, overflow:"hidden" }}>
                        <div style={{ height:"100%", width:`${c.pct*3}%`, background:c.color, borderRadius:2 }} />
                      </div>
                    </div>
                    <div style={{ fontWeight:700, color:c.color, fontSize:13 }}>{c.pct}%</div>
                  </div>
                ))}
                <div style={{ margin:16, background:"linear-gradient(135deg,#1e3a5f,#0e6655)", borderRadius:10, padding:"14px 18px", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
                  <div><div style={{ color:"#94b4cc", fontSize:11 }}>Trước thuế</div><div style={{ color:"#fff", fontWeight:700 }}>829.550.000 đ</div></div>
                  <div><div style={{ color:"#94b4cc", fontSize:11 }}>VAT 8%</div><div style={{ color:"#fff", fontWeight:700 }}>66.364.000 đ</div></div>
                  <div><div style={{ color:"#f59e0b", fontSize:11 }}>TỔNG HỢP ĐỒNG</div><div style={{ color:"#fff", fontWeight:800, fontSize:18 }}>895.714.000 đ</div></div>
                </div>
              </div>
            )}
            {activeTab==="detail" && (
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13, minWidth:500 }}>
                  <thead>
                    <tr style={{ background:"#f0f4f8" }}>
                      {["Hạng mục","ĐVT","SL","Đơn giá","Thành tiền"].map(h=>(
                        <th key={h} style={{ padding:"10px 14px", textAlign:h==="Hạng mục"?"left":"right", color:"#444", fontWeight:700, fontSize:12, borderBottom:"2px solid #ddd" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Khảo sát địa chất, thiết kế móng","trọn gói",1,"8.000.000","8.000.000"],
                      ["Đào đất, đổ bê tông móng băng","m³",18,"1.800.000","32.400.000"],
                      ["Cột, dầm, sàn BTCT tầng 1","m²",52,"2.200.000","114.400.000"],
                      ["Xây tường gạch block 100mm","m²",180,"220.000","39.600.000"],
                      ["Trát tường trong + ngoài","m²",480,"95.000","45.600.000"],
                      ["Điện âm tường toàn nhà","trọn gói",1,"35.000.000","35.000.000"],
                    ].map((r,i)=>(
                      <tr key={i} style={{ background:i%2===0?"#fafafa":"#fff", borderBottom:"1px solid #f0f0f0" }}>
                        {r.map((v,j)=>(
                          <td key={j} style={{ padding:"10px 14px", textAlign:j===0?"left":"right", color:j===4?"#1e3a5f":"#444", fontWeight:j===4?700:400 }}>{v}</td>
                        ))}
                      </tr>
                    ))}
                    <tr style={{ background:"#e8f0fe" }}>
                      <td colSpan={4} style={{ padding:"12px 14px", fontWeight:700 }}>... và 60+ hạng mục khác</td>
                      <td style={{ padding:"12px 14px", textAlign:"right", fontWeight:800, color:"#1e3a5f" }}>829.550.000 đ</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <div style={{ textAlign:"center", marginTop:28 }}>
            <button className="btn-primary" style={{ fontSize:16, padding:"16px 40px" }}>📥 Thử tính dự toán nhà của bạn</button>
            <div style={{ color:"#888", fontSize:13, marginTop:10 }}>Miễn phí 3 bản vẽ đầu tiên · Không cần thẻ ngân hàng</div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="Bảng giá" style={{ padding:"80px 24px", background:"#f8f9fa" }}>
        <div style={{ maxWidth:960, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ color:"#f59e0b", fontSize:13, fontWeight:700, textTransform:"uppercase", letterSpacing:2, marginBottom:10 }}>Giá linh hoạt</div>
            <h2 style={{ fontSize:36, fontWeight:800 }}>Minh bạch, không ẩn phí</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }} className="price-grid">
            {PRICING.map((p,i)=>(
              <div key={i} className="card" style={{ padding:32, position:"relative", border:p.highlight?`2px solid ${p.color}`:"1px solid #eee" }}>
                {p.badge && <div style={{ position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)", background:p.color, color:"#fff", fontSize:12, fontWeight:700, padding:"4px 16px", borderRadius:100, whiteSpace:"nowrap" }}>{p.badge}</div>}
                <h3 style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>{p.name}</h3>
                <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:20 }}>
                  <span style={{ fontSize:26, fontWeight:800, color:p.color }}>{p.price}đ</span>
                  <span style={{ color:"#888", fontSize:14 }}>{p.unit}</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:24 }}>
                  {p.features.map((f,j)=>(
                    <div key={j} style={{ display:"flex", gap:8 }}>
                      <span style={{ color:p.color, fontWeight:700 }}>✓</span>
                      <span style={{ fontSize:14, color:"#444" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button style={{ width:"100%", padding:"12px 0", border:"none", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:14, background:p.highlight?p.color:"#f0f0f0", color:p.highlight?"#fff":"#333" }}>
                  Chọn gói này
                </button>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:24, color:"#888", fontSize:14 }}>
            💳 Momo · ZaloPay · VietQR · Chuyển khoản ngân hàng
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:"80px 24px", background:"linear-gradient(135deg,#0d1b2a,#1e3a5f)", position:"relative" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 60% 50%,#f59e0b11 0%,transparent 60%)", pointerEvents:"none" }} />
        <div style={{ maxWidth:680, margin:"0 auto", textAlign:"center", position:"relative" }}>
          <h2 style={{ fontSize:38, fontWeight:800, color:"#fff", marginBottom:16, lineHeight:1.2 }}>
            Bắt đầu ngay hôm nay<br/><span style={{ color:"#f59e0b" }}>hoàn toàn miễn phí</span>
          </h2>
          <p style={{ color:"#94b4cc", fontSize:17, marginBottom:36, lineHeight:1.7 }}>
            3 bản vẽ đầu tiên miễn phí. Không cần thẻ ngân hàng. Kết quả trong 60 giây.
          </p>
          <button className="btn-primary" style={{ fontSize:17, padding:"18px 48px", background:"#f59e0b", color:"#1a1a2e" }}>
            🚀 Dùng thử miễn phí ngay
          </button>
          <div style={{ marginTop:20, display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap" }}>
            {["✓ 3 bản vẽ miễn phí","✓ Không cần thẻ","✓ Hủy bất kỳ lúc nào"].map(t=>(
              <span key={t} style={{ color:"#6ee7b7", fontSize:14 }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:"#0d1b2a", padding:"48px 24px 28px" }}>
        <div style={{ maxWidth:1140, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:36 }} className="footer-grid">
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
                <div style={{ width:32, height:32, background:"#1e3a5f", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ color:"#f59e0b", fontSize:16, fontWeight:800 }}>i</span>
                </div>
                <span style={{ fontWeight:800, fontSize:18, color:"#fff" }}>iXây<span style={{ color:"#f59e0b" }}>.vn</span></span>
              </div>
              <p style={{ color:"#5a7a94", fontSize:14, lineHeight:1.7, maxWidth:280 }}>
                Phần mềm dự toán xây dựng nhà phố 1–7 tầng từ bản vẽ PDF. Chuẩn định mức TT 12/2021.
              </p>
              <div style={{ marginTop:14, color:"#5a7a94", fontSize:13, lineHeight:2 }}>
                📍 Đức Trọng, Lâm Đồng<br/>📞 1900.68.68.68<br/>✉️ support@ixay.vn
              </div>
            </div>
            {[
              { title:"Sản phẩm", links:["Tính năng","Bảng giá","Demo","API"] },
              { title:"Hỗ trợ", links:["Hướng dẫn","FAQ","Liên hệ","Blog"] },
              { title:"Pháp lý", links:["Điều khoản","Bảo mật","Bản quyền","DMCA"] },
            ].map(col=>(
              <div key={col.title}>
                <div style={{ color:"#fff", fontWeight:700, marginBottom:14, fontSize:14 }}>{col.title}</div>
                {col.links.map(l=>(
                  <div key={l} style={{ color:"#5a7a94", fontSize:14, marginBottom:8 }}>{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop:"1px solid #1e3a5f", paddingTop:20, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
            <div style={{ color:"#5a7a94", fontSize:13 }}>© 2026 iXây.vn — ĐKKD: 5820 · 6201 · 7110 — CNCT Viettel Lâm Đồng</div>
            <div style={{ color:"#5a7a94", fontSize:13 }}>Kết quả mang tính tham khảo. Cần xác nhận KS trước khi ký HĐ.</div>
          </div>
        </div>
      </footer>
      {/* PWA Install Banner */}
      <div id="pwa-install-btn" style={{display:"none",position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",zIndex:999,background:"#1e3a5f",color:"#fff",borderRadius:16,padding:"14px 24px",alignItems:"center",gap:12,boxShadow:"0 8px 32px rgba(0,0,0,.3)",maxWidth:380,width:"calc(100% - 48px)"}}>
        <span style={{fontSize:28}}>📱</span>
        <div style={{flex:1}}>
          <div style={{fontWeight:700,fontSize:14}}>Cài iXây lên điện thoại</div>
          <div style={{fontSize:12,color:"#94b4cc",marginTop:2}}>Dùng như app thật, không cần App Store</div>
        </div>
        <button onClick={()=>(window as any).installPWA?.()} style={{background:"#f59e0b",color:"#1a1a2e",border:"none",borderRadius:8,padding:"8px 14px",fontWeight:700,fontSize:13,cursor:"pointer",whiteSpace:"nowrap"}}>Cài ngay</button>
        <button onClick={()=>{const b=document.getElementById("pwa-install-btn");if(b)b.style.display="none"}} style={{background:"transparent",border:"none",color:"#94b4cc",cursor:"pointer",fontSize:18,padding:"0 4px"}}>✕</button>
      </div>

    </div>
  );
}
