import { contatos } from '../dados'

export default function Contato() {
  return <section className="contact-section" id="contato"><div className="section-shell">
    <div className="section-kicker"><span>06 / CONTATO</span><span>PORTALEGRE — RN</span></div>
    <div className="contact-main"><p className="eyebrow">TEM UM PROJETO OU UMA OPORTUNIDADE?</p><h2>Entre em contato.</h2><a className="contact-email" href="mailto:pedrohenriquelds30@gmail.com">pedrohenriquelds30@gmail.com <span>↗</span></a></div>
    <div className="contact-links">{contatos.map((contato) => <a key={contato.id} href={contato.href} target={contato.id === 'email' ? undefined : '_blank'} rel={contato.id === 'email' ? undefined : 'noreferrer'}><span>{contato.rotulo}</span><strong>{contato.valor}</strong><i>↗</i></a>)}</div>
  </div></section>
}
