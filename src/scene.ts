// Both movies are silent, constant-rate 30 fps. The WebP is the final frame.
export function setupScene(video: HTMLVideoElement) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const scroll = video.dataset.mode === "scroll";
    const frame = video.parentElement!;
    let started = false;
    let finished = false;
    let visible = false;
    let raf = 0;
    let target = 0;

    function seek() {
        if (video.seeking || video.readyState < 1) return;
        if (Math.abs(video.currentTime - target) > 1 / 120) video.currentTime = target;
    }

    function update() {
        raf = 0;
        if (!visible || reduced.matches || !Number.isFinite(video.duration)) return;
        const box = frame.getBoundingClientRect();
        const progress = (innerHeight * 0.78 - box.top - box.height / 2) / (innerHeight * 0.5);
        const last = Math.max(0, Math.round(video.duration * 30) - 1);
        target = Math.round(last * Math.min(1, Math.max(0, progress))) / 30;
        seek();
    }

    function schedule() {
        if (!raf) raf = requestAnimationFrame(update);
    }

    function finish() {
        finished = true;
        video.pause();
        if (frame.querySelector("img")) video.removeAttribute("data-ready");
        else if (Number.isFinite(video.duration)) {
            target = Math.max(0, video.duration - 1 / 30);
            seek();
        }
    }

    function sync() {
        if (scroll) {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        }
        if (reduced.matches) {
            if (started && !scroll) finish();
            if (frame.querySelector("img")) {
                video.removeAttribute("data-ready");
                return;
            }
        }
        if (!visible || finished) return;
        if (!video.src) video.src = video.dataset.src!;
        if (reduced.matches) {
            target = Math.max(0, (video.duration || 0) - 1 / 30);
            seek();
        } else if (scroll) {
            if (video.readyState >= 2) video.dataset.ready = "";
            window.addEventListener("scroll", schedule, { passive: true });
            window.addEventListener("resize", schedule);
            update();
        } else if (!started) {
            started = true;
            video.muted = true;
            video.play().catch(finish);
        }
    }

    video.addEventListener("loadedmetadata", sync);
    video.addEventListener("loadeddata", () => {
        if ((!reduced.matches && !finished) || !frame.querySelector("img")) video.dataset.ready = "";
    });
    video.addEventListener("seeked", seek);
    video.addEventListener("ended", finish);
    video.addEventListener("error", () => video.removeAttribute("data-ready"));
    reduced.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    });
    observer.observe(frame);
}
