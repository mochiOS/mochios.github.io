export function setupRail(rail: HTMLElement) {
    const track = rail.querySelector("ul")!;
    const items = Array.from(track.children) as HTMLElement[];
    const controls = rail.querySelector<HTMLElement>(".controls")!;
    const prev = controls.querySelector<HTMLButtonElement>("[data-prev]")!;
    const next = controls.querySelector<HTMLButtonElement>("[data-next]")!;
    const dots = controls.querySelectorAll<HTMLButtonElement>("[data-index]");
    const status = controls.querySelector<HTMLElement>("[aria-live]")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    // The last two security items can share a snap point on wide screens.
    let stops: number[] = [];
    let current = -1;
    function update() {
        const nearest = stops.reduce((best, x, i) =>
            Math.abs(x - track.scrollLeft) < Math.abs(stops[best] - track.scrollLeft) ? i : best, 0);
        if (current === nearest) return;
        current = nearest;
        prev.disabled = current === 0;
        next.disabled = current === stops.length - 1;
        dots.forEach((dot, i) => {
            if (current === i) dot.setAttribute("aria-current", "true");
            else dot.removeAttribute("aria-current");
        });
        status.textContent = `${current + 1} / ${stops.length}`;
    }

    function go(i: number, instant = false) {
        const left = stops[Math.max(0, Math.min(i, stops.length - 1))];
        track.scrollTo({ left, behavior: instant || reduced.matches ? "instant" : "smooth" });
    }

    function measure() {
        const max = track.scrollWidth - track.clientWidth;
        const start = items[0].offsetLeft;
        // offsetLeft and scrollWidth round fractional columns independently.
        const positions = items.map(item => Math.min(item.offsetLeft - start, max));
        stops = positions.filter((x, i) => i === 0 || x - positions[i - 1] > 1);
        controls.hidden = max <= 1;
        if (controls.hidden) track.removeAttribute("tabindex");
        else track.tabIndex = 0;
        const initial = dots.length > 2 ? 1 : 0;
        go(current === -1 ? initial : current, true);
        current = -1;
        update();
    }

    measure();
    new ResizeObserver(measure).observe(track);
    track.addEventListener("scroll", update, { passive: true });
    prev.addEventListener("click", () => go(current - 1));
    next.addEventListener("click", () => go(current + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => go(i)));
    track.addEventListener("keydown", event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        switch (event.key) {
            case "ArrowLeft": go(current - 1); break;
            case "ArrowRight": go(current + 1); break;
            case "Home": go(0); break;
            case "End": go(stops.length - 1); break;
            default: return;
        }
        event.preventDefault();
    });

    // Leave touch scrolling to the browser and preserve text selection.
    let origin = 0;
    track.addEventListener("dragstart", event => event.preventDefault());
    track.addEventListener("pointerdown", event => {
        if (event.pointerType !== "mouse" || event.button !== 0 || controls.hidden) return;
        if ((event.target as Element).closest("p, h3")) return;
        origin = event.clientX + track.scrollLeft;
        track.setPointerCapture(event.pointerId);
        track.classList.add("dragging");
    });
    track.addEventListener("pointermove", event => {
        if (track.hasPointerCapture(event.pointerId) && event.pointerType === "mouse") {
            track.scrollLeft = origin - event.clientX;
        }
    });
    track.addEventListener("lostpointercapture", () => {
        if (!track.classList.contains("dragging")) return;
        update();
        track.classList.remove("dragging");
        go(current);
    });
}
