import './App.css'
import data from './assets/data/data'

function App() {
  return (
    <main>
      <section className="info">
        <span>Hi my name is <strong>Omar Rouzi</strong> and, I'm a <strong>Software Engineer</strong></span>
      </section>

      <section className="quals">
        <div className="quals-col">
          <div className="qual-box edu">
            <span className="qual-title">Education</span>
            <span className="qual-desc">
              <div className="qual-info">
                <span>Umm Al-Qura University (UQU)</span>
                <span className="sub-title">Bachelor of Software Enginnering<br></br>Fresh Grad - June 2026</span>
              </div>
              <span><strong>GPA 3.88 / 4.00</strong></span>
            </span>
          </div>

          <div className="qual-box tech">
            <span className="qual-title">Tech Stack</span>
            <span className="qual-desc">
              <div className="ts-stack">
                {data().map((techItem, index) => (<div key={index} className="ts-item"><img src={techItem.img} width={"18px"}></img>{techItem.name}</div>))}
              </div>
              <div className="exp-date">
                <span>Most Exp</span>
                <hr className="vr"></hr>
                <span>Least Exp</span>
              </div>
            </span>
          </div>
        </div>

        <div className="quals-col">
          <div className="qual-box exp">
            <span className="qual-title">Experience</span>
            <span className="qual-desc">
              <div className="qual-info">
                <span>King Abdullah Medical City (KAMC)</span>
                <span className="sub-title">Full-Stack Developer Intern</span>
                <ul>
                  <li>Led development of two full stack application.</li>
                  <li>Automated daily attendance system.</li>
                  <li>Built Organ donation platform.</li>
                </ul>
                <div className="ts-stack">
                  {data(['ci', 'php', 'mysql', 'html', 'css', 'js']).map((techItem, index) => (<div key={index} className="ts-item"><img src={techItem.img} width={"18px"}></img>{techItem.name}</div>))}
                </div>
              </div>
              <div className="exp-date">
                <span>Dec 2025</span>
                <hr className="vr"></hr>
                <span>June 2025</span>
              </div>
            </span>
          </div>

          <div className="qual-box lang">
            <span className="qual-title">Languages</span>
            <div className="qual-desc">
              <ul className='ul-sideways'>
                <li>Arabic | Native</li>
                <li>English | Proficient</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="prj-title">
          <span className="title">Projects</span>
          <hr className="prj" />
        </div>
      </section>
    </main>
  )
}

export default App
