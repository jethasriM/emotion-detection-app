const ProjectCard = ({ title, description, points }) => {
  return (
    <section className="project">
      <h2>{title}</h2>
      <p>{description}</p>
      <ul>
        {points.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectCard;
