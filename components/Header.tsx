import Image from 'next/image';

export function Header(){
  return <header className="nav">
    <a className="brand" href="/">
      <Image src="/assets/three-oak-symbol.png" alt="Three Oak symbol" width={90} height={84} priority />
      <div><div className="brand-title">THREE OAK</div><div className="brand-sub">CABINETRY</div></div>
    </a>
    <nav className="menu">
      <a href="#about">ABOUT</a><a href="#services">SERVICES</a><a href="#work">OUR WORK</a><a href="#process">PROCESS</a><a href="#materials">MATERIALS</a><a href="#contact">CONTACT</a>
      <a className="btn" href="#contact">GET A QUOTE</a>
    </nav>
  </header>
}
