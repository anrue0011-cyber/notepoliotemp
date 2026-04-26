/**
 * 히어로: 좌우 화살표 ↔ 하단 독 ↔ 배경 이미지 동기 (appicon 로컬 에셋)
 */
(function () {
    const SLIDES = [
        {
            id: "baram",
            label: "바람의나라",
            src: "illust/illust_baram.png"
        },
        {
            id: "cart",
            label: "카트라이더",
            src: "illust/illust_kartride.png"
        },
        {
            id: "dungeon",
            label: "던전앤파이터",
            src: "illust/illust_dungeon.png"
        },
        {
            id: "fconline",
            label: "FC 온라인",
            src: "illust/illust_FConline.png"
        },
        {
            id: "maple",
            label: "메이플스토리",
            src: "illust/illust_maple.png"
        }
    ];

    const wrap = (i, n) => ((i % n) + n) % n;

    function init() {
        const root = document.getElementById("hero-carousel");
        const img = document.getElementById("heroBgAppImg");
        const prev =
            root?.querySelector(".hero-edge-nav--prev") ||
            root?.querySelector("button.carousel__control--btn.prev");
        const next =
            root?.querySelector(".hero-edge-nav--next") ||
            root?.querySelector("button.carousel__control--btn.next");
        const dockList = root?.querySelector(".osmo-dock ul.nav-list");

        if (!root || !img || !prev || !next || !dockList) return;

        const dockItems = [...dockList.querySelectorAll(":scope > li.nav-item")];
        const count = Math.min(SLIDES.length, dockItems.length || SLIDES.length);
        if (count === 0) return;

        let index = 0;

        function syncDockSelection() {
            dockItems.forEach((li, i) => {
                const on = i === index;
                li.classList.toggle("is-selected", on);
                const link = li.querySelector(".nav-item__link");
                if (link) {
                    if (on) link.setAttribute("aria-current", "true");
                    else link.removeAttribute("aria-current");
                }
            });
        }

        function setIndex(nextIndex) {
            index = wrap(nextIndex, count);
            const slide = SLIDES[index];
            img.setAttribute("src", slide.src);
            img.alt = slide.label;
            root.setAttribute("data-active-slide", String(index));
            syncDockSelection();
        }

        prev.addEventListener("click", () => setIndex(index - 1));
        next.addEventListener("click", () => setIndex(index + 1));

        dockList.addEventListener("click", (e) => {
            const li = e.target.closest?.("li.nav-item");
            if (!li || !dockList.contains(li)) return;
            e.preventDefault();
            const idx = dockItems.indexOf(li);
            if (idx >= 0) setIndex(idx);
        });

        root.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                setIndex(index - 1);
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                setIndex(index + 1);
            }
        });

        setIndex(0);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
