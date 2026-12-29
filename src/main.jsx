import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const profiles = [
  ['GitHub', 'https://github.com/ShivaBuilds11'],
  ['LeetCode', 'https://leetcode.com/u/ShivaKrishna11/'],
  ['CodeChef', 'https://www.codechef.com/users/shiva_krish1'],
  ['LinkedIn', 'https://www.linkedin.com/in/shiva-krishna-rupani-6bb524459']
];

function App() {
  return <div>
    <header className="nav">
      <a className="brand" href="#home">RS<span>.</span></a>
      <nav><a href="#about">About</a><a href="#education">Education</a><a href="#skills">Skills</a><a href="#profiles">Profiles</a><a href="#contact">Contact</a></nav>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="monogram">RS</div>
        <p className="eyebrow">ASPIRING SOFTWARE ENGINEER</p>
        <h1>Rupani <span>Shivakrishna</span></h1>
        <h2>Building ideas into reality through code<span className="cursor">_</span></h2>
        <p className="intro">Computer Science and Engineering undergraduate at CMR Institute of Technology.</p>
        <div className="actions"><a className="button light" href="mailto:rupanishivakrishna@gmail.com">Get in touch</a><a className="button outline" href="/Rupani_Shivakrishna_Resume.pdf" download>Download Resume</a></div>
      </section>
      <section id="about" className="section">
        <p className="eyebrow">INTRODUCTION</p><h2>About <span>Me</span></h2>
        <p>I am a Computer Science and Engineering undergraduate with an interest in software development. I enjoy learning programming concepts and working toward my goal of becoming a Software Engineer.</p>
      </section>
      <section id="education" className="section">
        <p className="eyebrow">ACADEMIC BACKGROUND</p><h2>Education</h2>
        <div className="panel"><h3>B.Tech – Computer Science and Engineering</h3><p>CMR Institute of Technology (CMRIT)</p><p>2nd Year · 4th Semester</p><p>Expected Graduation: 2029</p></div>
      </section>
      <section id="skills" className="section">
        <p className="eyebrow">WHAT I WORK WITH</p><h2>Technical <span>Skills</span></h2>
        <div className="skills"><div className="panel">Python</div><div className="panel">Java</div><div className="panel">C</div><div className="panel">Data Structures and Algorithms</div><div className="panel">DBMS</div></div>
      </section>
      <section id="profiles" className="section">
        <p className="eyebrow">FIND ME ONLINE</p><h2>Coding <span>Profiles</span></h2>
        <div className="profiles">{profiles.map(([name,url]) => <a className="panel profile" href={url} target="_blank" rel="noreferrer" key={name}>{name}<span>↗</span></a>)}</div>
      </section>
      <section id="contact" className="section contact">
        <p className="eyebrow">LET'S CONNECT</p><h2>Contact <span>Me</span></h2>
        <p>Have an opportunity or want to connect? Feel free to reach out.</p>
        <a className="button light" href="mailto:rupanishivakrishna@gmail.com">rupanishivakrishna@gmail.com</a>
        <p className="phone">8374592829</p>
      </section>
    </main>
    <footer>Designed &amp; Developed by Rupani Shivakrishna</footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App />);
