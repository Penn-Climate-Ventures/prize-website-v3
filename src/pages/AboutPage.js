import React from 'react';
import Navbar from '../components/NavBar';
import Footer from '../components/Footer';
import './AboutPage.css';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div>
      <Navbar />
      <header className="hero-section about-hero">
        <img
          src={`${process.env.PUBLIC_URL}/penn-campus.png`}
          alt="PRIZE Committee"
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="title">About Us</h1>
          <p className="subheading">Learn more about our mission and impact</p>
        </div>
      </header>

      <main className="main-content">
        <section className="section">
          <div className="content">
            <h2 className="heading">About Us</h2>
            <p>
              The UPenn Ecoventure Challenge is an annual international climate startup competition.
            </p>
            <p>
              The UPenn EcoVenture Challenge is not like any other competition—it is a collaborative business pitch with real feedback from professional judges and industry experts. As the premier international climate startup challenge, this initiative empowers high school, undergraduate, and master's students to transform groundbreaking ideas into tangible solutions for the world's most urgent environmental crises.
            </p>
            <p>
              Each year, teams of 1-5 work together to create a business climate pitch. Whether that looks like proposing next-generation green technologies, policy-driven initiatives, or community-driven programs, participants innovate and drive forward what's possible. While physical products are encouraged, projects can take the form of digital platforms/software, advocacy campaigns, or community service organizing—all with the goal of tackling today's climate crisis.
            </p>
            <p>
              Through this rigorous, high-impact competition, teams receive expert mentorship, refine their pitches, and present their solutions in front of environmental professors, industry partners, and climate experts. Whether you're expanding upon a previous startup or coming up with a new idea, participants gain invaluable experience in the art of business pitching, problem-solving, and execution.
            </p>
            <p>
              The challenge is more than a chance to win a cash prize—it is an opportunity to hone your skills and gain real-world experience. If you are ready to drive real change and are interested in environmental business, the EcoVenture Challenge is your platform to make an impact.
            </p>
          </div>
        </section>

        <section className="section">
          <hr />
        </section>

        <section className="section">
          <div className="content">
            <h2 className="heading">2026 Winners</h2>
            <div className="winners-container">
              <div className="winner-card">
                <h3 className="winner-name">StreamSenze</h3>
                <h3 className="winner-category">High School Winner</h3>
                <p><strong>Summary:</strong><br />
                StreamSenze is an AI-driven watershed intelligence platform utilizing a distributed network of low-cost, solar-powered sensor nodes to continuously monitor water quality and ecosystem health.</p>
                <p><strong>Future Plans:</strong><br />
                With EcoVenture funding, StreamSenze plans to enhance the development of the model, and build a working prototype.</p>
              </div>
              <div className="winner-card">
                <h3 className="winner-name">Trovador</h3>
                <h3 className="winner-category">University Winner</h3>
                <p><strong>Summary:</strong><br />
                Trovador is developing the first robots in the world that can plant trees in remote and steep terrains, to enable large scale and more efficient reforestation.</p>
                <p><strong>Future Plans:</strong><br />
                With EcoVenture funding, Trovador was able to prototype the third version of their robot, TR-03, which is launching in November of 2026.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <hr />
        </section>

        <section className="section">
          <div className="content">
            <h2 className="heading">2026 Judges</h2>
            <p>Thank you to our 2026 judges for lending their time and expertise to the competition.</p>
            <ul className="judges-grid">
              <li><strong>Haley Collins</strong><span className="judge-school">Cornell University</span></li>
              <li><strong>Lena Easton-Calabria</strong><span className="judge-school">University of Oxford</span></li>
              <li><strong>Srisivaram Krishnasamy</strong><span className="judge-school">Columbia University</span></li>
              <li><strong>Megan Siyi Liu</strong><span className="judge-school">University of Oxford</span></li>
              <li><strong>Usman Jahun</strong><span className="judge-school">Imperial College London</span></li>
              <li><strong>Julia Campbell</strong><span className="judge-school">University of Michigan</span></li>
              <li><strong>Anar Amarjargal</strong><span className="judge-school">Columbia University</span></li>
              <li><strong>Husel Husile</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Evelyn Gordi</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Mel Morgan</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Nabila Safitri</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Yutong Du</strong></li>
              <li><strong>Zainab Melisa Sesay</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Christina Torres</strong><span className="judge-school">Teachers College, Columbia University</span></li>
              <li><strong>Brandon Licata</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Emma Grace Cromwell</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Xuan Liu</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Vicky Tang</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Tai Schroeder</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>William Crawford</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Simone Cavalcante</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Aditya Kohli</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Sethu Lakshmi V G</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Rita Wu</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Sanyukta Singh</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Denise Anderson</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Rishabh Surendran</strong><span className="judge-school">Cornell Tech</span></li>
              <li><strong>Vincent Bio Bediako</strong><span className="judge-school">University of Pennsylvania</span></li>
              <li><strong>Jung-Hoon Cho</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>Laxman Kafle</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>Gabriel Gadsden</strong><span className="judge-school">Yale University</span></li>
              <li><strong>Farzaneh Shabani</strong><span className="judge-school">University of California, Los Angeles</span></li>
              <li><strong>Riqi Zhang</strong><span className="judge-school">Imperial College London</span></li>
              <li><strong>Muhammad Ilham Widiyantoko</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>ChenAn Shen</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>Simone Peter</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>Meiqi Li</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>In Him Lee</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>Bibek Shrestha</strong><span className="judge-school">Yale University</span></li>
              <li><strong>Al Lim</strong><span className="judge-school">Yale University</span></li>
              <li><strong>Angie Hyunji Moon</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>Katherine Bennett</strong><span className="judge-school">Johns Hopkins University</span></li>
              <li><strong>Valena McEwen</strong><span className="judge-school">Yale University</span></li>
              <li><strong>Yara Alsinan</strong><span className="judge-school">Massachusetts Institute of Technology</span></li>
              <li><strong>Georgia Ray</strong><span className="judge-school">Imperial College London</span></li>
            </ul>
          </div>
        </section>

        <section className="section">
          <hr />
        </section>

        <section className="section">
          <div className="content">
            <h2 className="heading">2025 Winners</h2>
            <div className="winners-container">
              <div className="winner-card">
                <img
                  src={`${process.env.PUBLIC_URL}/fireflight.png`}
                  alt="Fire Flight logo"
                  className="winner-logo"
                />
                <h3 className="winner-category">High School Winner</h3>
                <p><strong>Summary:</strong><br />
                Fire Flight is developing an AI-powered drone system equipped with thermal and infrared imaging to identify dry, high-risk areas across Oklahoma's landscapes.</p>
                <p><strong>Future Plans:</strong><br />
                With EcoVenture funding, Fire Flight will enhance AI development, upgrade drone sensors, and build a working prototype.</p>
              </div>
              <div className="winner-card">
                <img
                  src={`${process.env.PUBLIC_URL}/cleancrop.png`}
                  alt="Clean Crop logo"
                  className="winner-logo"
                />
                <h3 className="winner-category">University Winner</h3>
                <p><strong>Summary:</strong><br />
                Clean Crop empowers smallholder rice farmers in India to adopt water-efficient, low-emission practices by providing training, financing, and market access through a mobile platform.</p>
                <p><strong>Future Plans:</strong><br />
                With EcoVenture funding, Clean Crop will launch pilot studies in northern India to validate its model.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <hr />
        </section>

        <section className="section">
          <div className="content">
            <h2 className="heading">Our Team</h2>
            <br />
            <img
                src={`${process.env.PUBLIC_URL}/prize-committee-2026.jpg`}
                alt="PRIZE Committee"
                className="team-photo"
            />
            <p>
              Founded in 2021, Penn Climate Ventures (PCV) is a thriving student-led organization at the University of Pennsylvania dedicated to developing real-world environmental solutions. With over 300 undergraduate and graduate students spanning the Wharton School, the School of Engineering and Applied Science, and the School of Arts and Sciences, PCV brings together diverse expertise to tackle critical sustainability challenges. Through collaborations with consulting firms, policy organizations, and community initiatives, PCV works to translate research and ideas into tangible impact. However, PCV's mission felt incomplete without broader outreach to high schools and other universities.
            </p>
            <p>
              To bridge this gap, the PCV team launched the Penn EcoVenture Challenge, a high-impact competition designed to empower students to develop innovative climate solutions. Each year, hundreds of high school and university students from around the world participate, presenting their ideas in rigorous rounds of evaluation by PhD students, environmental professors, and leading industry experts. The competition provides a platform for students to refine their projects, gain expert feedback, and connect with a network of sustainability professionals.
            </p>
            <p>
              Unlike traditional business competitions, EcoVenture emphasizes feasibility, sustainability, and long-term environmental impact. The challenge is open to students at any stage—whether they have a fully developed startup or just an initial idea. Either way, the PCV team encourages you to take a bold step forward and compete. Teams receive mentorship and the opportunity to secure funding, ensuring that financial constraints do not hinder promising solutions.
            </p>
            <p>
              As students committed to advancing environmental solutions, the PCV team wants to support participants both educationally and financially. The Penn EcoVenture Challenge is not just a competition—it is a launchpad for the next generation of climate entrepreneurs, equipping you with the resources and connections to turn their ideas into real change.
            </p>
            <Link
              to="/get-involved"
              className="cta-button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Get Involved
            </Link>
            <br /><br />
          </div>
        </section>
      </main>


      <Footer />
    </div>
  );
};

export default AboutPage;