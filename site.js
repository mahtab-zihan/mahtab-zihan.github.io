(function(){
const D=window.D,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const page=document.body.dataset.page,app=$("#app");
const NAV=[["/about/","About"],["/research/","Research"],["/publications/","Publications"],["/projects/","Projects"],["/experience/","Experience"],["/teaching/","Teaching"],["/achievements/","Achievements"],["/contact/","Contact"]];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sec=(t,body,alt)=>`<section class="${alt?"alt":""}"><div class="wrap"><h2 class="t">${t}</h2>${body}</div></section>`;
const soc=()=>`<div class="row soc">${Object.entries(D.social).map(([k,u])=>`<a href="${u}" target="_blank" rel="noopener" data-tip="${k}" aria-label="${k} (opens in new tab)">${k}</a>`).join("")}</div>`;
const tags=a=>a.map(x=>`<span class="tag">${esc(x)}</span>`).join("");
const doi=p=>p.doi?`<a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI</a>`:`<span class="meta">${p.s||""}</span>`;
const pub=p=>`<article class="card" data-s="${esc((p.t+p.a+p.v+p.tags.join(" ")).toLowerCase())}"><h3>${esc(p.t)}</h3><p class="meta">${esc(p.a)}${p.a?"<br>":""}<em>${esc(p.v)}</em>, ${p.y}</p>${tags(p.tags)}<div class="links">${doi(p)}${p.doi?`<a href="https://scholar.google.com/scholar?q=${encodeURIComponent(p.t)}" target="_blank" rel="noopener">Scholar</a>`:""}</div></article>`;
const proj=p=>`<article class="card" data-c="${p.c}" data-s="${esc((p.t+p.d+p.tech).toLowerCase())}"><h3>${esc(p.t)}</h3><p class="meta">${p.c} · ${p.y}</p><p>${esc(p.d)}</p>${tags(p.tech.split(", "))}<div class="links"><a href="https://github.com/mahtab-zihan/${p.r}" target="_blank" rel="noopener">View on GitHub →</a></div></article>`;
const exp=()=>D.exp.map((e,i)=>`<details ${i==0?"open":""}><summary>${esc(e.t)} · ${esc(e.o)}</summary><p class="meta">${e.p}</p><ul>${e.b.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></details>`).join("");
const cards=a=>`<div class="grid">${a.map(([h,t])=>`<div class="card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("")}</div>`;
const edu=()=>D.edu.map(([a,b,c])=>`<div class="card"><h3>${a}</h3><p class="meta">${c}</p><p>${b}</p></div>`).join("");
const skills=()=>`<div class="grid">${D.skills.map(([k,v])=>`<div class="card" tabindex="0" data-tip="${k}"><h3>${k}</h3><p>${v}</p></div>`).join("")}</div>`;
const contact=()=>`<form class="f" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot" action="/contact/?sent=1"><input type="hidden" name="form-name" value="contact"><p class="hide"><label>Leave blank <input name="bot"></label></p><div id="ok" class="hide card in" role="status">Thanks! Your message was sent.</div><label for="n">Name</label><input id="n" name="name" required autocomplete="name"><label for="e">Email</label><input id="e" name="email" type="email" required autocomplete="email"><label for="s">Subject</label><input id="s" name="subject" required><label for="m">Message</label><textarea id="m" name="message" rows="6" required></textarea><div class="row"><button class="btn" type="submit">Send message</button></div></form>`;
const filt=(cats,items,kind)=>`<div class="tools"><input id="q" type="search" placeholder="Search ${kind}…" aria-label="Search ${kind}">${cats?`<div class="row" style="margin:0" role="group" aria-label="Filter by category">${["All",...cats].map((c,i)=>`<button class="chip" aria-pressed="${i==0}" data-f="${c}">${c}</button>`).join("")}</div>`:""}</div><div class="grid" id="list">${items}</div><p id="none" class="hide meta">No matches.</p>`;
const P={
home:()=>`<div class="wrap hero"><div><p class="meta">Hello, I'm</p><h1>${D.name}</h1><p class="lead">${D.role}, ${D.org}. Working on efficient, explainable computer vision for medical imaging.</p><div class="row"><a class="btn" href="${D.cv}" download>Download CV</a><a class="btn o" href="/contact/">Get in touch</a></div>${soc()}</div>
<img class="av" src="/profile.jpeg" alt="Portrait of Tanvir Mahtab Zihan" width="200" height="200">
</div>
<div class="wrap"><div class="stats"><div class="stat"><b data-n="${D.pubs.length}">0</b>Publications</div><div class="stat"><b data-n="400" data-p="+">0</b>Problems solved</div><div class="stat"><b data-n="${D.proj.length}">0</b>Projects</div><div class="stat"><b data-n="4" data-p="th">0</b>Huawei ICT regional</div></div></div>`
+sec("About",`<p>${D.bio}</p><a href="/about/">More about me →</a>`)
+sec("Featured publications",`<div class="grid">${D.pubs.filter(p=>p.f).map(pub).join("")}</div><p><a href="/publications/">All publications →</a></p>`,1)
+sec("Featured projects",`<div class="grid">${D.proj.filter(p=>p.f).map(proj).join("")}</div><p><a href="/projects/">All projects →</a></p>`)
+sec("Experience",exp()+`<a href="/experience/">Full experience →</a>`,1),
about:()=>sec("About me",`<p>${D.bio}</p>${soc()}`)+sec("Education",`<div class="grid">${edu()}</div>`,1)+sec("Technical skills",skills()),
research:()=>sec("Research interests",cards(D.interests))+sec("Thesis",`<div class="card in"><h3>${D.thesis.t}</h3><p class="meta">${D.thesis.y}</p><p>${D.thesis.d}</p></div>`,1)+sec("Selected publications",`<div class="grid">${D.pubs.slice(0,3).map(pub).join("")}</div>`),
publications:()=>sec("Publications",filt(["Medical AI","Computer Vision","Data Science","Explainable AI"],D.pubs.map(pub).join(""),"publications")),
projects:()=>sec("Projects",filt(["Hardware","Web","Mobile / Java"],D.proj.map(proj).join(""),"projects")),
experience:()=>sec("Professional experience",exp())+sec("Education",`<div class="grid">${edu()}</div>`,1),
teaching:()=>sec("Teaching",`<p>Lecturer, Department of CSE, ${D.org.split(",")[0]} (Sep 2025 – present).</p>`+cards(D.teach)+`<p>I design lab exercises, assignments and assessments aligned with course objectives, and guide student projects and research.</p>`),
achievements:()=>sec("Honors & achievements",cards(D.ach))+sec("Certificates",cards(D.certs),1)+sec("Competitive programming",`<p>${D.cp}</p>`),
contact:()=>sec("Contact",`<p>For research collaborations, teaching or professional inquiries, send a message or email <a href="mailto:${D.email}">${D.email}</a>.</p>${contact()}${soc()}`)
};
const head=`<a class="skip" href="#app">Skip to content</a><div id="bar"></div><header><div class="wrap"><a class="logo" href="/">${D.name}</a><button class="ib" id="menu" aria-label="Toggle menu" aria-expanded="false">☰</button><nav aria-label="Main"><ul>${NAV.map(([h,t])=>`<li><a href="${h}"${location.pathname.replace(/\/?$/,"/")==h?' aria-current="page"':""}>${t}</a></li>`).join("")}</ul></nav><a class="btn" style="padding:6px 12px;font-size:.88rem" href="${D.cv}" download>CV</a><button class="ib" id="th" aria-label="Toggle dark mode">◐</button></div></header><main id="app-main">`;
const foot=`</main><footer><div class="wrap"><p>© ${new Date().getFullYear()} ${D.name}. <a href="${D.social.GitHub}">GitHub</a> · <a href="${D.social.LinkedIn}">LinkedIn</a> · <a href="${D.social["Google Scholar"]}">Scholar</a> · <a href="mailto:${D.email}">Email</a></p></div></footer><button class="ib" id="top" aria-label="Back to top">↑</button>`;
app.outerHTML=head+(P[page]||P.home)()+foot;
document.querySelector("main").id="app";
// theme
const root=document.documentElement,sv=()=>{try{localStorage.setItem("t",root.dataset.theme)}catch(e){}};
$("#th").onclick=()=>{root.dataset.theme=root.dataset.theme=="dark"?"light":"dark";sv()};
// menu
$("#menu").onclick=e=>{const o=$("nav").classList.toggle("open");e.target.setAttribute("aria-expanded",o)};
// scroll: progress + top
const bar=$("#bar"),top=$("#top");
addEventListener("scroll",()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+"%";top.classList.toggle("show",h.scrollTop>500)},{passive:true});
top.onclick=()=>scrollTo({top:0});
// reveal + count-up
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);
if(t.dataset.n){const n=+t.dataset.n,p=t.dataset.p||"";if(rm){t.textContent=n+p;return}let s=null;const f=ts=>{s=s||ts;const k=Math.min((ts-s)/1200,1);t.textContent=Math.round(n*k)+(k==1?p:"");if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
else{const d=t.classList.contains("card")?(+t.dataset.i||0)*70:0;setTimeout(()=>t.classList.add("in"),rm?0:d)}}),{threshold:.15});
$$("h2.t,.card,[data-n]").forEach((el,i)=>{if(el.classList.contains("card"))el.dataset.i=(i%6);io.observe(el)});
// filtering
const q=$("#q");if(q){let cat="All";const run=()=>{let n=0;$$("#list>.card").forEach(c=>{const ok=(cat=="All"||c.dataset.c==cat||c.dataset.s.includes(cat.toLowerCase()))&&c.dataset.s.includes(q.value.toLowerCase().trim());c.classList.toggle("hide",!ok);if(ok){n++;c.classList.add("in")}});$("#none").classList.toggle("hide",n>0)};
q.oninput=run;$$(".chip").forEach(b=>b.onclick=()=>{$$(".chip").forEach(x=>x.setAttribute("aria-pressed",x==b));cat=b.dataset.f;run()})}
if(/sent=1/.test(location.search)&&$("#ok"))$("#ok").classList.remove("hide");
})();
