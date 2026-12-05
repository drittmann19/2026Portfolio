"use client";
import ScrollFadeIn from "./ScrollFadeIn";

const storyParagraphs = [
  "I come from a family of teachers, so I grew up watching people make confusing things click. I didn't discover design until college and I instantly knew it was my passion. It blended my analytical problem solving skills with my need to be creative, into a process that benefits real people. I'm drawn to the moment when something confusing becomes clear.",
  "I learn best by doing and I have grown fast. In 5 years I went from rebuilding university websites to leading a workflow redesign across 4 product squads at a Fortune Global 500 company. My expertise is complex, data heavy workflows where trust makes or breaks your product. My core principle is simplifying without hiding, because showing the details is what builds trust.",
  "What drives me is boundless curiosity and dedication. I adapt quickly to new industries, environments, and workflows because I ask the right questions and do the extra work. Right now I am all in on AI, learning by building and using it as a partner for the tedious parts so I can focus on design thinking and strategy. I want to help reinvent design around it.",
];

const hobbies =
  "Outside of work you'll find me exploring. I've been to 11 countries, and the best parts are never the landmarks, they're the people I meet and the new perspective I gain. When I'm not abroad I'm in the wild, backpacking, canoeing, camping, and occasionally standing 50 feet from a Yellowstone grizzly. At home, my competitive nature takes over in pick up soccer, frisbee, and video games. Curiosity gets me out the door. Dedication is why I never half-do any of it.";

const values = [
  {
    title: "Clarity over cleverness",
    body: "The best design isn't the most innovative solution. It's the one people understand immediately. Transparency builds trust faster than polish.",
  },
  {
    title: "Stay uncomfortable",
    body: "Every time I've grown, it started with discomfort. Pitching to executives for the first time. Leading design across four squads. Moving to a new country. I seek out the edges of what I know because that's where perspective comes from.",
  },
  {
    title: "Learn fast, share what works",
    body: "The work I'm proudest of came from picking up something new. A tool, a framework, a domain. I stay curious, then I share what I've figured out so the people around me can move faster too.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        paddingTop: "clamp(64px, 14vw, 112px)",
        paddingBottom: "clamp(64px, 14vw, 112px)",
        borderTop: "1px solid var(--color-border-subtle)",
      }}
    >
      {/* Section heading */}
      <ScrollFadeIn>
        <h2
          style={{
            fontFamily: "var(--font-gasoek)",
            fontSize: "clamp(28px, 5vw, 42px)",
            color: "var(--color-text-primary)",
            lineHeight: 1.1,
            marginBottom: "clamp(24px, 4vw, 40px)",
          }}
        >
          About Me
        </h2>
      </ScrollFadeIn>

      {/* Story card */}
      <ScrollFadeIn>
        <style dangerouslySetInnerHTML={{ __html: `
          .about-story-layout {
            overflow: hidden;
          }
          .about-headshot-desktop {
            float: right;
            width: 33.333%;
            margin-left: 24px;
            margin-bottom: 16px;
            border-radius: 12px;
            overflow: hidden;
            aspect-ratio: 3 / 4;
          }
          .about-headshot-desktop img { width: 100%; height: 100%; object-fit: cover; display: block; }
          .about-photos-grid {
            display: none;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          .about-headshot-mobile { display: none; }

          @media (max-width: 1023px) {
            .about-story-layout { margin-bottom: 32px; }
            .about-headshot-desktop { display: none; }
            .about-photos-grid { display: grid; }
            .about-headshot-mobile { display: block; }
          }
        ` }} />
        <div
          style={{
            background: "var(--color-card)",
            borderRadius: "16px",
            padding: "clamp(16px, 5vw, 40px)",
            marginBottom: "56px",
          }}
        >
          {/* Float headshot right so text wraps around it */}
          <div className="about-story-layout">
            <div className="about-headshot-desktop">
              <img src="/images/about/LinkedInHeadshot.png" alt="Damean Rittmann" />
            </div>
            {storyParagraphs.map((p, i) => (
              <p key={i} style={{ fontSize: "var(--text-body)", color: "var(--color-text-primary)", lineHeight: 1.7, marginBottom: "16px" }}>
                {p}
              </p>
            ))}
            <p style={{ fontSize: "var(--text-body)", color: "var(--color-text-primary)", lineHeight: 1.7 }}>
              {hobbies}
            </p>
          </div>

          {/* Headshot: floats beside the text on desktop, sits below it on mobile */}
          <div className="about-photos-grid">
            <div className="about-headshot-mobile" style={{ borderRadius: "12px", overflow: "hidden", aspectRatio: "3 / 4" }}>
              <img src="/images/about/LinkedInHeadshot.png" alt="Damean Rittmann" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
          </div>
        </div>
      </ScrollFadeIn>

      {/* Values */}
      <ScrollFadeIn delay={100}>
        <h3
          style={{
            fontFamily: "var(--font-gasoek)",
            fontSize: "clamp(22px, 3.5vw, 28px)",
            color: "var(--color-text-primary)",
            lineHeight: 1.1,
            marginBottom: "clamp(20px, 3vw, 32px)",
          }}
        >
          My Values
        </h3>
        <style dangerouslySetInnerHTML={{ __html: `
          .values-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px;
          }
          @media (min-width: 768px) {
            .values-grid { grid-template-columns: repeat(3, 1fr); }
          }
        ` }} />
        <div className="values-grid">
          {values.map((v, i) => (
            <div
              key={v.title}
              style={{
                background: "var(--color-card)",
                borderRadius: "16px",
                padding: "clamp(16px, 4.5vw, 32px)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-gasoek)",
                  fontSize: "clamp(88px, 9vw, 120px)",
                  lineHeight: 0.9,
                  color: "rgba(29, 92, 255, 0.4)",
                  letterSpacing: "-0.02em",
                  marginBottom: "20px",
                }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div
                style={{
                  width: "40px",
                  height: "1px",
                  background: "rgba(17, 24, 39, 0.12)",
                  marginBottom: "20px",
                }}
                aria-hidden="true"
              />
              <p
                style={{
                  fontSize: "var(--text-card-title)",
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                  marginBottom: "12px",
                  lineHeight: 1.3,
                }}
              >
                {v.title}
              </p>
              <p style={{ fontSize: "var(--text-body)", color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </ScrollFadeIn>
    </section>
  );
}
