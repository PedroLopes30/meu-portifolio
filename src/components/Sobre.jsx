import { perfil } from '../dados'

export default function Sobre() {
  return <section className="section-shell about-section" id="sobre">
    <div className="section-kicker"><span>01 / SOBRE MIM</span><span>UM POUCO DA MINHA HISTÓRIA</span></div>
    <div className="about-layout">
      <h2>Tecnologia é<br/>sobre <em>resolver</em><br/>problemas.</h2>
      <div className="about-text"><p className="lead">{perfil.sobre}</p><div className="about-meta"><div><span>FORMAÇÃO</span><strong>{perfil.instituicao}</strong></div><div><span>LOCALIZAÇÃO</span><strong>{perfil.cidade}</strong></div><div><span>FOCO ATUAL</span><strong>Desenvolvimento web</strong></div></div></div>
    </div>
  </section>
}
