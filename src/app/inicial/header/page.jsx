import"./header.css";
import Link from "next/link";

export default function Header() {
  return(
   <header className="header">
  <div className="header-container">
    <a href="inicial" className="logo">
    </a>
    <nav className="menu">
      <Link href="/inicial" className="Home">Home</Link>
      <Link href="/inicial/sobre" className="Sobre">Sobre</Link>
      <Link href="/inicial/Contato" className="Contato">Contato</Link>
    </nav>
  </div>
</header>
    )
  
}
