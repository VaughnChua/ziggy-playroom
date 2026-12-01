(function () {
    var ids = ["letter", "invite", "details"],
        opened = false;
    function show() {
        var h = (location.hash || "").replace("#", "");
        if (ids.indexOf(h) < 0) h = "letter";
        ids.forEach(function (i) {
            document.getElementById(i).classList.toggle("on", i === h);
        });
        window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", show);
    show();
    ["hearts1", "hearts2", "hearts3"].forEach(function (id) {
        var el = document.getElementById(id),
            s = "";
        for (var i = 0; i < 9; i++)
            s +=
                '<i style="left:' +
                (5 + i * 11) +
                "%;font-size:" +
                (14 + (i % 3) * 8) +
                "px;animation-delay:" +
                i * 0.8 +
                "s;animation-duration:" +
                (6 + (i % 4)) +
                's">♥</i>';
        el.innerHTML = s;
    });
    var scene = document.getElementById("scene"),
        btn = document.getElementById("openBtn"),
        v = document.getElementById("vid"),
        m = document.getElementById("mute");
        l = document.getElementsByClassName("letter");
    btn.addEventListener("click", function () {
        if (!opened) {
            opened = true;
            scene.classList.add("open");
            btn.classList.remove("pulse");
            try {
                setTimeout(()=> {
                    var p = v.play();
                    if (p && p.catch) p.catch(function () {});
                }, 800)
            } catch (e) {}
            setTimeout(function () {
                l[0].style = "visibility: initial !important;";
                btn.style = "margin-top: 135px";
                btn.textContent = "Continue";
            }, 1100);
        } else {
            v.pause();
            location.hash = "invite";
        }
    });
    m.addEventListener("click", function () {
        v.muted = !v.muted;
        m.textContent = v.muted ? "🔇" : "🔊";
    });
    var t = document.getElementById("toast");
    document.getElementById("gift").addEventListener("click", function () {
        t.classList.add("on");
        setTimeout(function () {
            t.classList.remove("on");
        }, 2200);
    });
})();
