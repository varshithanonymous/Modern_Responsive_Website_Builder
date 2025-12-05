"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const [form, setForm] = useState({"name": "", "email": "", "message": ""});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      
      const data = await res.json();
      
      if (data.success) {
        setDone(true);
        setForm({"name": "", "email": "", "message": ""});
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <div>
      <nav className="glass" style={{position:"fixed",top:0,width:"100%",padding:"16px 0",zIndex:50,background:"rgba(102,126,234,0.9)",backdropFilter:"blur(12px)"}}>
        <div className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h1 className="gradient-text" style={{fontSize:24,fontWeight:700}}>Modern Responsive Website Builder</h1>
          <div style={{display:"flex",gap:24}}>
            <a href="#features" style={{color:"white",textDecoration:"none"}}>Features</a>
            <a href="#pricing" style={{color:"white",textDecoration:"none"}}>Pricing</a>
            <a href="#testimonials" style={{color:"white",textDecoration:"none"}}>Reviews</a>
            <a href="#faq" style={{color:"white",textDecoration:"none"}}>FAQ</a>
            <a href="#contact" style={{color:"white",textDecoration:"none"}}>Contact</a>
          </div>
        </div>
      </nav>

      <main style={{paddingTop:80}}>
        <section style={{textAlign:"center",padding:"120px 24px",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div className="container">
            <h1 style={{fontSize:64,fontWeight:900,marginBottom:24,lineHeight:1.2}}>Build Modern, Responsive Websites in Minutes</h1>
            <p style={{fontSize:24,opacity:0.9,marginBottom:40,maxWidth:800,margin:"0 auto 40px"}}>Craft stunning, mobile-friendly websites with minimal effort using our cutting-edge builder. Perfect for businesses, creatives, and entrepreneurs.</p>
            <button style={{padding:"16px 48px",fontSize:18,fontWeight:700,background:"rgba(255,255,255,0.3)",border:"none",borderRadius:12,cursor:"pointer",color:"white"}}>Get Started Now</button>
          </div>
        </section>

        <section id="features" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Features</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>⚙️</div><h3 style={{fontSize:20,marginBottom:12}}>Drag-and-Drop Builder</h3><p style={{opacity:0.8}}>Easily create, customize, and manage your website using our intuitive drag-and-drop interface. No co</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>📱</div><h3 style={{fontSize:20,marginBottom:12}}>Mobile-First Design</h3><p style={{opacity:0.8}}>Our builder ensures your website is fully responsive, providing a seamless experience across all dev</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🎨</div><h3 style={{fontSize:20,marginBottom:12}}>Customizable Themes</h3><p style={{opacity:0.8}}>Choose from a wide array of modern, professional themes, all of which are fully customizable to suit</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🚀</div><h3 style={{fontSize:20,marginBottom:12}}>Fast Page Load Speeds</h3><p style={{opacity:0.8}}>We optimize your website for speed, ensuring it loads quickly and performs well under high traffic c</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🔎</div><h3 style={{fontSize:20,marginBottom:12}}>SEO Optimization</h3><p style={{opacity:0.8}}>Built-in tools to optimize your website for search engines, including meta tags, alt text, and perfo</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🔒</div><h3 style={{fontSize:20,marginBottom:12}}>Secure Hosting</h3><p style={{opacity:0.8}}>Benefit from robust and secure hosting with automatic backups, ensuring your website is always onlin</p></div>
          </div>
        </section>

        <section id="pricing" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Pricing</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Basic</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$19<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Responsive design</li><li style={{padding:8}}>✓ Customizable templates</li><li style={{padding:8}}>✓ Secure hosting</li><li style={{padding:8}}>✓ Basic SEO features</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Pro</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$49<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Everything in Basic</li><li style={{padding:8}}>✓ E-commerce tools</li><li style={{padding:8}}>✓ Advanced animations</li><li style={{padding:8}}>✓ Priority support</li><li style={{padding:8}}>✓ SEO optimization tools</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Enterprise</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>Custom Pricing<span style={{fontSize:16,opacity:0.7}}>/</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Everything in Pro</li><li style={{padding:8}}>✓ Custom integrations</li><li style={{padding:8}}>✓ Dedicated account manager</li><li style={{padding:8}}>✓ Scalable hosting solutions</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          </div>
        </section>

        <section id="testimonials" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Testimonials</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>This website builder is a game-changer! It helped us create a beautiful, responsive site for our startup in just a few hours.</p><div><strong>John Doe</strong> - Founder</div></div>
          <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>The smooth animations and modern designs provided by this platform have elevated our online presence. Highly recommended!</p><div><strong>Jane Smith</strong> - Creative Director</div></div>
          </div>
        </section>

        <section id="faq" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>FAQ</h2>
          <div>
            <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>Do I need coding experience to use the builder?</h3><p style={{opacity:0.8}}>No, our platform is designed for users of all skill levels. You can create professional websites without any coding knowledge.</p></div>
          <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>Is hosting included with the website builder?</h3><p style={{opacity:0.8}}>Yes, every plan includes secure and reliable hosting with automatic backups and fast load speeds.</p></div>
          </div>
        </section>

        <section id="contact" className="container" style={{padding:"80px 24px",maxWidth:600}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Contact Us</h2>
          <div className="glass">
            {done ? (
              <div style={{textAlign:"center"}}>
                <h2 style={{fontSize:32,marginBottom:16}}>✓ Thank You!</h2>
                <p style={{marginBottom:24}}>We'll be in touch soon.</p>
                <button onClick={() => setDone(false)}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Name</label><input type="text" name="name" placeholder="" required={true} value={form.name} onChange={handleChange} /></div>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Email</label><input type="email" name="email" placeholder="" required={true} value={form.email} onChange={handleChange} /></div>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Message</label><textarea name="message" placeholder="" required={true} value={form.message} onChange={handleChange} rows="5" /></div>
                
                {error && <div style={{padding:16,background:"#ef4444",borderRadius:8,marginBottom:16,marginTop:16}}>{error}</div>}
                
                <button type="submit" disabled={loading} style={{marginTop:24,opacity:loading?0.5:1}}>
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="glass" style={{padding:"48px 24px",textAlign:"center",marginTop:80}}>
        <p>© 2024 Modern Responsive Website Builder - Built with AI</p>
      </footer>
    </div>
  );
}
