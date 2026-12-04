import { INTERNSHIPS } from "../content.js";

export default function InternshipSection() {
  return (
    <section className="internships" id="experience" aria-label="工作经历">
      <div className="container">
        {INTERNSHIPS.map(({ company, team, logo, role, start, end, summary, demos = [] }) => (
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
            {demos.map((demo) => (
              <section className="internship-demo" id={demo.id} aria-labelledby={`${demo.id}-title`} key={demo.id}>
                <div>
                  <h3 id={`${demo.id}-title`}>{demo.title}</h3>
                  {demo.lead && <p><strong>{demo.lead}</strong></p>}
                  {demo.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <video
                  className="platform-demo-video"
                  aria-label={`${demo.title}演示`}
                  width="1280"
                  height="720"
                  controls
                  playsInline
                  preload="none"
                  poster={demo.poster}
                >
                  <source src={demo.video} type="video/mp4" />
                  <a href={demo.video}>查看演示视频</a>
                </video>
              </section>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}
