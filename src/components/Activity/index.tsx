import { activity } from "@/lib/portfolio";

export default function Activity() {
  return (
    <section
      id="activity"
      className="section-shell section-space"
      aria-labelledby="activity-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Trajetória verificável</p>
          <h2 id="activity-title">
            Em movimento,
            <br />
            entregando em produção.
          </h2>
        </div>
        <p>
          Marcos reais e verificáveis entre 2025 e 2026: produtos publicados,
          subdomínios em operação, design system no npm e evolução contínua.
        </p>
      </div>
      <ol className="activity-list">
        {activity.map((item) => (
          <li className="activity-item" key={item.title}>
            <span className="activity-date">{item.period}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
