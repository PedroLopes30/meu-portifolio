export default function CardProjeto({ projeto }) {
  return <article className={`project-card${projeto.destaque ? ' project-featured' : ''}`}>
    <a className="project-image" href={projeto.github || '#contato'} target={projeto.github ? '_blank' : undefined} rel={projeto.github ? 'noreferrer' : undefined} aria-label={`Conhecer ${projeto.nome}`}>
      <img src={projeto.imagem} alt={projeto.alt} loading="lazy" />
      <span className="image-index">{projeto.numero} / 03</span>
      {projeto.status === 'Em desenvolvimento' && <span className="project-status"><i/> Em desenvolvimento</span>}
    </a>
    <div className="project-info"><div className="project-meta"><span>{projeto.categoria}</span><span>{projeto.status}</span></div><h3>{projeto.nome}</h3><p>{projeto.descricao}</p><div className="project-tags">{projeto.tecnologias.map((tecnologia) => <span key={tecnologia}>{tecnologia}</span>)}</div>
      <div className="project-links">{projeto.github ? <a href={projeto.github} target="_blank" rel="noreferrer">Ver código no GitHub <span>↗</span></a> : <span className="project-private-note">Repositório não informado</span>}{projeto.demo && <a href={projeto.demo} target="_blank" rel="noreferrer">Ver projeto online ↗</a>}</div>
    </div>
  </article>
}
