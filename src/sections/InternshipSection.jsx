import DemoVideo from "../components/DemoVideo.jsx";
import { INTERNSHIPS } from "../content.js";

function DemoCard({ demo }) {
  return (
    <section className="internship-demo" id={demo.id} aria-labelledby={`${demo.id}-title`}>
      <div>
        <h3 id={`${demo.id}-title`}>{demo.title}</h3>
        {demo.lead && <p><strong>{demo.lead}</strong></p>}
        {demo.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <DemoVideo
        title={demo.title}
        video={demo.video}
        poster={demo.poster}
        width="1280"
        height="720"
      />
    </section>
  );
}

export default function InternshipSection() {
  return (
    <section className="internships" id="experience" aria-label="工作经历">
      <div className="container">
        {INTERNSHIPS.map(({ company, team, logo, role, start, end, summary, demos = [] }) => {
          const [featured, ...rest] = demos;
          return (
            <article className="internship reveal" key={company}>
              <header>
                <h2>{company} <span className="internship-team">{team}</span></h2>
                <p className="internship-role">{role}</p>
                <p className="internship-period">
                  <time dateTime={start}>{start.replace("-", ".")}</time>
                  {" – "}
                  <time dateTime={end}>{end.replace("-", ".")}</time>
                </p>
              </header>
              <p className="internship-summary">{summary}</p>
              <img className="internship-logo" {...logo} alt="" decoding="async" />
              {featured && <DemoCard demo={featured} />}
              {rest.length > 0 && (
                <div className="demo-pair">
                  {rest.map((demo) => <DemoCard demo={demo} key={demo.id} />)}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
