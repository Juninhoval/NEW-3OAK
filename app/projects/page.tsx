import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { works } from '@/lib/data';

export default function Projects(){
  return <><Header/><main className="section dark" style={{minHeight:'70vh'}}><div className="container"><div className="section-title"><div className="eyebrow">Portfolio</div><h2>Our Projects</h2></div><div className="cards">{works.map(w=><div className="work-card" key={w.title}><img src={w.img}/><span>{w.title}</span></div>)}</div></div></main><Footer/></>
}
