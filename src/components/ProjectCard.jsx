function ProjectCard({ title, category, color, cover, href }) {
  return (
    <a className="project-card" href={href}>
      <div className="project-thumb" style={{ background: color }}>
        {cover && <img src={cover} alt="" loading="lazy" />}
      </div>
      <div className="project-info">
        <h3>{title}</h3>
        <p>{category}</p>
      </div>
    </a>
  );
}

export default ProjectCard;
