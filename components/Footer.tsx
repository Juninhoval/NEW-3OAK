import Image from 'next/image';
import { site } from '@/lib/data';

export function Footer(){
  return <footer className="footer" id="contact">
    <div className="container footer-grid">
      <div>
        <div className="brand"><Image src="/assets/three-oak-symbol.png" alt="Three Oak" width={70} height={65}/><div><div className="brand-title">THREE OAK</div><div className="brand-sub">CABINETRY</div></div></div>
        <p className="muted">Custom cabinetry crafted with passion, precision and purpose. Built to last for generations.</p>
      </div>
      <div><h4>Company</h4><p className="muted">About Us<br/>Our Process<br/>Materials<br/>Careers</p></div>
      <div><h4>Services</h4><p className="muted">Kitchens<br/>Closets<br/>Entertainment<br/>Offices<br/>Custom Projects</p></div>
      <div><h4>Contact</h4><p className="muted">{site.phone}<br/>{site.email}<br/>{site.location}</p><a className="btn" href="mailto:hello@3oakcabinetry.com">GET A QUOTE</a></div>
    </div>
    <div className="container muted" style={{fontSize:12,marginTop:30}}>© 2026 Three Oak Cabinetry. All rights reserved.</div>
  </footer>
}
