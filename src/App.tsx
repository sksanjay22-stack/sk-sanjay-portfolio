import {useState} from 'react'
import {usePortfolioMotion} from './usePortfolioMotion'
import {Github, Linkedin, Mail, Phone, Menu, X, ArrowUpRight} from 'lucide-react'
import '@fontsource/anton/latin-400.css'
import '@fontsource-variable/outfit'
import '@fontsource-variable/space-grotesk'

const github='https://github.com/sksanjay22-stack'
const email='sanjusanjay9725@gmail.com'
const links=['Start','About','Activity','Education','Skills','Projects','Experience','Contact']
const skills=[
 ['Languages','Python, Java, JavaScript, C'],
 ['Web development','HTML, CSS, JavaScript'],
 ['Databases','SQL, PostgreSQL, Firebase, DBMS'],
 ['AI & ML','Python applications, AI and machine learning fundamentals'],
 ['Tools','Git, GitHub, VS Code, Figma'],
 ['Computer science','Data structures and algorithms, OOP, computer networks, operating systems, cloud computing']
]
function Social(){
 return <div className="social">
 <a href={github} aria-label="GitHub"><Github/></a>
 <a href="https://www.linkedin.com/in/sk-sanjay-1427aa3a7" aria-label="LinkedIn"><Linkedin/></a>
 <a href={'mailto:'+email} aria-label="Email"><Mail/></a>
 <a href="tel:+919894766146" aria-label="Phone"><Phone/></a>
 </div>
}

function Intro(){
 const letters = Array.from('Portfolio', (letter,i) => <span key={i}>{letter}</span>)
 return <header id="start"><div className="track">
 <div className="stage">
 <svg className="storm" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
   <path d="M270 -8 386 111 375 115 438 168 423 169 520 237 545 279 718 393 M438 168 478 179 500 199 546 204"/>
   <path d="M1244 910 1130 806 1135 791 1059 744 1072 739 967 670 946 628 802 510 M1059 744 994 730 976 713 931 709"/>
 </svg>
 <h1 aria-label="Portfolio">{letters}</h1>
 <svg width="0" height="0" aria-hidden="true"><defs>
 <clipPath id="portrait" clipPathUnits="objectBoundingBox">
 <path transform="scale(.001388889 .000943396) translate(-240 -540)" fillRule="evenodd" clipRule="evenodd" d="M375 1600 L376 1490 393 1310 Q403 1293 396 1236 C371 1262 353 1316 289 1313 Q246 1290 262 1226 Q260 1201 280 1170 L319 1062 344 937 Q348 919 429 895 L492 876 Q497 855 509 845 L509 826 Q479 828 470 814 L457 796 441 779 439 749 Q423 741 435 717 Q424 707 431 687 Q370 659 409 612 Q408 574 457 573 L511 562 555 565 Q593 551 610 572 L635 598 647 635 644 689 655 752 Q655 783 633 800 L644 809 674 844 Q698 837 807 863 Q828 864 855 956 L916 1080 Q942 1110 948 1194 Q938 1258 888 1245 Q845 1230 782 1177 Q775 1194 791 1210 L810 1333 810 1410 834 1520 825 1533 840 1600 Z"/>
 </clipPath></defs></svg>
 <div className="person"><img src="/sanjay.jpeg" alt="S K Sanjay"/><div className="outline" aria-hidden="true">{letters}</div></div>
 <small>AI × Software Development</small>
 <strong>S K Sanjay</strong><Social/>
 </div>
 <blockquote>I learn how <em>AI works</em> by building with <em>Python.</em></blockquote>
 <div className="cta"><h2>Let's build something<br/>incredible.</h2><a className="btn" href="#projects">View my work</a></div>
 </div></header>
}

export default function App(){
 usePortfolioMotion()
 const [open,setOpen]=useState(false)
 return <>
 <div className="progress" aria-hidden="true"/>
 <nav className={open?'open':''} onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
 {links.map(label=><a key={label} href={'#'+label.toLowerCase()} onClick={()=>setOpen(false)}>{label}</a>)}
 <a href="/resume.pdf" target="_blank" rel="noopener" onClick={()=>setOpen(false)}>Resume</a>
 <button aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </nav>
 <Intro/>
 <main>
 <section id="about"><div><h2>Hey coders...</h2>
 <p>I'm S K Sanjay, a Computer Science and Engineering student at PPG Institute of Technology in Coimbatore. I build conversational apps in Python and responsive websites with HTML, CSS and JavaScript.</p>
 <p>I enjoy explaining how AI tools work to classmates. I'd like to take that further as a campus ambassador and help students explore AI responsibly.</p>
 <em>S K Sanjay</em></div><img src="/sanjay.jpeg" alt="S K Sanjay"/></section>
 <section id="activity"><h2>GitHub Activity</h2>
 <a href={github}><img loading="lazy" src="https://ghchart.rshah.org/eb1d28/sksanjay22-stack" onError={e=>e.currentTarget.hidden=true} alt="GitHub contribution calendar"/>@sksanjay22-stack <ArrowUpRight/></a></section>
 <section id="education"><h2>Education</h2>
 <article><em>2024 – 2028</em><h3>B.E. Computer Science and Engineering</h3><p>PPG Institute of Technology, Coimbatore</p></article>
 <article><h3>Higher Secondary Education</h3><p>Government Higher Secondary School, Vagarayampalayam, Coimbatore</p></article>
 <article><h3>Matriculation</h3><p>Holy Rosary Matriculation School, Karumathampatti, Coimbatore</p></article></section>
 <section id="skills"><h2>Tech Stack</h2><div className="grid">{skills.map(([name,list])=><article key={name}><h3>{name}</h3><p>{list}</p></article>)}</div></section>
 <section id="projects"><h2>Projects</h2>
 <article><em>01 / Python</em><h3>AI Chatbot</h3><p>I built a chat interface that accepts a message and generates a response. Writing the input and output logic helped me understand how an application exchanges information with an AI model.</p></article>
 <article><em>02 / HTML, CSS, JavaScript</em><h3>Personal Portfolio</h3><p>I built responsive pages to practice structuring content and keeping text readable across screen sizes. I used GitHub to track revisions and share my work with classmates.</p><a href={github}>Visit GitHub <ArrowUpRight/></a></article></section>
 <section id="experience"><h2>Experience</h2><article><em>Livewire Institution</em><h3>AI Powered Python Intern</h3><p>I worked through AI assignments in Python, debugging each solution and revising the code to make it easier to read.</p></article></section>
 <section id="contact"><aside>Coimbatore, Tamil Nadu, India <a href="#start">Back to top ↑</a></aside><h2>Start a Project</h2>
 <a className="btn" href={'mailto:'+email}>{email}</a><p><a href="tel:+919894766146">+91 98947 66146</a></p><Social/><a href="/resume.pdf" download="SK Sanjay Resume.pdf">Download résumé ↓</a></section>
 </main></>
}


