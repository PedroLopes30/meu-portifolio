import { trajetoria } from '../dados'

export default function Trajetoria() {
  return <section className="section-shell journey-section" id="trajetoria">
    <div className="section-kicker"><span>05 / TRAJETÓRIA</span><span>UM PASSO DE CADA VEZ</span></div>
    <div className="journey-layout"><h2>Em <em>formação.</em><small>Assim como tudo que vale a pena aprender.</small></h2><div className="timeline">{trajetoria.map((marco, index) => <article className="timeline-item" key={marco.id}><span className="timeline-index">0{index + 1}</span><div><span className="timeline-period">{marco.periodo}</span><h3>{marco.titulo}</h3><p>{marco.descricao}</p></div></article>)}</div></div>
  </section>
}
