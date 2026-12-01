import { projetos } from '../dados'
import CardProjeto from './CardProjeto'

export default function Projetos() {
  return <section className="section-shell projects-section" id="projetos">
    <div className="section-kicker"><span>04 / TRABALHOS SELECIONADOS</span><span>APRENDER FAZENDO</span></div>
    <div className="section-heading-row"><h2>Projetos</h2></div>
    <div className="projects-grid">{projetos.map((projeto) => <CardProjeto key={projeto.id} projeto={projeto} />)}</div>
  </section>
}
