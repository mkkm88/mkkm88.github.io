import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSwift, faAndroid, faPhp, faPython, faApple, faStripe,
  faLaravel, faGooglePlay, faAppStoreIos, faDocker,
  faLinux, faAws,
  faJs,
  faFlutter,
  faDartLang,
  faJava,
  faReact,
  faGithub,
  faNodeJs,
  faCss3Alt
} from '@fortawesome/free-brands-svg-icons';
import {
  faDatabase,
  faPlug,
  faCode
} from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const languageSkills = [
    { icon: faDartLang, color: '#2899e4ff', name: 'Dart' },
    { icon: faJs, color: '#e5d96dff', name: 'JavaScript' },
    { icon: faJs, color: '#3178C6', name: 'TypeScript' },
    // { icon: faSwift, color: '#F05138', name: 'Swift' },
    // { icon: faPhp, color: 'var(--color-text-dark)', name: 'PHP' },
    { icon: faJava, color: '#df8c27ff', name: 'Java' },
    { icon: faPython, color: '#3776AB', name: 'Python' }
  ];

  const frameworkSkills = [
    { icon: faFlutter, color: '#2899e4ff', name: 'Flutter' },
    { icon: faApple, color: 'var(--color-text-dark)', name: 'iOS' },
    { icon: faAndroid, color: '#3DDC84', name: 'Android' },
    // { icon: faStripe, color: '#008CDD', name: 'Stripe' },
    { icon: faReact, color: '#FFCA28', name: 'React' },
    { icon: faReact, color: '#000000', name: 'Next.js' },
    // { icon: faLaravel, color: '#FF2D20', name: 'Laravel' },
    { icon: faNodeJs, color: '#68a063', name: 'Node.js' }
  ];

  const databaseSkills = [
    { icon: faDatabase, color: '#336791', name: 'PostgreSQL' },
    { icon: faCode, color: '#e535ab', name: 'TypeORM' },
    { icon: faDatabase, color: '#FFCA28', name: 'Firebase' },
    { icon: faDatabase, color: '#3ECF8E', name: 'Supabase' }
  ];

  const otherSkills = [
    { icon: faGooglePlay, color: '#2899e4ff', name: 'Play Store' },
    { icon: faGithub, color: 'var(--color-text-dark)', name: 'GitHub' },
    { icon: faPlug, color: '#8325a8ff', name: 'REST API' },
    { icon: faAppStoreIos, color: '#0D96F6', name: 'iOS Store' },
    { icon: faLinux, color: '#FCC624', name: 'Linux' },
    { icon: faDocker, color: 'hsla(210, 92%, 58%, 1.00)', name: 'Docker' },
    { icon: faCss3Alt, color: '#38B2AC', name: 'TailwindCSS' },
    // { icon: faAws, color: '#FF9900', name: 'AWS' },

  ];

  return (
    <section id="about" className="s-about target-section">
      <div className="row about-info wide" data-animate-block>
        <div className="column lg-6 md-12 about-info__pic-block">
          <img
            src={`${process.env.PUBLIC_URL}/assets/images/about-photo.png`}
            alt="Mohd Kasim"
            className="about-info__pic"
            data-animate-el
          />
        </div>

        <div className="column lg-6 md-12">
          <div className="about-info__text">
            <h2 className="text-pretitle with-line" data-animate-el>
              About
            </h2>
            <p className="attention-getter" data-animate-el>
              I have made a lot of mistakes and learned a lot from them. I am full of energy,  have a learning attitude and easy to work with.
            </p>
            <a
              href="https://docs.google.com/document/d/1ExUHYWmqTQ5ZXsQ7bbz8tyD1xyQtJTYBrAegU9LrgiU/edit?usp=sharing"
              className="btn btn--medium u-fullwidth"
              data-animate-el
              target="_blank"
              rel="noopener noreferrer"
            >
              View CV
            </a>
          </div>
        </div>
      </div>

      <div className="row about-expertise" data-animate-block>
        <div className="column lg-12">
          <h2 className="text-pretitle" data-animate-el>Expertise</h2>

          <div className="skills-section">
            <h3 className="skills-subtitle">Languages</h3>
            <ul className="skills-list h1" data-animate-el>
              {languageSkills.map((skill, index) => (
                <li key={index}>
                  <FontAwesomeIcon
                    icon={skill.icon}
                    style={{ color: skill.color }}
                  />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skills-section">
            <h3 className="skills-subtitle">Frameworks & Tools</h3>
            <ul className="skills-list h1" data-animate-el>
              {frameworkSkills.map((skill, index) => (
                <li key={index}>
                  <FontAwesomeIcon
                    icon={skill.icon}
                    style={{ color: skill.color }}
                  />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skills-section">
            <h3 className="skills-subtitle">Database & ORM</h3>
            <ul className="skills-list h1" data-animate-el>
              {databaseSkills.map((skill, index) => (
                <li key={index}>
                  <FontAwesomeIcon
                    icon={skill.icon}
                    style={{ color: skill.color }}
                  />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skills-section">
            <h3 className="skills-subtitle">Others</h3>
            <ul className="skills-list h1" data-animate-el>
              {otherSkills.map((skill, index) => (
                <li key={index}>
                  <FontAwesomeIcon
                    icon={skill.icon}
                    style={{ color: skill.color }}
                  />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="row about-timelines" data-animate-block>
        <div className="column lg-6 tab-12">
          <h2 className="text-pretitle" data-animate-el>
            Experience
          </h2>

          <div className="timeline" data-animate-el>
            <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">Earnest Data Analytics (Noida)</h4>
                <h5 className="timeline__meta">Fullstack Software Engineer (Flutter)</h5>
                <p className="timeline__timeframe">June 2026 - Present</p>
              </div>
              <div className="timeline__desc">
                <p>Lead & developed the Benefitwise and Expensewise enterprise platforms,
                  including advanced CRMs, expense trackers, and an immersive SSO travel portal.
                  Architected scalable web and mobile apps from scratch using React, Next.js,
                  Node.js, and Flutter. Streamlined complex sales workflows, automated data entry,
                  and significantly elevated the overall user experience and performance.</p>
              </div>
            </div>

            <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">Innovantage IT Consultancies India Private Limited (Hyderabad)</h4>
                <h5 className="timeline__meta">Software Engineer (Flutter)</h5>
                <p className="timeline__timeframe">July 2023 - May 2026</p>
              </div>
              <div className="timeline__desc">
                <p>Engineered the Rateel cross-platform app with custom widgets and Firebase
                  integrations, and built the Watchtower ReactJS web platform from scratch as the
                  sole frontend developer. Integrated LLM AI features to enhance application
                  intelligence. Managed scalable Flutter BLoC architectures and executed
                  end-to-end deployments to both the iOS and Google Play stores.</p>
              </div>
            </div>

            {/* <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">TaskEx (Remote - Australia)</h4>
                <h5 className="timeline__meta">Software Engineer (Flutter)</h5>
                <p className="timeline__timeframe">July 2022 - July 2023</p>
              </div>
              <div className="timeline__desc">
                <p>Built high-performance Flutter app for logistics with advanced navigation and
                  real-time tracking. Integrated Stripe Tap-to-Pay for secure transactions.
                  Designed real-time messaging and calendar features. Delivered cross-platform
                  support for iOS and Android.</p>
              </div>
            </div> */}

            {/* <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">Yasita Creations (Gurugram)</h4>
                <h5 className="timeline__meta">Software Engineer (Flutter)</h5>
                <p className="timeline__timeframe">January 2021 - June 2022</p>
              </div>
              <div className="timeline__desc">
                <p>Digitized manual workflows into an efficient mobile application. Leveraged Firebase
                  for real-time sync, later migrated to Supabase. Implemented Firebase Phone Authentication
                  with OTP. Increased operational efficiency by 40-45%. Developed intelligent inventory
                  and automated task assignment features.</p>
              </div>
            </div> */}
          </div>
        </div>

        <div className="column lg-6 tab-12">
          <h2 className="text-pretitle" data-animate-el>
            Education
          </h2>

          <div className="timeline" data-animate-el>
            <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">Maulana Azad National Urdu University</h4>
                <h5 className="timeline__meta">Master's of Computer Application</h5>
                <p className="timeline__timeframe">August 2023</p>
              </div>
              <div className="timeline__desc">
                <p>Hyderabad, Telangana</p>
              </div>
            </div>
          </div>
          <div className="timeline" data-animate-el>
            <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">Maulana Azad National Urdu University</h4>
                <h5 className="timeline__meta">Bachelor's of Computer Science</h5>
                <p className="timeline__timeframe">August 2021</p>
              </div>
              <div className="timeline__desc">
                <p>Hyderabad, Telangana</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 