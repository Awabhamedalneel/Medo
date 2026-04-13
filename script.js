/* ═══════════════════════════════════════════
   PRELOADER
═══════════════════════════════════════════ */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 2000);
});

/* ═══════════════════════════════════════════
   CUSTOM CURSOR (desktop only)
═══════════════════════════════════════════ */
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

if (window.innerWidth > 1024) {
    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (cursorDot) {
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        }
    });

    (function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        if (cursorRing) {
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
        }
        requestAnimationFrame(animateRing);
    })();

    // Hover effect on interactive elements
    document.querySelectorAll('a, button, .photo-frame, .skill-card, .exp-card, .cert-card, .contact-link').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorDot) cursorDot.classList.add('hover');
            if (cursorRing) cursorRing.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            if (cursorDot) cursorDot.classList.remove('hover');
            if (cursorRing) cursorRing.classList.remove('hover');
        });
    });
}

/* ═══════════════════════════════════════════
   ANIMATED PARTICLE CANVAS
═══════════════════════════════════════════ */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H;
const particles = [];
const PARTICLE_COUNT = 65;

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor(randomY) {
        this.reset();
        if (randomY) this.y = Math.random() * H;
    }

    reset() {
        this.x = Math.random() * W;
        this.y = -20;
        this.size = Math.random() * 2.8 + 0.6;
        this.speedY = Math.random() * 0.35 + 0.08;
        this.speedX = (Math.random() - 0.5) * 0.25;
        this.opacity = Math.random() * 0.12 + 0.02;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.006;
        this.wobble = Math.random() * 0.015 + 0.005;
        // Alternate between gold and green
        this.color = Math.random() > 0.7 ? 'rgba(201,168,76,' : 'rgba(90,171,114,';
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * this.wobble) * 0.2;
        this.angle += this.spin;

        // Mouse interaction
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
            const force = (120 - dist) / 120 * 0.3;
            this.x += (dx / dist) * force;
            this.y += (dy / dist) * force;
        }

        if (this.y > H + 20) this.reset();
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle(true));
}

(function animateParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
})();

/* ═══════════════════════════════════════════
   SCROLL PROGRESS BAR
═══════════════════════════════════════════ */
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (scrollProgress) scrollProgress.style.width = progress + '%';
});

/* ═══════════════════════════════════════════
   NAV SCROLL EFFECT
═══════════════════════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ═══════════════════════════════════════════
   MOBILE MENU
═══════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('open');
        document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* ═══════════════════════════════════════════
   BACK TO TOP BUTTON
═══════════════════════════════════════════ */
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
});
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ═══════════════════════════════════════════
   SCROLL REVEAL (IntersectionObserver)
═══════════════════════════════════════════ */
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = +entry.target.dataset.delay || 0;
            setTimeout(() => entry.target.classList.add('visible'), delay);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .stat-item, .exp-card, .skill-card, .cert-card').forEach((el, i) => {
    el.dataset.delay = (i % 6) * 100;
    revealObserver.observe(el);
});

/* ═══════════════════════════════════════════
   STAT COUNT-UP ANIMATION
═══════════════════════════════════════════ */
const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = +el.dataset.count;
            let current = 0;
            const step = target / 45;
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = Math.floor(current) + '+';
            }, 35);
            countObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

/* ═══════════════════════════════════════════
   ACTIVE NAV LINK HIGHLIGHTING
═══════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 200;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector('.nav-links a[href="#' + id + '"]');
        if (link) {
            if (scrollPos >= top && scrollPos < top + height) {
                link.style.color = 'var(--gold)';
            } else {
                link.style.color = '';
            }
        }
    });
});

/* ═══════════════════════════════════════════
   DOWNLOAD CV
═══════════════════════════════════════════ */
function downloadCV() {
    const cvHTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"/>
<title>CV - Ahmed Hamdalneel Mohamed Ahmed</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'DM Sans',sans-serif;color:#1a1a1a;background:#fff;font-size:10.5pt;line-height:1.6;padding:38px 48px}
.hdr{border-bottom:2.5px solid #1a4a2e;padding-bottom:18px;margin-bottom:22px;display:flex;justify-content:space-between;align-items:flex-end}
.name{font-family:'Cormorant Garamond',serif;font-size:28pt;font-weight:300;color:#0b2818;line-height:1.1}
.name em{font-style:italic;color:#1a4a2e}
.ttl{font-size:9pt;letter-spacing:.12em;text-transform:uppercase;color:#5aab72;margin-top:4px}
.cblk{text-align:right;font-size:9pt;color:#444;line-height:1.9}
h2{font-family:'Cormorant Garamond',serif;font-size:13.5pt;font-weight:600;color:#1a4a2e;letter-spacing:.05em;text-transform:uppercase;border-bottom:1px solid #c9a84c;padding-bottom:4px;margin:20px 0 11px}
.obj{font-size:10pt;color:#333;font-weight:300;line-height:1.8;margin-bottom:20px}
.eb{margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid #f0ebe0}
.eb:last-child{border-bottom:none}
.eh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:3px}
.co{font-weight:500;color:#0b2818;font-size:10.5pt}
.pr{font-size:9pt;color:#888;letter-spacing:.05em}
.rl{font-size:8.5pt;color:#5aab72;letter-spacing:.09em;text-transform:uppercase;margin-bottom:6px}
.sm{font-size:9.5pt;color:#444;font-weight:300;line-height:1.75;margin-bottom:8px;font-style:italic}
ul{padding-left:14px}
.li{margin-bottom:3px;font-size:9.5pt;font-weight:300;color:#333}
.ach{padding:7px 12px;background:#faf7f0;border-left:2px solid #c9a84c;margin-bottom:9px;font-size:9.5pt;color:#333;font-weight:300}
.ach strong{color:#0b2818;font-weight:500}
.tgs{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}
.tg{font-size:7.5pt;padding:2px 7px;border:1px solid #c9a84c;color:#999}
.two{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.sg h4{font-size:9pt;font-weight:500;color:#1a4a2e;margin-bottom:4px;text-transform:uppercase;letter-spacing:.08em}
.sl{font-size:9pt;font-weight:300;color:#555;line-height:1.85}
.ci{margin-bottom:9px}
.ci strong{display:block;font-size:10pt;font-weight:500;color:#0b2818}
.ci span{font-size:9pt;color:#777}
.pd{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:7px}
.pi{font-size:9pt}
.pi strong{color:#1a4a2e;display:block;font-size:8pt;text-transform:uppercase;letter-spacing:.08em}
.ft{margin-top:28px;text-align:center;font-size:8pt;color:#bbb;border-top:1px solid #eee;padding-top:11px}
@media print{body{padding:28px 36px}}
</style></head><body>
<div class="hdr"><div>
  <div class="name">Ahmed <em>Hamdalneel</em><br/>Mohamed Ahmed</div>
  <div class="ttl">Agronomist &amp; Agricultural Engineer</div>
</div>
<div class="cblk">Ahmedhamdalneel80@gmail.com<br/>+974 66914384<br/>Madinat Alshamal, Qatar<br/>Sudanese National</div></div>
<h2>Objective</h2>
<p class="obj">Dedicated Agronomist with extensive experience in vegetable farming, greenhouse management, and agricultural production. Adept at designing irrigation and agricultural systems, overseeing diverse crop plantations, and implementing marketing strategies for agricultural products. Seeking to leverage expertise in a progressive agribusiness environment, particularly in the Gulf region.</p>
<h2>Professional Experience</h2>
<div class="eb">
<div class="eh"><span class="co">Al Ghazal Farm — Qatar</span><span class="pr">January 2025 - Present</span></div>
<div class="rl">Site Engineer</div>
<p class="sm">Leads all operations at a multi-crop facility in Qatar.</p>
<div class="ach">Designed and implemented a <strong>comprehensive irrigation master plan</strong> integrating drip and micro-spray systems.</div>
<ul>
<li class="li">Oversee full farm operations: strategy, resource allocation, and production scheduling</li>
<li class="li">Supervise end-to-end greenhouse lifecycle</li>
<li class="li">Engineer and optimise irrigation and fertigation system layouts</li>
<li class="li">Manage a diverse crop portfolio: fruit trees, date palms, and vegetables</li>
<li class="li">Lead IPM programmes reducing chemical inputs</li>
<li class="li">Coordinate and mentor field teams</li>
</ul></div>
<div class="eb">
<div class="eh"><span class="co">ABK for Special Projects — Qatar</span><span class="pr">March 2021 - December 2025</span></div>
<div class="rl">Agricultural Engineer | Production &amp; Marketing</div>
<p class="sm">Dual-function role bridging technical greenhouse production and commercial agribusiness operations.</p>
<div class="ach">Developed <strong>sustainable agricultural planning strategies</strong> boosting seasonal output reliability.</div>
<ul>
<li class="li">Supervised controlled-environment greenhouse production</li>
<li class="li">Monitored microclimate parameters for peak growth</li>
<li class="li">Created seasonal crop rotation plans</li>
<li class="li">Directed product marketing and branding</li>
<li class="li">Coordinated fresh-produce logistics and supply chain</li>
</ul></div>
<div class="eb">
<div class="eh"><span class="co">Mashatel Gulf Agricultural Co. — Sudan</span><span class="pr">Post-Graduation - 2021</span></div>
<div class="rl">Agricultural Technician</div>
<ul>
<li class="li">Managed full-cycle vegetable farm operations</li>
<li class="li">Designed and installed drip irrigation systems</li>
<li class="li">Conducted soil health assessments</li>
<li class="li">Applied precision fertilisation programmes</li>
</ul></div>
<div class="eb">
<div class="eh"><span class="co">Al-Zohar Company — Sudan</span><span class="pr">2016 - Early Career</span></div>
<div class="rl">Agricultural Specialist</div>
<ul>
<li class="li">Conducted applied research on vegetable yields</li>
<li class="li">Trialled new crop varieties</li>
<li class="li">Managed product distribution</li>
</ul></div>
<h2>Education</h2>
<div class="eb" style="border:none">
<div class="eh"><span class="co">Sennar University — Sudan</span><span class="pr">2011 - 2016</span></div>
<div class="rl">B.Sc. Agricultural Engineering</div>
</div>
<div class="two"><div>
<h2>Technical Skills</h2>
<div class="sg" style="margin-bottom:10px"><h4>Agronomy &amp; Production</h4><div class="sl">Greenhouse Farming, Vegetable Production, Hydroponics, Drip Irrigation, Fertigation, Soil Science, IPM, Crop Planning</div></div>
<div class="sg" style="margin-bottom:10px"><h4>Software</h4><div class="sl">Microsoft Excel, ERP Systems, Agricultural Data Analysis</div></div>
<div class="sg"><h4>Languages</h4><div class="sl">Arabic (Native), English (Intermediate)</div></div>
</div><div>
<h2>Certifications</h2>
<div class="ci"><strong>Greenhouse Agriculture Operations Training</strong><span>Sudan</span></div>
<div class="ci"><strong>Advanced Irrigation &amp; Hydroponic Systems Course</strong><span>Sudan</span></div>
<div class="ci"><strong>Valid Qatar / GCC Driving License</strong><span>Active</span></div>
<h2 style="margin-top:14px">Personal Details</h2>
<div class="pd">
<div class="pi"><strong>DOB</strong>01 Jan 1993</div>
<div class="pi"><strong>Nationality</strong>Sudanese</div>
<div class="pi"><strong>Status</strong>Single</div>
<div class="pi"><strong>Gender</strong>Male</div>
<div class="pi"><strong>Availability</strong>Immediate</div>
</div></div></div>
<div class="ft">Ahmed Hamdalneel Mohamed Ahmed | Ahmedhamdalneel80@gmail.com | +974 66914384</div>
</body></html>`;

    const blob = new Blob([cvHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ahmed_Hamdalneel_CV.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Feedback
    const btn = event.currentTarget;
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>✓ Downloaded!</span>';
    setTimeout(() => btn.innerHTML = orig, 2500);
}
