import { projects } from './projects';
import { skillGroups } from './skills';
import './resume.css';

const portfolioUrl = 'https://react-frontend-production.vercel.app/';
const highlights = {
  'repo-city': 'Mapped repository folders to neighborhoods and files to buildings so visitors can read source code as they explore.',
  'tinyworld': 'Synchronized up to four players over WebSockets as they race for gold on a shared, procedurally generated island.',
  'pollstack': 'Built shareable surveys with persistent responses and one vote per account or invitation.',
  'retrieval-lab': 'Implemented BM25, TF-IDF and vector search in NumPy to compare how each method ranks the same documents.',
  'pitchline': 'Tracked pitch with the Web Audio API and aligned recordings so users can compare performances at different tempos.',
  'Myo-AI': 'Explored how combining different types of patient data affects cardiovascular risk estimates in a Python notebook.',
};

export default function Resume() {
  const personalInfo = {
    name: 'Muhammad Ahmed',
    email: 'ahmednuman3044@gmail.com',
    phone: '+92-333-8678444',
    location: 'Gulshan-e-Ravi, RYK, Punjab, Pakistan',
    github: 'github.com/4hmed-n'
  };

  const softSkills = [
    'Problem Solving', 'Team Collaboration', 'Communication',
    'Leadership', 'Time Management'
  ];

  const languages = [
    { lang: 'English', level: 'Bilingual Proficiency' },
    { lang: 'Urdu', level: 'Native' },
    { lang: 'Punjabi', level: 'Native' }
  ];

  const workExperience = [
    {
      title: 'Full-Stack AI Engineer',
      company: 'Freelance / Contract',
      period: '2021 - Present',
      description: [
        'Built web applications with React, FastAPI and PostgreSQL.',
        'Applied machine learning to predictive analytics and automation.',
        'Managed deployments with Docker, Firebase and CI/CD pipelines.',
        'Worked with cross-functional teams to release applications.'
      ]
    }
  ];

  const education = [
    {
      degree: 'BS in Data Science',
      institution: 'KFUEIT',
      description: 'Focus on machine learning, data analysis and statistical modeling.'
    }
  ];

  const certificates = [
    'Advanced Python Programming',
    'Machine Learning Specialization',
    'Full-Stack Web Development',
    'Cloud Architecture and DevOps'
  ];

  return (
    <div className="resume-page">
      <article className="cv" data-resume-root>
        <header>
          <h1>{personalInfo.name}</h1>
          <p className="cv-focus">Data Science · Web Applications · Interactive Graphics</p>
          <p>I build browser tools and multiplayer games, and use Python to study search quality and machine learning models.</p>
        </header>

        <aside>
          <img src="/images/portrait.webp" alt={personalInfo.name} width="122" height="122" />
          <section>
            <h2>Contact</h2>
            <address>
              <a href={'mailto:' + personalInfo.email}>{personalInfo.email}</a>
              <a href={'tel:' + personalInfo.phone.replaceAll('-', '')}>{personalInfo.phone}</a>
              <span>{personalInfo.location}</span>
              <a href={'https://' + personalInfo.github}>{personalInfo.github}</a>
              <a href={portfolioUrl}>View portfolio</a>
            </address>
          </section>
          <section>
            <h2>Technical skills</h2>
            {skillGroups.map(group => (
              <div className="cv-skills" key={group.title}>
                <h3>{group.title}</h3>
                <ul>{Object.keys(group.skills).map(skill => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </section>
          <section>
            <h2>Soft skills</h2>
            <p>{softSkills.join(' · ')}</p>
          </section>
          <section>
            <h2>Languages</h2>
            {languages.map(({ lang, level }) => (
              <p className="cv-language" key={lang}><strong>{lang}</strong> {level}</p>
            ))}
          </section>
        </aside>

        <div className="cv-body">
          <section>
            <h2>Work experience</h2>
            {workExperience.map(job => (
              <div key={job.title}>
                <div className="cv-row"><h3>{job.title}</h3><span>{job.period}</span></div>
                <strong>{job.company}</strong>
                <ul>{job.description.map(line => <li key={line}>{line}</li>)}</ul>
              </div>
            ))}
          </section>
          <section>
            <h2>Selected projects</h2>
            {projects.filter(p => highlights[p.slug]).map(p => (
              <div className="cv-project" key={p.slug}>
                <div className="cv-row">
                  <h3><a href={p.github}>{p.name}</a></h3>
                  <a href={p.live}>{p.action}</a>
                </div>
                <strong>{p.type}</strong>
                <p>{highlights[p.slug]}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>Education</h2>
            {education.map(edu => (
              <div key={edu.degree}>
                <h3>{edu.degree} · {edu.institution}</h3>
                <p>{edu.description}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>Certificates</h2>
            <ul className="cv-certs">{certificates.map(cert => <li key={cert}>{cert}</li>)}</ul>
          </section>
        </div>
      </article>
    </div>
  );
}
