'use client'
import { useEffect } from 'react'

export default function Terminal() {
  useEffect(() => {
    // Add staggered animation delays
    const sections = document.querySelectorAll('.typing-effect');
    sections.forEach((section, index) => {
      section.style.animationDelay = `${index * 0.3}s`;
    });

    // Add typing effect to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.animation = `fadeInTyping 0.3s ease-out ${0.5 + (index * 0.05)}s forwards`;
    });

    // Simulate terminal loading
    let currentLine = 0;
    const lines = document.querySelectorAll('.typing-effect');
    
    function showNextLine() {
      if (currentLine < lines.length) {
        lines[currentLine].style.opacity = '1';
        currentLine++;
        setTimeout(showNextLine, 200);
      }
    }

    // Start the animation after a brief delay
    const timer = setTimeout(() => {
      lines.forEach(line => line.style.opacity = '0');
      showNextLine();
    }, 500);

    // Add hover effects for job entries
    const jobEntries = document.querySelectorAll('.job-entry');
    jobEntries.forEach(entry => {
      const handleMouseEnter = () => {
        entry.style.transform = 'translateX(5px)';
      };
      
      const handleMouseLeave = () => {
        entry.style.transform = 'translateX(0)';
      };

      entry.addEventListener('mouseenter', handleMouseEnter);
      entry.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        entry.removeEventListener('mouseenter', handleMouseEnter);
        entry.removeEventListener('mouseleave', handleMouseLeave);
      };
    });

    // Simulate periodic system scans
    const scanInterval = setInterval(() => {
      const scanLine = document.querySelector('.scan-line');
      if (scanLine) {
        scanLine.style.animation = 'none';
        setTimeout(() => {
          scanLine.style.animation = 'scan 3s linear infinite';
        }, 100);
      }
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearInterval(scanInterval);
    };
  }, []);

  return (
    <>
      <div className="scan-line"></div>
      
      <div className="terminal-container">
        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <div className="terminal-button close"></div>
              <div className="terminal-button minimize"></div>
              <div className="terminal-button maximize"></div>
            </div>
            <div className="terminal-title">brandon@groce.dev - zsh</div>
          </div>

          <div className="terminal-body">
            <div className="command-line">
              <span className="prompt">brandon@groce.dev:~$</span>
              <span className="command">cat resume.txt</span>
              <span className="cursor"></span>
            </div>

            <div className="section typing-effect">
              <div className="section-header">// PROFILE INITIALIZATION</div>
              <div className="output">
                <div style={{color: 'var(--command-color)', fontWeight: 600, fontSize: '2rem', marginBottom: '0.5rem'}}>BRANDON GROCE</div>
                <div style={{color: 'var(--terminal-green)', marginBottom: '1rem'}}>Software Engineer | System Architect | Team Lead</div>
              </div>

              <div className="contact-grid">
                <a href="mailto:brandon@groce.dev" className="contact-item">
                  Email: brandon@groce.dev
                </a>
                <a href="tel:206-550-3950" className="contact-item">
                  Phone: 206-550-3950
                </a>
                <div className="contact-item">
                  Location: Seattle, WA 98118
                </div>
              </div>

              <div className="bio-section">
                <div className="output">
                  I&apos;m a 15-year software guy who&apos;s been banging on computers since I was 5. Started with PHP/MySQL projects, evolved through gaming companies working on Star Wars and Marvel titles, then Disney&apos;s identity systems, and now leading teams at a top-10 insurance company. My work has taken me across Seattle, California, Wisconsin, Boston, and Shanghai. When I&apos;m not building something new, you&apos;ll find me traveling in one of my self-converted vans!
                </div>
              </div>
            </div>

            <div className="main-content">
              <div className="section typing-effect">
                <div className="section-header">// TECHNICAL STACK</div>
                <div className="comment">/* Primary and secondary technologies */</div>
                
                <div className="skill-category">
                  <div className="category-title">languages:</div>
                  <div className="skill-list">
                    <div className="skill-item">JavaScript</div>
                    <div className="skill-item">TypeScript</div>
                    <div className="skill-item">PHP</div>
                    <div className="skill-item">HTML</div>
                    <div className="skill-item">CSS</div>
                    <div className="skill-item">Java</div>
                    <div className="skill-item">Swift</div>
                    <div className="skill-item">Python</div>
                    <div className="skill-item">Bash</div>
                  </div>
                </div>

                <div className="skill-category">
                  <div className="category-title">frameworks:</div>
                  <div className="skill-list">
                    <div className="skill-item">React</div>
                    <div className="skill-item">Next.js</div>
                    <div className="skill-item">Express</div>
                    <div className="skill-item">Meteor</div>
                    <div className="skill-item">Angular</div>
                    <div className="skill-item">Spring</div>
                    <div className="skill-item">Symfony</div>
                    <div className="skill-item">Cypress</div>
                  </div>
                </div>

                <div className="skill-category">
                  <div className="category-title">infrastructure:</div>
                  <div className="skill-list">
                    <div className="skill-item">AWS</div>
                    <div className="skill-item">Docker</div>
                    <div className="skill-item">Kubernetes</div>
                    <div className="skill-item">Linux</div>
                    <div className="skill-item">Nginx</div>
                    <div className="skill-item">Apache</div>
                  </div>
                </div>

                <div className="skill-category">
                  <div className="category-title">databases:</div>
                  <div className="skill-list">
                    <div className="skill-item">SQL</div>
                    <div className="skill-item">MongoDB</div>
                    <div className="skill-item">Redis</div>
                    <div className="skill-item">GraphQL</div>
                    <div className="skill-item">Elasticsearch</div>
                  </div>
                </div>
              </div>

              <div className="section typing-effect">
                <div className="section-header">// SYSTEM STATUS</div>
                <div className="comment">/* Current system information */</div>

                <div className="education-section">
                  <div className="degree">IT Web Development</div>
                  <div className="school">Seattle Central</div>
                  <div className="gpa">GPA: 3.9 - President&apos;s List</div>
                </div>

                <div className="system-info">
                  <div className="stat-line">
                    <span className="stat-label">uptime:</span>
                    <span className="stat-value">15+ years</span>
                  </div>
                  <div className="stat-line">
                    <span className="stat-label">companies:</span>
                    <span className="stat-value">8</span>
                  </div>
                  <div className="stat-line">
                    <span className="stat-label">industries:</span>
                    <span className="stat-value">Gaming, Entertainment, Insurance</span>
                  </div>
                  <div className="stat-line">
                    <span className="stat-label">locations:</span>
                    <span className="stat-value">5 Cities</span>
                  </div>
                </div>

                <div className="achievement-list">
                  <div style={{color: 'var(--command-color)', marginBottom: '0.8rem'}}>achievements:</div>
                  <div className="achievement-item">Led teams at top-10 insurance company</div>
                  <div className="achievement-item">Disney identity system integration</div>
                  <div className="achievement-item">Star Wars & Marvel game development</div>
                  <div className="achievement-item">International knowledge sharing</div>
                  <div className="achievement-item">Full-stack architecture design</div>
                </div>
              </div>
            </div>

            <div className="section typing-effect experience-section">
              <div className="section-header">// WORK HISTORY</div>
              <div className="comment">/* Professional experience log */</div>

              <div className="job-entry">
                <div className="job-header">
                  <div className="job-title">Software Engineer | Team Lead | Manager</div>
                  <div className="company">American Family Insurance | Homesite | Assurestart</div>
                  <div className="job-meta">
                    <span>Aug 2016 - Oct 2020</span>
                    <span>Full-Time</span>
                  </div>
                </div>
                <div className="job-description">
                  Led development, design, operations, planning, and architecture while building and managing a high-performing engineering team at a top-10 insurance company.
                </div>
              </div>

              <div className="job-entry">
                <div className="job-header">
                  <div className="job-title">Solutions Engineer</div>
                  <div className="company">The Walt Disney Company | DTSS</div>
                  <div className="job-meta">
                    <span>Feb 2015 - Aug 2016</span>
                    <span>Contractor</span>
                  </div>
                </div>
                <div className="job-description">
                  Worked as a solutions engineer for Disney&apos;s identity system, helping major brands across Disney, Star Wars, ABC, and Marvel integrate user account and authentication solutions.
                </div>
              </div>

              <div className="job-entry">
                <div className="job-header">
                  <div className="job-title">Senior Platform Engineer</div>
                  <div className="company">Area 52 Games | Smart Bomb Interactive</div>
                  <div className="job-meta">
                    <span>Jun 2012 - Feb 2015</span>
                    <span>Full-Time</span>
                  </div>
                </div>
                <div className="job-description">
                  Developed platform architecture and led technical initiatives for Star Wars and Marvel gaming projects, focusing on scalable backend systems and application design.
                </div>
              </div>

              <div className="job-entry">
                <div className="job-header">
                  <div className="job-title">Web Application Engineer</div>
                  <div className="company">Gazillion | The Amazing Society</div>
                  <div className="job-meta">
                    <span>Sep 2010 - Jun 2012</span>
                    <span>Full-Time</span>
                  </div>
                </div>
                <div className="job-description">
                  Built web applications and game integration systems, working on Marvel Heroes and other gaming properties with focus on user engagement and platform connectivity.
                </div>
              </div>

              <div className="job-entry">
                <div className="job-header">
                  <div className="job-title">Lead Developer</div>
                  <div className="company">Consider: Open</div>
                  <div className="job-meta">
                    <span>Mar 2010 - Sep 2010</span>
                    <span>Contractor</span>
                  </div>
                </div>
                <div className="job-description">
                  Led development initiatives and technical architecture decisions for web-based projects, managing development timelines and client requirements.
                </div>
              </div>

              <div className="job-entry">
                <div className="job-header">
                  <div className="job-title">Web Developer</div>
                  <div className="company">Health Global Connect</div>
                  <div className="job-meta">
                    <span>Mar 2009 - Sep 2009</span>
                    <span>Contractor | Volunteer</span>
                  </div>
                </div>
                <div className="job-description">
                  Developed web applications for healthcare connectivity solutions, working with PHP, MySQL, and CMS systems to build scalable healthcare platforms.
                </div>
              </div>

              <div className="job-entry">
                <div className="job-header">
                  <div className="job-title">Consultant</div>
                  <div className="company">Brandon Groce - Various Projects</div>
                  <div className="job-meta">
                    <span>2006 - Present</span>
                    <span>Independent</span>
                  </div>
                </div>
                <div className="job-description">
                  Provided technical consulting services across multiple industries, specializing in web development, system architecture, and technology solutions for small to medium projects.
                </div>
              </div>
            </div>

            <div className="command-line">
              <span className="prompt">brandon@groce.dev:~$</span>
              <span className="cursor"></span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
