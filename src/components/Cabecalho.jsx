import { perfil } from '../dados'

const links = [
  ['Sobre', '#sobre'], ['Serviços', '#servicos'], ['Habilidades', '#habilidades'],
  ['Projetos', '#projetos'], ['Trajetória', '#trajetoria'], ['Contato', '#contato'],
]

export default function Cabecalho() {
  return <header className="site-header">
    <a className="wordmark" href="#inicio" aria-label={`${perfil.nome} — início`}>PL<span>.</span></a>
    <nav className="main-nav" aria-label="Navegação principal">
      {links.map(([nome, href]) => <a key={href} href={href}>{nome}</a>)}
    </nav>
    <a className="header-contact" href="#contato">Vamos conversar <span aria-hidden="true">↗</span></a>
  </header>
}
