// Terminal Portfolio - Muskan Mehta

const asciiArt = `
███╗   ███╗██╗   ██╗███████╗██╗  ██╗ █████╗ ███╗   ██╗
████╗ ████║██║   ██║██╔════╝██║ ██╔╝██╔══██╗████╗  ██║
██╔████╔██║██║   ██║███████╗█████╔╝ ███████║██╔██╗ ██║
██║╚██╔╝██║██║   ██║╚════██║██╔═██╗ ██╔══██║██║╚██╗██║
██║ ╚═╝ ██║╚██████╔╝███████║██║  ██╗██║  ██║██║ ╚████║
╚═╝     ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝
`;

// Helper function to create prompt
function createPrompt(command) {
  return `
    <div class="prompt-line">
      <span class="prompt">
        <span class="prompt-user">muskan</span>
        <span class="prompt-at">@</span>
        <span class="prompt-host">portfolio</span>
        <span class="prompt-colon">:</span>
        <span class="prompt-path">~</span>
        <span class="prompt-symbol">$</span>
      </span>
      <span class="command">${command}</span>
    </div>
  `;
}

// Section: Banner
const bannerSection = `
  <div class="section" id="banner">
    ${createPrompt('cat banner.txt')}
    <div class="output">
      <pre class="ascii-art">${asciiArt}</pre>
      <div class="banner-text">
        <p class="text-bright">Welcome to my terminal portfolio!</p>
        <p class="text-dim">Type 'help' for available commands or scroll to explore.</p>
      </div>
    </div>
  </div>
`;

// Section: About
const aboutSection = `
  <div class="section" id="about">
    ${createPrompt('cat about.txt')}
    <div class="output">
      <div class="comment"># ====== ABOUT ME ======</div>
      <br>
      <div class="info-block">
        <span class="key">name</span>
        <span class="separator">:</span>
        <span class="value">"Muskan Mehta"</span>
      </div>
      <div class="info-block">
        <span class="key">role</span>
        <span class="separator">:</span>
        <span class="value">"Software Engineer"</span>
      </div>
      <div class="info-block">
        <span class="key">location</span>
        <span class="separator">:</span>
        <span class="value">"India"</span>
      </div>
      <br>
      <div class="comment"># Bio</div>
      <p class="text-normal">
        Passionate software engineer with expertise in building scalable<br>
        applications. I love turning complex problems into elegant solutions<br>
        through clean code and thoughtful architecture.
      </p>
      <br>
      <div class="info-block">
        <span class="key">interests</span>
        <span class="separator">:</span>
        <span class="value">["Full-Stack Dev", "Cloud Computing", "Open Source"]</span>
      </div>
    </div>
  </div>
`;

// Section: Experience
const experienceSection = `
  <div class="section" id="experience">
    ${createPrompt('ls -la ./experience/')}
    <div class="output">
      <div class="comment"># ====== WORK EXPERIENCE ======</div>
      <br>
      <div class="file-listing">
        <div class="file-header">
          <span class="text-dim">drwxr-xr-x</span>
          <span class="text-dim">muskan</span>
          <span class="text-dim">staff</span>
          <span class="text-dim">Dec 2024</span>
          <span class="text-bright">./</span>
        </div>
      </div>
      <br>
      <div class="experience-entry">
        <div class="tree-item">
          <span class="tree-branch">├──</span>
          <span class="text-bright">Microsoft</span>
          <span class="text-dim"> (Software Engineer)</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">│   ├──</span>
          <span class="text-dim">period:</span>
          <span class="text-normal"> Present</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">│   ├──</span>
          <span class="text-dim">desc:</span>
          <span class="text-normal"> Developing scalable software solutions</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">│   └──</span>
          <span class="text-dim">tech:</span>
          <span class="value"> [Cloud, .NET, Azure, React]</span>
        </div>
      </div>
      <br>
      <div class="experience-entry">
        <div class="tree-item">
          <span class="tree-branch">└──</span>
          <span class="text-bright">Previous Role</span>
          <span class="text-dim"> (Software Development Intern)</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">    ├──</span>
          <span class="text-dim">period:</span>
          <span class="text-normal"> Previous</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">    ├──</span>
          <span class="text-dim">desc:</span>
          <span class="text-normal"> Built web applications & APIs</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">    └──</span>
          <span class="text-dim">tech:</span>
          <span class="value"> [Java, Spring Boot, React, SQL]</span>
        </div>
      </div>
    </div>
  </div>
`;

// Section: Skills
const skillsSection = `
  <div class="section" id="skills">
    ${createPrompt('./skills --list --verbose')}
    <div class="output">
      <div class="comment"># ====== TECHNICAL SKILLS ======</div>
      <br>
      <div class="skill-category">
        <span class="text-bright">LANGUAGES</span>
        <div class="skill-bars">
          <div class="skill-item">
            <span class="skill-name">Java</span>
            <span class="progress-bar">[████████████████████] 95%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">Python</span>
            <span class="progress-bar">[██████████████████░░] 90%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">JavaScript</span>
            <span class="progress-bar">[██████████████████░░] 90%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">C/C++</span>
            <span class="progress-bar">[████████████████░░░░] 80%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">TypeScript</span>
            <span class="progress-bar">[██████████████░░░░░░] 75%</span>
          </div>
        </div>
      </div>
      <br>
      <div class="skill-category">
        <span class="text-bright">FRAMEWORKS & TOOLS</span>
        <div class="skill-bars">
          <div class="skill-item">
            <span class="skill-name">React</span>
            <span class="progress-bar">[██████████████████░░] 90%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">Node.js</span>
            <span class="progress-bar">[████████████████░░░░] 85%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">Spring Boot</span>
            <span class="progress-bar">[████████████████░░░░] 80%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">Git</span>
            <span class="progress-bar">[████████████████████] 95%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">Docker</span>
            <span class="progress-bar">[██████████████░░░░░░] 75%</span>
          </div>
          <div class="skill-item">
            <span class="skill-name">AWS/Azure</span>
            <span class="progress-bar">[██████████████░░░░░░] 70%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

// Section: Projects
const projectsSection = `
  <div class="section" id="projects">
    ${createPrompt("find ./projects -type f -name '*.md' | head -4")}
    <div class="output">
      <div class="comment"># ====== PROJECTS ======</div>
      <br>
      <div class="project-entry">
        <div class="project-header">
          <span class="text-bright">01.</span>
          <span class="text-bright"> Project Management System</span>
        </div>
        <div class="project-desc">
          <span class="text-dim">    │</span>
          <span class="text-normal"> Full-stack app for task tracking & team collaboration</span>
        </div>
        <div class="project-tech">
          <span class="text-dim">    │</span>
          <span class="value"> tech: [React, Node.js, MongoDB, Socket.io]</span>
        </div>
        <div class="project-link">
          <span class="text-dim">    └──</span>
          <a href="https://github.com/Muskan10Mehta" target="_blank" rel="noopener noreferrer">
            github.com/Muskan10Mehta
          </a>
        </div>
      </div>
      <br>
      <div class="project-entry">
        <div class="project-header">
          <span class="text-bright">02.</span>
          <span class="text-bright"> E-Commerce Platform</span>
        </div>
        <div class="project-desc">
          <span class="text-dim">    │</span>
          <span class="text-normal"> Online store with auth, cart & payment integration</span>
        </div>
        <div class="project-tech">
          <span class="text-dim">    │</span>
          <span class="value"> tech: [React, Express.js, PostgreSQL, Stripe]</span>
        </div>
        <div class="project-link">
          <span class="text-dim">    └──</span>
          <a href="https://github.com/Muskan10Mehta" target="_blank" rel="noopener noreferrer">
            github.com/Muskan10Mehta
          </a>
        </div>
      </div>
      <br>
      <div class="project-entry">
        <div class="project-header">
          <span class="text-bright">03.</span>
          <span class="text-bright"> Data Analytics Dashboard</span>
        </div>
        <div class="project-desc">
          <span class="text-dim">    │</span>
          <span class="text-normal"> Interactive data visualization with custom charts</span>
        </div>
        <div class="project-tech">
          <span class="text-dim">    │</span>
          <span class="value"> tech: [Python, Django, D3.js, Pandas]</span>
        </div>
        <div class="project-link">
          <span class="text-dim">    └──</span>
          <a href="https://github.com/Muskan10Mehta" target="_blank" rel="noopener noreferrer">
            github.com/Muskan10Mehta
          </a>
        </div>
      </div>
      <br>
      <div class="project-entry">
        <div class="project-header">
          <span class="text-bright">04.</span>
          <span class="text-bright"> Cloud Resource Manager</span>
        </div>
        <div class="project-desc">
          <span class="text-dim">    │</span>
          <span class="text-normal"> Multi-cloud resource monitoring & optimization</span>
        </div>
        <div class="project-tech">
          <span class="text-dim">    │</span>
          <span class="value"> tech: [Java, Spring Boot, AWS SDK, Docker]</span>
        </div>
        <div class="project-link">
          <span class="text-dim">    └──</span>
          <a href="https://github.com/Muskan10Mehta" target="_blank" rel="noopener noreferrer">
            github.com/Muskan10Mehta
          </a>
        </div>
      </div>
    </div>
  </div>
`;

// Section: Education
const educationSection = `
  <div class="section" id="education">
    ${createPrompt("cat education.json | jq '.'")}
    <div class="output">
      <div class="comment"># ====== EDUCATION ======</div>
      <br>
      <div class="json-block">
        <span class="text-dim">{</span>
        <div class="json-content">
          <div class="json-line">
            <span class="key">"degree"</span>
            <span class="text-dim">:</span>
            <span class="value"> "Bachelor of Technology"</span>
            <span class="text-dim">,</span>
          </div>
          <div class="json-line">
            <span class="key">"field"</span>
            <span class="text-dim">:</span>
            <span class="value"> "Computer Science & Engineering"</span>
            <span class="text-dim">,</span>
          </div>
          <div class="json-line">
            <span class="key">"institution"</span>
            <span class="text-dim">:</span>
            <span class="value"> "University Name"</span>
            <span class="text-dim">,</span>
          </div>
          <div class="json-line">
            <span class="key">"period"</span>
            <span class="text-dim">:</span>
            <span class="value"> "2019 - 2023"</span>
            <span class="text-dim">,</span>
          </div>
          <div class="json-line">
            <span class="key">"cgpa"</span>
            <span class="text-dim">:</span>
            <span class="value"> "8.5/10"</span>
          </div>
        </div>
        <span class="text-dim">}</span>
      </div>
      <br>
      <div class="comment"># Certifications</div>
      <div class="cert-list">
        <div class="tree-item">
          <span class="tree-branch">├──</span>
          <span class="text-normal">Cloud Computing Fundamentals</span>
          <span class="text-dim"> - AWS/Azure (2023)</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">├──</span>
          <span class="text-normal">Full Stack Development</span>
          <span class="text-dim"> - Online Platform (2022)</span>
        </div>
        <div class="tree-item">
          <span class="tree-branch">└──</span>
          <span class="text-normal">Data Structures & Algorithms</span>
          <span class="text-dim"> - Coursera (2022)</span>
        </div>
      </div>
    </div>
  </div>
`;

// Section: Contact
const contactSection = `
  <div class="section" id="contact">
    ${createPrompt('cat contact.sh && ./contact.sh')}
    <div class="output">
      <div class="comment"># ====== CONTACT ======</div>
      <br>
      <div class="comment">#!/bin/bash</div>
      <div class="comment"># Run this script to get in touch!</div>
      <br>
      <div class="contact-info">
        <div class="contact-item">
          <span class="text-dim">EMAIL</span>
          <span class="separator">=</span>
          <a href="mailto:mehta.muskan10@gmail.com">mehta.muskan10@gmail.com</a>
        </div>
        <div class="contact-item">
          <span class="text-dim">LINKEDIN</span>
          <span class="separator">=</span>
          <a href="https://linkedin.com/in/muskan10mehta" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/muskan10mehta
          </a>
        </div>
        <div class="contact-item">
          <span class="text-dim">GITHUB</span>
          <span class="separator">=</span>
          <a href="https://github.com/Muskan10Mehta" target="_blank" rel="noopener noreferrer">
            github.com/Muskan10Mehta
          </a>
        </div>
      </div>
      <br>
      <div class="status-message">
        <span class="text-bright">[STATUS]</span>
        <span class="text-normal"> Open to opportunities and collaborations!</span>
      </div>
      <div class="status-message">
        <span class="text-bright">[INFO]</span>
        <span class="text-normal"> Feel free to reach out via email or LinkedIn.</span>
      </div>
    </div>
  </div>
`;

// Section: Footer
const footerSection = `
  <div class="section footer-section">
    <div class="divider">═══════════════════════════════════════════════════════════</div>
    <div class="footer-content">
      <span class="text-dim">© ${new Date().getFullYear()} Muskan Mehta | Built with ❤️</span>
      <br>
      <span class="text-dim">Last login: ${new Date().toLocaleString()}</span>
    </div>
    <br>
    ${createPrompt('')}
    <span class="cursor"></span>
  </div>
`;

// Render all sections
function renderTerminal() {
  const terminalContent = document.getElementById('terminal-content');
  terminalContent.innerHTML = 
    bannerSection +
    aboutSection +
    experienceSection +
    skillsSection +
    projectsSection +
    educationSection +
    contactSection +
    footerSection;
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', renderTerminal);
