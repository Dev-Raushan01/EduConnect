
import { useState } from 'react'
import {
  GraduationCap, ArrowRight, Menu, X, BookOpen,
  CalendarCheck, BarChart3, Bell, ShieldCheck,
  Users, Clock3, CheckCircle2, Sparkles
} from 'lucide-react'
import './App.css'

const features = [
  {
    icon: BookOpen,
    title: 'Course Management',
    description: 'Access course materials, subjects and learning resources from one place.'
  },
  {
    icon: CalendarCheck,
    title: 'Attendance Tracking',
    description: 'Track your daily attendance and stay updated with your academic progress.'
  },
  {
    icon: BarChart3,
    title: 'Academic Results',
    description: 'View marks, grades and performance reports whenever you need them.'
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Never miss important announcements, events and college updates.'
  },
  {
    icon: Users,
    title: 'Student Community',
    description: 'Stay connected with students, teachers and your academic community.'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Platform',
    description: 'Your academic information stays protected with secure access.'
  }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#" className="brand" onClick={closeMenu}>
          <span className="brand-icon"><GraduationCap size={25} /></span>
          <span>Edu<span className="brand-highlight">Connect</span></span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#login" className="nav-login" onClick={closeMenu}>Login</a>
          <a href="#login" className="nav-register" onClick={closeMenu}>
            Get Started <ArrowRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="hero-tag">
              <Sparkles size={15} />
              Your Campus, Connected
            </div>

            <h1>
              Your Academic Journey,
              <span> All in One Place.</span>
            </h1>

            <p className="hero-description">
              Welcome to EduConnect, a smarter way to manage your
              academic life. Access courses, track attendance,
              check results and stay connected with your campus.
            </p>

            <div className="hero-actions">
              <a href="#login" className="primary-btn">
                Explore Portal <ArrowRight size={18} />
              </a>
              <a href="#features" className="secondary-btn">
                Discover Features
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icons">
                <span>🎓</span>
                <span>📚</span>
                <span>💻</span>
              </div>
              <p>One platform. Endless possibilities.</p>
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="hero-visual">
            <div className="dashboard-preview">
              <div className="preview-topbar">
                <div className="preview-logo">
                  <GraduationCap size={19} /> EduConnect
                </div>
                <div className="preview-avatar">S</div>
              </div>

              <div className="preview-body">
                <div className="preview-sidebar">
                  <span className="sidebar-active">▦</span>
                  <span>▤</span>
                  <span>▣</span>
                  <span>▥</span>
                  <span>⚙</span>
                </div>

                <div className="preview-main">
                  <div className="preview-heading">
                    <div>
                      <small>STUDENT PORTAL</small>
                      <h3>Welcome Back! 👋</h3>
                      <p>Here's your academic overview.</p>
                    </div>
                  </div>

                  <div className="preview-stats">
                    <div className="preview-card">
                      <span>Attendance</span>
                      <strong>92%</strong>
                      <small className="green-text">On track</small>
                    </div>
                    <div className="preview-card">
                      <span>Courses</span>
                      <strong>06</strong>
                      <small>Enrolled</small>
                    </div>
                  </div>

                  <div className="preview-bottom">
                    <div className="progress-card">
                      <h4>Academic Progress</h4>
                      <div className="progress-circle">
                        <div>
                          <strong>85%</strong>
                          <small>Completed</small>
                        </div>
                      </div>
                    </div>
                    <div className="activity-card">
                      <h4>Recent Activity</h4>
                      <p><CheckCircle2 size={13}/> Course updated</p>
                      <p><Bell size={13}/> New announcement</p>
                      <p><CalendarCheck size={13}/> Attendance marked</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-card floating-one">
              <span className="floating-icon"><BarChart3 /></span>
              <div><strong>85% Progress</strong><small>Great performance!</small></div>
            </div>

            <div className="floating-card floating-two">
              <span className="floating-icon orange"><CheckCircle2 /></span>
              <div><strong>Stay Organized</strong><small>Your campus, simplified</small></div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats-section">
          <div className="stat-item">
            <strong>01</strong>
            <span>Unified Platform</span>
          </div>
          <div className="stat-item">
            <strong>24/7</strong>
            <span>Portal Access</span>
          </div>
          <div className="stat-item">
            <strong>100%</strong>
            <span>Academic Overview</span>
          </div>
          <div className="stat-item">
            <strong>Easy</strong>
            <span>Student Experience</span>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">OUR FEATURES</span>
            <h2>Everything You Need to <span>Succeed</span></h2>
            <p>
              All your academic tools in one simple and powerful platform.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div className="feature-card" key={feature.title}>
                  <div className={`feature-icon icon-${index}`}>
                    <Icon size={25} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#login">Learn more <ArrowRight size={15}/></a>
                </div>
              )
            })}
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="about-visual">
            <div className="about-card">
              <div className="about-icon"><GraduationCap size={38}/></div>
              <h3>Learn. Grow. Achieve.</h3>
              <p>Make your academic journey simpler and smarter.</p>
              <div className="about-checks">
                <span><CheckCircle2/> Easy access to information</span>
                <span><CheckCircle2/> Better academic management</span>
                <span><CheckCircle2/> Connected campus experience</span>
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="section-label">WHY EDUCONNECT?</span>
            <h2>Making Student Life <span>Smarter & Simpler</span></h2>
            <p>
              EduConnect brings students and academic information
              together in a single digital space. Spend less time
              managing information and more time focusing on your goals.
            </p>
            <a href="#login" className="primary-btn">
              Get Started <ArrowRight size={18}/>
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section" id="contact">
          <div className="cta-content">
            <span>YOUR JOURNEY STARTS HERE</span>
            <h2>Ready to Transform Your Campus Experience?</h2>
            <p>Discover a smarter way to stay connected with your academics.</p>
            <a href="#login" className="cta-btn">
              Access Student Portal <ArrowRight size={18}/>
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#" className="brand footer-brand">
            <span className="brand-icon"><GraduationCap size={25}/></span>
            <span>Edu<span className="brand-highlight">Connect</span></span>
          </a>
          <p>Your academic life, connected in one place.</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 EduConnect. All rights reserved.</span>
          <span>Built for a smarter campus experience.</span>
        </div>
      </footer>

    </div>
  )
}

export default App
