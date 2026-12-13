<<<<<<< HEAD
const m=document.querySelector('.menu'),n=document.querySelector('.navlinks');
if(m)m.onclick=()=>n.classList.toggle('show');
document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
// Video Player Details (home page only)
const videoPlayer = document.getElementById('videoPlayer');
if (videoPlayer) {
    // File names must match the real files exactly (hosting on Linux is case-sensitive)
    const videos = [
        "assets/Video1.mp4",
        "assets/Video2.mp4",
    ];
    let currentVideo = 0;
    function playVideo() {
        videoPlayer.src = videos[currentVideo];
        videoPlayer.play().catch(error => {
            console.log("Auto-play was prevented:", error);
        });
        currentVideo = (currentVideo + 1) % videos.length;
    }

    // Start immediately
    playVideo();
    // Change video every 10 seconds
    setTimeout(function changeVideo() {
        playVideo();
        setTimeout(changeVideo, 10000);
    }, 10000);
}

// Contact form -> FastAPI backend
const form = document.querySelector('#contactForm');
if (form) {
    const API_BASE = (window.API_BASE || '').replace(/\/$/, '');
    const statusBox = document.querySelector('#formStatus');
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.textContent;
    const setStatus = (type, text) => { statusBox.className = 'form-status ' + type; statusBox.textContent = text; };

    const errorText = async res => {
        let detail;
        try { detail = (await res.json()).detail; } catch (_) {}
        if (Array.isArray(detail) && detail.length) {
            const field = String(detail[0].loc?.slice(-1)[0] || '');
            const msg = String(detail[0].msg || '').replace(/^Value error,\s*/, '');
            return field ? `Please check the ${field} field: ${msg}` : msg;
        }
        if (typeof detail === 'string') return detail;
        return 'Something went wrong. Please try again.';
    };

    form.addEventListener('submit', async e => {
        e.preventDefault();
        setStatus('', '');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        try {
            const res = await fetch(`${API_BASE}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(new FormData(form)))
            });
            if (res.ok) {
                const data = await res.json();
                form.reset();
                setStatus('success', data.message || 'Thank you! Your message has been received.');
            } else {
                setStatus('error', await errorText(res));
            }
        } catch (_) {
            setStatus('error', "We couldn't reach the server. Please call 0538822523 or email aleclemahlimited@gmail.com.");
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = btnText;
        }
    });
}
=======
const m=document.querySelector('.menu'),n=document.querySelector('.navlinks');if(m)m.onclick=()=>n.classList.toggle('show');document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());

const videos = document.querySelectorAll(".slide-video");
let current = 0;

setInterval(() => {

    videos[current].pause();
    videos[current].classList.remove("active");

    current = (current + 1) % videos.length;

    videos[current].currentTime = 0;
    videos[current].classList.add("active");
    videos[current].play();

}, 11000);
>>>>>>> 9ded5b79493054a5e7aa30dd60878729a61bc90e
