import { perfil } from '../dados'

export default function Rodape() {
  return <footer className="site-footer"><div className="section-shell footer-inner"><a className="wordmark footer-mark" href="#inicio">PL<span>.</span></a><span>© {new Date().getFullYear()} {perfil.nome}.</span><span>{perfil.cidade}</span><a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a></div></footer>
}
