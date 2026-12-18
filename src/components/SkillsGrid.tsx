import { PROJECTS, SKILLS } from "@/lib/data";

const nameOf = Object.fromEntries(PROJECTS.map((p) => [p.id, p.name]));

export default function SkillsGrid() {
  return (
    <div className="skills-grid">
      {SKILLS.map((g) => (
        <div className="panel panel-pad skill-group reveal" key={g.group}>
          <h3>{g.group}</h3>
          <div className="skill-list">
            {g.items.map((s) => (
              <span className="skill" tabIndex={0} key={s.name}>
                {s.name}
                <span className="count">{s.projects.length}</span>
                <span className="skill-tip">
                  Proven in: {s.projects.map((id) => nameOf[id] ?? id).join(", ")}
                  {s.note && <><br /><em>{s.note}</em></>}
                </span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
