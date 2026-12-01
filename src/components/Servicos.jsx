import { servicos } from '../dados'

export default function Servicos() {
  return <section className="section-shell services-section" id="servicos">
    <div className="section-kicker"><span>02 / COMO POSSO AJUDAR</span><span>CONHECIMENTO APLICADO</span></div>
    <div className="section-heading-row"><h2>Do código ao<br/><em>computador.</em></h2><p>Atuação em desenvolvimento e suporte técnico, com atenção ao problema e ao contexto de cada projeto.</p></div>
    <div className="service-list">{servicos.map((servico) => <article className="service-row" key={servico.id}><span className="service-number">{servico.numero}</span><h3>{servico.nome}</h3><p>{servico.descricao}</p><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
  </section>
}
