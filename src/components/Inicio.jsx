import { perfil } from '../dados'

export default function Inicio() {
  return <section className="hero section-shell" id="inicio">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> Disponível para oportunidades de estágio</p>
      <h1>Pedro<br /><em>Lopes</em><br /></h1>
      <p className="hero-intro">Sou <strong>{perfil.nome}</strong>, {perfil.titulo.toLowerCase()}. {perfil.resumo}</p>
      <div className="hero-actions">
        <a className="button button-dark" href="#projetos">Conheça meus projetos <span>↘</span></a>
        <a className="text-link" href="#contato">Entre em contato <span>↗</span></a>
      </div>
    </div>
    <div className="hero-art hero-photo">
      <img
        src="./images/perfil.jpeg"
        alt="Pedro Lopes"
      />
      <span className="photo-caption">DESENVOLVIMENTO · HARDWARE · IDEIAS</span>
    </div>
    <div className="hero-foot"><span>PORTALEGRE, RN</span><span>ROLAR PARA EXPLORAR <b>↓</b></span></div>
  </section>
}
