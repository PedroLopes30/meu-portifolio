import { habilidades } from '../dados'

export default function Habilidades() {
  return <section className="skills-section" id="habilidades"><div className="section-shell">
    <div className="section-kicker"><span>03 / FERRAMENTAS E COMPETÊNCIAS</span><span>EM CONSTANTE APRENDIZADO</span></div>
    <div className="skills-layout"><h2>Competências</h2><div className="skill-groups">{habilidades.map((grupo) => <div className="skill-group" key={grupo.id}><h3>{grupo.grupo}</h3><div className="skill-items">{grupo.itens.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></div>
  </div></section>
}
