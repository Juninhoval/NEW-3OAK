import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { works, materials } from '@/lib/data';
import { Leaf, Ruler, Hammer, ShieldCheck } from 'lucide-react';

export default function Home(){
  return <>
    <Header />
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">Custom Cabinetry</div>
          <h1>CRAFTED<br/>FOR<br/>GENERATIONS</h1>
          <div className="orn"><Image src="/assets/three-oak-symbol.png" alt="ornament" width={34} height={34}/></div>
          <p className="lead">Timeless design. Precision craftsmanship. Exceptional materials. Built to last a lifetime.</p>
          <div style={{marginTop:26}}><a className="btn filled" href="#work">View Our Work →</a></div>
        </div>
      </section>

      <section className="features" id="services">
        <div className="feature"><Leaf/><h3>Quality Materials</h3><p>We source only the finest materials for lasting beauty and performance.</p></div>
        <div className="feature"><Ruler/><h3>Custom Design</h3><p>Every space is unique. Every detail is crafted just for you.</p></div>
        <div className="feature"><Hammer/><h3>Expert Craftsmanship</h3><p>Precision in every cut, finish and installation.</p></div>
        <div className="feature"><ShieldCheck/><h3>Built to Last</h3><p>Cabinetry that stands the test of time for generations to come.</p></div>
      </section>

      <section className="section dark" id="work">
        <div className="container">
          <div className="section-title"><div className="eyebrow">Our Work</div><h2>Spaces That Inspire</h2></div>
          <div className="cards">{works.map((w)=><div className="work-card" key={w.title}><img src={w.img} alt={w.title}/><span>{w.title}</span></div>)}</div>
          <div style={{textAlign:'center',marginTop:34}}><a className="btn" href="/projects">Explore All Projects →</a></div>
        </div>
      </section>

      <section className="section light" id="process">
        <div className="container">
          <div className="section-title"><div className="eyebrow">Our Process</div><h2>From Concept to Completion</h2></div>
          <div className="process">{['Consultation','Design','Planning','Craftsmanship','Installation'].map((s,i)=><div className="step" key={s}><div className="num">{i+1}</div><h3>{s}</h3><p className="muted" style={{color:'#443d36'}}>We guide every detail for a smooth and refined experience.</p></div>)}</div>
        </div>
      </section>

      <section className="section dark" id="materials">
        <div className="container materials">
          <div className="material-intro"><div className="eyebrow">Premium Materials</div><h2>Beauty in Every Detail</h2><p className="muted">We use premium materials and finishes to create cabinetry that is as durable as it is beautiful.</p><a className="btn" href="#contact">View Materials →</a></div>
          {materials.map((m)=><div className="mat" key={m.title}><img src={m.img} alt={m.title}/><span>{m.title}</span></div>)}
        </div>
      </section>

      <section className="quote" id="about">
        <div className="quote-text">“Three Oak Cabinetry exceeded our expectations. The quality, attention to detail and professionalism are unmatched.”<br/><br/><span style={{fontFamily:'Inter,Arial',fontSize:13,fontWeight:800}}>★★★★★ — Jennifer M., Orlando, FL</span></div>
        <img src="https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1300&q=80" alt="bright kitchen"/>
      </section>

      <section className="cta"><div className="container"><h2>Let’s Bring Your Vision to Life</h2><p className="muted">Custom cabinetry. Timeless craftsmanship. Built for generations.</p><a className="btn filled" href="mailto:hello@3oakcabinetry.com">Get Started →</a></div></section>
    </main>
    <Footer />
  </>
}
