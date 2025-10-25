import React, { useState, useEffect } from 'react';
import { Moon, Sun, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [typedText, setTypedText] = useState('');
  const fullText = "Zeenat Khatib";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 150);
    return () => clearInterval(timer);
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Tech logos as SVG components with glowing effect
  const TechIcon = ({ children, color, glowColor }) => (
    <div className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300
      ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}
      hover:scale-110`}
      style={{ 
        boxShadow: darkMode 
          ? `0 0 20px ${glowColor}40` 
          : `0 0 15px ${glowColor}30`
      }}>
      {children}
    </div>
  );

  const HTMLIcon = () => (
    <TechIcon color="#E34F26" glowColor="#E34F26">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 2L4.5 20L12 22L19.5 20L21 2H3Z" fill="#E34F26"/>
        <path d="M12 4H18.5L18 9H12V4Z" fill="#FFF"/>
        <path d="M12 13H17L16.5 17L12 18.5V13Z" fill="#FFF"/>
        <path d="M12 9V4H5.5L6 9H12Z" fill="#EBEBEB"/>
        <path d="M12 18.5L7.5 17L7 13H12V18.5Z" fill="#EBEBEB"/>
      </svg>
    </TechIcon>
  );

  const CSSIcon = () => (
    <TechIcon color="#1572B6" glowColor="#1572B6">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 2L4.5 20L12 22L19.5 20L21 2H3Z" fill="#1572B6"/>
        <path d="M12 4H18.5L18 9H12V4Z" fill="#FFF"/>
        <path d="M12 13H17L16.5 17L12 18.5V13Z" fill="#FFF"/>
        <path d="M12 9V4H5.5L6 9H12Z" fill="#33A9DC"/>
        <path d="M12 18.5L7.5 17L7 13H12V18.5Z" fill="#33A9DC"/>
      </svg>
    </TechIcon>
  );

  const JSIcon = () => (
    <TechIcon color="#F7DF1E" glowColor="#F7DF1E">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#F7DF1E"/>
        <path d="M8 16C8 17 8.5 17.5 9.5 17.5C10.5 17.5 11 17 11 16V10H13V16C13 18.5 11.5 19.5 9.5 19.5C7.5 19.5 6 18.5 6 16H8Z" fill="#000"/>
        <path d="M14 16C14 17.5 15 19.5 17.5 19.5C19.5 19.5 21 18.5 21 17H19C19 17.5 18.5 18 17.5 18C16.5 18 16 17.5 16 16.5C16 15.5 16.5 15 17.5 15C18.5 15 19 15.5 19 16H21C21 14.5 19.5 13 17.5 13C15 13 14 14.5 14 16Z" fill="#000"/>
      </svg>
    </TechIcon>
  );

  const JavaIcon = () => (
    <TechIcon color="#007396" glowColor="#007396">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 17C9 17 8 17.5 9.5 17.8C11.3 18.1 12.2 18.1 14.5 17.6C14.5 17.6 15 17.9 15.8 18.2C10.5 20.3 4.5 18 9 17Z" fill="#5382A1"/>
        <path d="M8.5 14.5C8.5 14.5 7.3 15.3 8.8 15.6C10.8 15.9 12.3 16 15 15.3C15 15.3 15.5 15.7 16 16C9.5 17.8 3 16.2 8.5 14.5Z" fill="#5382A1"/>
        <path d="M13.5 10C14.8 11.5 13.2 13 13.2 13C13.2 13 16 11.5 14.8 9.8C13.7 8.2 12.8 7.5 17 4C17 4 10 6.2 13.5 10Z" fill="#E76F00"/>
        <path d="M17.5 19.3C17.5 19.3 18.3 19.9 16.5 20.3C13 21.2 5.5 21.5 5.5 20.3C5.5 19.5 7.5 19.2 8.5 19.1C9 19 9.3 19.1 9.3 19.1C8.5 18.5 4.5 20 7 20.5C14 21.5 19.5 20 17.5 19.3Z" fill="#5382A1"/>
      </svg>
    </TechIcon>
  );

  const PythonIcon = () => (
    <TechIcon color="#3776AB" glowColor="#3776AB">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3C9.5 3 9 3.2 9 4.5V7H13V7.5H7C5.5 7.5 4 8.5 4 11C4 13.5 5.5 14.5 7 14.5H9V12.5C9 11 10 10 11.5 10H15.5C17 10 18 9 18 7.5V4.5C18 3.2 17 3 15 3H12Z" fill="#3776AB"/>
        <circle cx="10.5" cy="5" r="0.75" fill="#FFF"/>
        <path d="M12 21C14.5 21 15 20.8 15 19.5V17H11V16.5H17C18.5 16.5 20 15.5 20 13C20 10.5 18.5 9.5 17 9.5H15V11.5C15 13 14 14 12.5 14H8.5C7 14 6 15 6 16.5V19.5C6 20.8 7 21 9 21H12Z" fill="#FFD43B"/>
        <circle cx="13.5" cy="19" r="0.75" fill="#FFF"/>
      </svg>
    </TechIcon>
  );

  const AWSIcon = () => (
    <TechIcon color="#FF9900" glowColor="#FF9900">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M6 14L4 15L6 16L8 15L6 14Z" fill="#FF9900"/>
        <path d="M10 12L8 13L10 14L12 13L10 12Z" fill="#FF9900"/>
        <path d="M14 12L12 13L14 14L16 13L14 12Z" fill="#FF9900"/>
        <path d="M18 14L16 15L18 16L20 15L18 14Z" fill="#FF9900"/>
        <path d="M6 9L4 10L6 11L8 10L6 9Z" fill="#FF9900"/>
        <path d="M12 7L10 8L12 9L14 8L12 7Z" fill="#FF9900"/>
        <path d="M18 9L16 10L18 11L20 10L18 9Z" fill="#FF9900"/>
        <path d="M3 17H21V18H3V17Z" fill="#FF9900"/>
      </svg>
    </TechIcon>
  );

  const PostmanIcon = () => (
    <TechIcon color="#FF6C37" glowColor="#FF6C37">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" fill="#FF6C37"/>
        <path d="M12 6L16 10L12 14L8 10L12 6Z" fill="#FFF"/>
        <rect x="11" y="13" width="2" height="5" fill="#FFF"/>
        <circle cx="12" cy="8" r="1" fill="#FF6C37"/>
      </svg>
    </TechIcon>
  );

  const CIcon = () => (
    <TechIcon color="#A8B9CC" glowColor="#A8B9CC">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#A8B9CC" strokeWidth="2" fill="none"/>
        <path d="M15 9C14.5 8 13.3 7 12 7C9.8 7 8 8.8 8 11C8 13.2 9.8 15 12 15C13.3 15 14.5 14 15 13" stroke="#A8B9CC" strokeWidth="2" fill="none"/>
      </svg>
    </TechIcon>
  );

  const TechBadge = ({ name, icon }) => (
    <div className="flex flex-col items-center gap-2">
      {icon}
      <span className={`text-xs font-mono ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
        {name}
      </span>
    </div>
  );

  const SectionContainer = ({ children, id }) => (
    <section id={id} className={`rounded-2xl p-8 mb-8 border transition-colors duration-300
      ${darkMode ? 'bg-stone-900 border-stone-800' : 'bg-stone-50 border-stone-300'}`}>
      {children}
    </section>
  );

  const SectionTitle = ({ children }) => (
    <h2 className={`text-3xl font-bold mb-6 font-mono ${darkMode ? 'text-stone-100' : 'text-stone-800'}`}>
      {children}
    </h2>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 font-mono ${
      darkMode ? 'bg-stone-950 text-stone-100' : 'bg-amber-50 text-stone-900'
    }`}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
          * {
            font-family: 'JetBrains Mono', monospace;
          }
        `}
      </style>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full transition-all duration-300
          ${darkMode ? 'bg-stone-800 text-amber-400 hover:bg-stone-700' : 'bg-stone-200 text-stone-700 hover:bg-stone-300'}
          shadow-lg`}
        aria-label="Toggle dark mode"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <header className="min-h-screen flex flex-col justify-center items-center text-center mb-16">
          <div className="mb-8">
            <h1 className={`text-5xl md:text-7xl font-bold mb-4 ${
              darkMode ? 'text-stone-100' : 'text-stone-900'
            }`}>
              {typedText}
              <span className="animate-pulse">|</span>
            </h1>
            <p className={`text-lg md:text-2xl mb-6 ${
              darkMode ? 'text-stone-400' : 'text-stone-600'
            }`}>
              Information Technology Student & Tech Enthusiast
            </p>
            <div className={`flex flex-wrap justify-center gap-4 text-sm ${
              darkMode ? 'text-stone-400' : 'text-stone-600'
            }`}>
              <span className="flex items-center gap-2">
                <Mail size={16} /> zeenatkhatib7@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <Phone size={16} /> +91 8669250760
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={16} /> Mumbai
              </span>
            </div>
          </div>
        </header>

        {/* About & Skills */}
        <SectionContainer id="about">
          <SectionTitle>About Me</SectionTitle>
          <p className={`text-base md:text-lg mb-6 leading-relaxed ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
            Passionate Information Technology student at Thakur College of Engineering and Technology with a strong foundation in web development, cloud computing, and software engineering. As Executive Manager of TEDx TCET and Publications Head at ISTE-TCET, I've honed my leadership and organizational skills while managing large-scale technical events and editorial processes.
          </p>
          
          <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
            Technical Skills
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-6 mb-8">
            <TechBadge name="HTML" icon={<HTMLIcon />} />
            <TechBadge name="CSS" icon={<CSSIcon />} />
            <TechBadge name="JavaScript" icon={<JSIcon />} />
            <TechBadge name="Java" icon={<JavaIcon />} />
            <TechBadge name="C" icon={<CIcon />} />
            <TechBadge name="Python" icon={<PythonIcon />} />
            <TechBadge name="AWS" icon={<AWSIcon />} />
            <TechBadge name="Postman" icon={<PostmanIcon />} />
          </div>

          <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-stone-200' : 'text-stone-800'}`}>
            Professional Skills
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {['Leadership', 'Team Management', 'Communication', 'Documentation', 'Digital Marketing', 'MS Office & Google Suite', 'Canva'].map(skill => (
              <span key={skill} className={`px-3 py-1.5 rounded-full text-sm
                ${darkMode ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'}`}>
                {skill}
              </span>
            ))}
          </div>
        </SectionContainer>

        {/* Education */}
        <SectionContainer id="education">
          <SectionTitle>Education</SectionTitle>
          <div className="space-y-6">
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <div>
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    Bachelor of Engineering in Information Technology
                  </h3>
                  <p className={`text-sm md:text-base ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    Thakur College of Engineering and Technology, Mumbai
                  </p>
                </div>
                <span className={`text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                  2023 – Present
                </span>
              </div>
              <p className="font-bold text-green-600 dark:text-green-500">
                CGPA: 8.89
              </p>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <div>
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    Higher Secondary Certificate (HSC)
                  </h3>
                  <p className={`text-sm md:text-base ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    Chh. Shivaji College of Science, Commerce and Arts, Solapur
                  </p>
                </div>
                <span className={`text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                  February 2023
                </span>
              </div>
              <p className="font-bold text-green-600 dark:text-green-500">
                72.33%
              </p>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <div>
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    ICSE
                  </h3>
                  <p className={`text-sm md:text-base ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    St. Thomas English Medium School, Solapur
                  </p>
                </div>
                <span className={`text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                  July 2021
                </span>
              </div>
              <p className="font-bold text-green-600 dark:text-green-500">
                94.24%
              </p>
            </div>
          </div>
        </SectionContainer>

        {/* Projects */}
        <SectionContainer id="projects">
          <SectionTitle>Projects</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: 'GreenGroves',
                role: 'Frontend Developer',
                desc: 'Designed an intuitive user interface for an organic food e-commerce platform, focusing on clean aesthetics and seamless user experience.',
                tech: ['HTML', 'CSS', 'Bootstrap']
              },
              {
                title: 'Result Database for IT Department',
                role: 'Frontend Developer',
                desc: 'Developed a streamlined frontend interface for departmental result management, ensuring accessibility and ease of navigation.',
                tech: ['HTML', 'CSS']
              },
              {
                title: 'Mass Emailing Platform',
                role: 'Cloud Developer',
                desc: 'Built a scalable cloud-based email distribution system leveraging AWS services for efficient bulk communication.',
                tech: ['AWS Lambda', 'AWS S3', 'AWS SES']
              },
              {
                title: 'Text-Based Adventure Game',
                role: 'Java Developer',
                desc: 'Created an interactive narrative-driven game with branching storylines, demonstrating object-oriented programming principles.',
                tech: ['Java']
              }
            ].map((project, idx) => (
              <div key={idx} className={`p-6 rounded-xl border transition-all hover:scale-105 ${
                darkMode ? 'bg-stone-800 border-stone-700 hover:border-green-600' : 'bg-stone-100 border-stone-300 hover:border-green-600'
              }`}>
                <h3 className={`text-lg md:text-xl font-semibold mb-2 ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                  {project.title}
                </h3>
                <p className={`text-sm mb-3 text-green-600 dark:text-green-500`}>
                  {project.role}
                </p>
                <p className={`mb-3 text-sm md:text-base ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className={`text-xs px-2 py-1 rounded ${
                      darkMode ? 'bg-stone-900 text-stone-400' : 'bg-stone-200 text-stone-700'
                    }`}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionContainer>

        {/* Experience */}
        <SectionContainer id="experience">
          <SectionTitle>Leadership & Experience</SectionTitle>
          
          <div className="space-y-6">
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl">🎤</span>
                <div className="flex-1">
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    TEDx TCET - Executive Manager
                  </h3>
                  <ul className={`mt-3 space-y-2 text-sm md:text-base ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    <li>• Led two critical teams: Speaker Correspondence & Speech Curation (CC Team) and Hospitality Team</li>
                    <li>• Successfully curated a diverse panel of speakers including an army veteran, historian, AI & mental health founder, MNC executive, and social reformers</li>
                    <li>• Orchestrated seamless event logistics and speaker management for a prestigious TEDx event</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl">📚</span>
                <div className="flex-1">
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    ISTE-TCET - Publications Head
                  </h3>
                  <ul className={`mt-3 space-y-2 text-sm md:text-base ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    <li>• Conducted EWPPC under MULTICON-W (2025) for 1200+ students and managed its proceedings</li>
                    <li>• Served as Editor-in-Chief of The BYTE, 10th Volume (ES&H Department's bi-annual magazine)</li>
                    <li>• Successfully co-organized AC-STEM 7.0 and FIESTA 2025</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl">🐍</span>
                <div className="flex-1">
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    MumPy (Mumbai Python Users Group) - Volunteer
                  </h3>
                  <p className={`mt-3 text-sm md:text-base ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    Creatives & Outreach member for monthly meetups of Python developers' community, facilitating knowledge sharing and networking
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl">💼</span>
                <div className="flex-1">
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    Generation Tech Hackathon - JP Morgan Chase
                  </h3>
                  <p className={`text-sm mb-2 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>May 2025</p>
                  <p className={`text-sm md:text-base ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    Designed TREZI - A Wealth Management Tool for Layman under UN SDG 8 "Decent Work and Economic Growth"
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl">🔬</span>
                <div className="flex-1">
                  <h3 className={`text-lg md:text-xl font-semibold ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                    18th Aavishkar Research Convention 2023
                  </h3>
                  <p className={`text-sm mb-2 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>December 2023</p>
                  <p className={`text-sm md:text-base ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    Presented research paper 'Harnessing Energy from Soil' at the prestigious inter-collegiate research convention
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>

        {/* Certifications */}
        <SectionContainer id="certifications">
          <SectionTitle>Certifications</SectionTitle>
          <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
            <div className="flex items-start gap-3">
              <span className="text-3xl">📜</span>
              <div className="flex-1">
                <h3 className={`text-lg md:text-xl font-semibold mb-3 ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                  Postman API Fundamentals Student Expert
                </h3>
                <ul className={`space-y-2 text-sm md:text-base ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                  <li>• Proficient in API methods (GET, POST, PATCH, DELETE)</li>
                  <li>• Secured API requests with proper authorization techniques</li>
                  <li>• Utilized Postman variables for dynamic and efficient testing</li>
                  <li>• Managed Postman collections and workspaces effectively</li>
                  <li>• Optimized API query and path parameter usage</li>
                </ul>
              </div>
            </div>
          </div>
        </SectionContainer>

        {/* Languages & Interests */}
        <SectionContainer id="additional">
          <SectionTitle>Languages & Interests</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <h3 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {['English', 'Hindi', 'Marathi'].map(lang => (
                  <span key={lang} className={`px-3 py-1.5 rounded-full text-sm
                    ${darkMode ? 'bg-stone-900 text-stone-300' : 'bg-stone-200 text-stone-700'}`}>
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
              <h3 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-stone-100' : 'text-stone-900'}`}>
                Hobbies
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Reading', 'Running', 'Cooking'].map(hobby => (
                  <span key={hobby} className={`px-3 py-1.5 rounded-full text-sm
                    ${darkMode ? 'bg-stone-900 text-stone-300' : 'bg-stone-200 text-stone-700'}`}>
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SectionContainer>

        {/* Contact Footer */}
        <footer className={`text-center py-8 rounded-2xl border transition-colors duration-300
          ${darkMode ? 'bg-stone-900 border-stone-800' : 'bg-stone-50 border-stone-300'}`}>
          <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-stone-100' : 'text-stone-800'}`}>
            Let's Connect
          </h2>
          <p className={`mb-6 text-sm md:text-base ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology!
          </p>
          <div className="flex justify-center gap-4 flex-wrap mb-6">
            <a href="mailto:zeenatkhatib7@gmail.com" 
               className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all
                 ${darkMode ? 'bg-green-700 hover:bg-green-600 text-white' : 'bg-green-600 hover:bg-green-700 text-white'}
                 hover:scale-105`}>
              <Mail size={18} /> Email Me
            </a>
          </div>
          <div className="flex justify-center gap-6 mb-6">
            <a href="https://www.linkedin.com/in/zeenat-khatib-13375a213/" 
               target="_blank" 
               rel="noopener noreferrer"
               className={`p-3 rounded-full transition-all hover:scale-110
                 ${darkMode ? 'bg-stone-800 hover:bg-stone-700 text-stone-300' : 'bg-stone-200 hover:bg-stone-300 text-stone-700'}`}
               aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/zeenat-k-7" 
               target="_blank" 
               rel="noopener noreferrer"
               className={`p-3 rounded-full transition-all hover:scale-110
                 ${darkMode ? 'bg-stone-800 hover:bg-stone-700 text-stone-300' : 'bg-stone-200 hover:bg-stone-300 text-stone-700'}`}
               aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href="https://x.com/byZeenatK" 
               target="_blank" 
               rel="noopener noreferrer"
               className={`p-3 rounded-full transition-all hover:scale-110
                 ${darkMode ? 'bg-stone-800 hover:bg-stone-700 text-stone-300' : 'bg-stone-200 hover:bg-stone-300 text-stone-700'}`}
               aria-label="Twitter/X">
              <Twitter size={24} />
            </a>
          </div>
          <p className={`text-xs md:text-sm ${darkMode ? 'text-stone-500' : 'text-stone-500'}`}>
            © 2025 Zeenat Khatib.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;