import { useState } from 'react'
import './App.css'
import data from './assets/data/data'
import dataProjects from './assets/data/projects'
import starSvg from './assets/img/star.svg'
import chatSvg from './assets/img/chat.svg'
import meJpg from './assets/img/me.jpg'
function App() {
  const [chatVisible, setChatVisible] = useState(false);
  const [messages, setMessages] = useState([]);
  const [timeStamps, setTimeStamps] = useState([]);

  const handleNewMessage = (message) => {
    if (messages.length > 2) {
      setMessages(() => messages.slice(-2));
      setTimeStamps(() => timeStamps.slice(-2));
    }
    setMessages((oldMessages) => [...oldMessages, message]);
    setTimeStamps((oldTimes) => [...oldTimes, new Date().toString().split(' ')[4].slice(0, 5)])
    setChatVisible(true);

    return;
  }

  const pagination = (projects) => {
    let pages = []
    for (let i = 0; i < dataProjects().length; i += 6) {
      pages.push(projects.slice(i, i + 6))
    }

    return pages;
  }

  return (
    <main>
      <section className="info">
        <img src={meJpg} className="me" />
        <span>Hi my name is <strong>Omar Rouzi</strong> and, I'm a <strong>Software Engineer</strong></span>
      </section>

      <section className="quals">
        <div className="qual-box edu">
          <span className="qual-title">Education</span>
          <span className="edu-desc">
            <div className="qual-info">
              <span>Umm Al-Qura University (UQU)</span>
              <span className="sub-title">Bachelor of Software Enginnering<br></br>Fresh Grad - June 2026</span>
            </div>
            <span className="gpa">GPA 3.88 / 4.00</span>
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
      </section>

      <section className="projects-section">
        <div className="prj-title">
          <span className="title">Projects</span>
          <hr className="prj" />
        </div>



        <div className="project-pages">
          {pagination(dataProjects()).map((page, pageIndex) => (
            <div key={pageIndex} className="projects">
              {page.map((project, index) => (
                <div key={index} className="project">
                  <span className="title">{project.title}</span>
                  <div className="score" onClick={() => (handleNewMessage(project.note))}><img src={starSvg} alt="Rating Star" width={20} />{project.score}</div>
                  <img src={project.img} alt="" height={250} width={450} />
                  <span className="desc">{project.desc}</span>
                  <div className="ts-stack">
                    {data(project.tech_stack).map((techItem, index) => (<div key={index} className="ts-item"><img src={techItem.img} width={"18px"}></img>{techItem.name}</div>))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

      </section>

      <div className="chat" >
        <div className={`chat-box ${(chatVisible) ? 'visible' : ''}`} >
          <div className="user">
            <img src={meJpg} alt="" />
            <span>Omar Rouzi</span>
          </div>
          <div className="messages">{messages.map((content, index) => (<div key={index} className="message"><span>{content}</span><br /><span className="sub-title">{timeStamps[index]}</span></div>))}</div>
        </div>
        <img src={chatSvg} alt="" width={70} onClick={() => (setChatVisible(!chatVisible))} />
      </div>
    </main>
  )
}

export default App
