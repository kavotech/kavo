/* Kavo Tech: navigation, motion engine and forms. No dependencies. */
(function () {
    'use strict';
    window.__kavo = true;

    var doc = document.documentElement;
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var hasIO = 'IntersectionObserver' in window;
    var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
    var store = {
        get: function (k, s) { try { return (s || localStorage).getItem(k); } catch (e) { return null; } },
        set: function (k, v, s) { try { (s || localStorage).setItem(k, v); } catch (e) { /* storage unavailable */ } }
    };

    function safe(fn) { try { fn(); } catch (e) { console.error(e); } }

    /* Run `frame` only while `el` is on screen and the tab is visible. */
    function whenVisible(el, frame) {
        var visible = false, raf = 0;
        function loop(t) { frame(t); raf = requestAnimationFrame(loop); }
        function update() {
            var should = visible && !document.hidden && !reduce;
            if (should && !raf) raf = requestAnimationFrame(loop);
            if (!should && raf) { cancelAnimationFrame(raf); raf = 0; }
        }
        if (!hasIO) { visible = true; update(); return; }
        new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; update(); }, { rootMargin: '80px' }).observe(el);
        document.addEventListener('visibilitychange', update);
    }

    /* ---------- theme ---------- */
    var accentRGB = '0,150,199';
    function theme() {
        var buttons = $$('[data-theme-set]');
        var favicon = $('#siteFavicon');
        function apply(name) {
            if (name === 'red') doc.setAttribute('data-theme', 'red'); else doc.removeAttribute('data-theme');
            buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeSet === name)); });
            if (favicon) favicon.href = '/public/kavo-logo-' + name + '.png';
            accentRGB = getComputedStyle(doc).getPropertyValue('--accent-rgb').trim() || accentRGB;
            document.dispatchEvent(new CustomEvent('kavo:theme'));
        }
        apply(store.get('kavo-theme') === 'red' ? 'red' : 'blue');
        buttons.forEach(function (b) {
            b.addEventListener('click', function () { apply(b.dataset.themeSet); store.set('kavo-theme', b.dataset.themeSet); });
        });
    }

    /* ---------- loader (first visit of a session) ---------- */
    function loader(done) {
        var el = $('.loader');
        if (!el || !doc.classList.contains('is-loading')) { doc.classList.remove('is-loading'); done(); return; }
        var bar = $('.loader-bar i', el), count = $('.loader-count', el);
        var start = performance.now(), finished = false;
        function finish() {
            if (finished) return;
            finished = true;
            bar.style.transform = 'scaleX(1)'; count.textContent = '100';
            el.classList.add('is-done');
            store.set('kavo-seen', '1', window.sessionStorage);
            setTimeout(done, 280);
            setTimeout(function () { doc.classList.remove('is-loading'); }, 850);
        }
        (function tick(t) {
            if (finished) return;
            // A short brand intro that does not wait for images or video to finish loading.
            var p = clamp(((t || start) - start) / 750, 0, 1);
            bar.style.transform = 'scaleX(' + p + ')';
            count.textContent = Math.round(p * 100);
            if (p >= 1) finish(); else requestAnimationFrame(tick);
        })();
        setTimeout(finish, 2600); // never hold the page hostage
    }

    /* ---------- page transition fallback (browsers without view transitions) ---------- */
    function transitions() {
        var curtain = $('.curtain');
        window.addEventListener('pageshow', function () { curtain.classList.remove('is-leaving'); });
        if (reduce || 'CSSViewTransitionRule' in window) return;
        document.addEventListener('click', function (e) {
            var a = e.target.closest('a[href]');
            if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (a.target === '_blank' || a.hasAttribute('download')) return;
            var url = new URL(a.href, location.href);
            if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
            e.preventDefault();
            curtain.classList.add('is-leaving');
            setTimeout(function () { location.href = url.href; }, 420);
        });
    }

    /* ---------- scroll-linked chrome ---------- */
    var scrollJobs = [];
    function onScroll() {
        var ticking = false;
        function run() { ticking = false; for (var i = 0; i < scrollJobs.length; i++) scrollJobs[i](window.scrollY, window.innerHeight); }
        function queue() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
        window.addEventListener('scroll', queue, { passive: true });
        window.addEventListener('resize', queue);
        run();
    }
    function chrome() {
        var header = $('[data-header]'), bar = $('.progress i'), top = $('.to-top'), word = $('[data-footer-word]');
        scrollJobs.push(function (y, vh) {
            // The header floats over the page and stays put while scrolling.
            header.classList.toggle('is-scrolled', y > 24);
            var max = doc.scrollHeight - vh;
            bar.style.transform = 'scaleX(' + (max > 0 ? clamp(y / max, 0, 1) : 0) + ')';
            top.classList.toggle('is-on', y > vh);
            if (word && !reduce) {
                var r = word.getBoundingClientRect();
                if (r.top < vh && r.bottom > 0) word.style.setProperty('--fx', ((1 - clamp((vh - r.top) / (vh * 0.7), 0, 1)) * -9).toFixed(2) + 'vw');
            }
        });
        top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
        $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    }

    /* ---------- desktop dropdowns ---------- */
    function dropdowns() {
        var header = $('[data-header]'), items = $$('.has-drop');
        function set(item, open) {
            item.classList.toggle('is-open', open);
            $('.drop-toggle', item).setAttribute('aria-expanded', String(open));
            header.classList.toggle('has-open', items.some(function (i) { return i.classList.contains('is-open'); }));
        }
        function closeAll(except) { items.forEach(function (i) { if (i !== except) set(i, false); }); }
        items.forEach(function (item) {
            var timer = 0, intent = 0, hovered = false, toggle = $('.drop-toggle', item);
            item.addEventListener('pointerenter', function (e) {
                if (e.pointerType !== 'mouse') return;
                clearTimeout(timer); clearTimeout(intent);
                // When another panel is open, wait a moment so a diagonal move does not switch menus.
                var other = items.some(function (i) { return i !== item && i.classList.contains('is-open'); });
                intent = setTimeout(function () { closeAll(item); set(item, true); hovered = true; }, other ? 140 : 0);
            });
            item.addEventListener('pointerleave', function (e) {
                if (e.pointerType !== 'mouse') return;
                clearTimeout(intent); hovered = false;
                timer = setTimeout(function () { set(item, false); }, 260);
            });
            toggle.addEventListener('click', function () {
                // A mouse click on the arrow must not close the panel that hovering has just opened.
                var open = hovered || !item.classList.contains('is-open');
                hovered = false; clearTimeout(intent); closeAll(item); set(item, open);
            });
            item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) set(item, false); });
            item.addEventListener('click', function (e) { if (e.target.closest('.drop a')) set(item, false); });
        });
        document.addEventListener('click', function (e) { if (!e.target.closest('.has-drop')) closeAll(); });
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            var open = items.filter(function (i) { return i.classList.contains('is-open'); })[0];
            if (open) { if (open.contains(document.activeElement)) $('.drop-toggle', open).focus(); closeAll(); }
        });
    }

    /* ---------- mobile menu ---------- */
    function mobileMenu() {
        var burger = $('.burger'), menu = $('#mobileMenu'), header = $('[data-header]');
        var outside = [$('#main'), $('.footer')];
        var timer = 0;
        $$('a', menu).forEach(function (a) {
            if (a.getAttribute('href') === location.pathname) a.setAttribute('aria-current', 'page');
        });
        function set(open) {
            clearTimeout(timer);
            burger.setAttribute('aria-expanded', String(open));
            burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            doc.classList.toggle('menu-open', open);
            header.classList.toggle('has-open', open);
            document.body.style.overflow = open ? 'hidden' : '';
            outside.forEach(function (el) { if (el) el.inert = open; });
            if (open) { menu.hidden = false; void menu.offsetWidth; menu.classList.add('is-open'); }
            else { menu.classList.remove('is-open'); timer = setTimeout(function () { menu.hidden = true; }, 350); }
        }
        burger.addEventListener('click', function () { set(burger.getAttribute('aria-expanded') !== 'true'); });
        menu.addEventListener('click', function (e) {
            var t = e.target.closest('.m-toggle');
            if (t) t.setAttribute('aria-expanded', String(t.getAttribute('aria-expanded') !== 'true'));
            // Close after choosing a link, or when tapping the dimmed half beside the panel.
            if (e.target === menu || e.target.closest('a')) set(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !menu.hidden) { set(false); burger.focus(); }
        });
        window.matchMedia('(min-width: 1101px)').addEventListener('change', function (m) { if (m.matches && !menu.hidden) set(false); });
        window.addEventListener('pageshow', function () { if (!menu.hidden) set(false); });
    }

    /* ---------- split headings into masked words ---------- */
    function split() {
        $$('[data-split]').forEach(function (el) {
            var i = 0;
            var label = el.textContent.replace(/\s+/g, ' ').trim();
            (function walk(node) {
                Array.prototype.slice.call(node.childNodes).forEach(function (child) {
                    if (child.nodeType === 1) { walk(child); return; }
                    if (child.nodeType !== 3) return;
                    var frag = document.createDocumentFragment();
                    child.textContent.split(/(\s+)/).forEach(function (part) {
                        if (!part) return;
                        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
                        var w = document.createElement('span'), inner = document.createElement('span');
                        w.className = 'w'; inner.textContent = part; inner.style.setProperty('--wi', i++);
                        w.setAttribute('aria-hidden', 'true'); w.appendChild(inner); frag.appendChild(w);
                    });
                    node.replaceChild(frag, child);
                });
            })(el);
            el.setAttribute('aria-label', label);
            el.classList.add('is-split');
        });
    }

    /* ---------- reveal on scroll ---------- */
    function reveal() {
        var els = $$('[data-reveal], [data-animate], [data-split]');
        $$('[data-animate][data-delay]').forEach(function (el) { el.style.setProperty('--d', Math.min(+el.dataset.delay || 0, 240) + 'ms'); });
        if (!hasIO || reduce) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                // Also reveal anything already scrolled past (anchor jumps, restored scroll).
                if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
                e.target.classList.add('is-in'); io.unobserve(e.target);
            });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
        els.forEach(function (el) { io.observe(el); });
    }

    /* ---------- counters ---------- */
    function counters() {
        if (!hasIO || reduce) return;
        $$('[data-num]').forEach(function (el) {
            var raw = el.dataset.num, m = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
            if (!m || /\//.test(raw)) return; // e.g. 24/7 stays as written
            var target = parseFloat(m[1]), places = (m[1].split('.')[1] || '').length;
            var io = new IntersectionObserver(function (es) {
                if (!es[0].isIntersecting) return;
                io.disconnect();
                var t0 = performance.now();
                (function step(t) {
                    var p = clamp(((t || t0) - t0) / 1500, 0, 1);
                    el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(places) + m[2];
                    if (p < 1) requestAnimationFrame(step); else el.textContent = raw;
                })();
            }, { threshold: 0.5 });
            io.observe(el);
        });
    }

    /* ---------- words light up as you scroll ---------- */
    function scrub() {
        $$('[data-scrub]').forEach(function (el) {
            var words = el.textContent.trim().split(/\s+/);
            el.setAttribute('aria-label', words.join(' '));
            el.textContent = '';
            var spans = words.map(function (w, i) {
                var s = document.createElement('span'); s.textContent = w; s.setAttribute('aria-hidden', 'true');
                el.appendChild(s); if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
                return s;
            });
            scrollJobs.push(function (y, vh) {
                var r = el.getBoundingClientRect();
                var p = reduce ? 1 : clamp((vh * 0.9 - r.top) / (r.height + vh * 0.35), 0, 1);
                // Near the end of a short page, finish the sentence.
                if (y + vh >= doc.scrollHeight - 4) p = 1;
                var n = Math.round(p * spans.length);
                spans.forEach(function (s, i) { s.classList.toggle('on', i < n); });
            });
        });
    }

    /* ---------- pointer effects ---------- */
    function pointerFx() {
        $$('[data-spotlight]').forEach(function (el) {
            el.addEventListener('pointermove', function (e) {
                var r = el.getBoundingClientRect();
                el.style.setProperty('--sx', (e.clientX - r.left) + 'px');
                el.style.setProperty('--sy', (e.clientY - r.top) + 'px');
            });
        });
        if (!fine || reduce) return;
        $$('[data-magnetic]').forEach(function (el) {
            el.addEventListener('pointermove', function (e) {
                var r = el.getBoundingClientRect();
                el.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1) + 'px');
                el.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + 'px');
            });
            el.addEventListener('pointerleave', function () { el.style.removeProperty('--mx'); el.style.removeProperty('--my'); });
        });
        $$('[data-tilt]').forEach(function (el) {
            el.addEventListener('pointermove', function (e) {
                var r = el.getBoundingClientRect();
                el.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + 'deg');
                el.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 8).toFixed(2) + 'deg');
            });
            el.addEventListener('pointerleave', function () { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
        });
    }

    /* Shared, eased pointer position in the range -0.5..0.5 */
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener('pointermove', function (e) {
        pointer.tx = e.clientX / window.innerWidth - 0.5;
        pointer.ty = e.clientY / window.innerHeight - 0.5;
    }, { passive: true });
    function ease() { pointer.x += (pointer.tx - pointer.x) * 0.05; pointer.y += (pointer.ty - pointer.y) * 0.05; }

    /* ---------- canvases ---------- */
    function sizedCanvas(canvas, redraw) {
        var ctx = canvas.getContext('2d'), s = { ctx: ctx, w: 0, h: 0 };
        function resize() {
            var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            var w = canvas.clientWidth, h = canvas.clientHeight;
            if (!w || !h || (w === s.w && h === s.h)) return;
            s.w = w; s.h = h;
            canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            redraw();
        }
        if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
        else window.addEventListener('resize', resize);
        resize();
        return s;
    }

    /* Perspective wireframe room (hero) or floor (footer) with travelling light pulses. */
    function grids() {
        $$('canvas[data-grid]').forEach(function (canvas) {
            var floor = canvas.dataset.grid === 'floor';
            var time = 0, s = null;
            var pulses = [];
            for (var i = 0; i < 9; i++) pulses.push({ side: floor ? 2 : i % 4, k: (i * 5 + 3) % 12, o: (i * 0.37) % 1, v: 0.1 + (i % 4) * 0.035 });
            function draw() {
                if (!s) return;
                var ctx = s.ctx, w = s.w, h = s.h;
                ctx.clearRect(0, 0, w, h);
                var cx = w / 2 + pointer.x * -46, cy = h * (floor ? 0.5 : 0.46) + pointer.y * -30;
                var back = floor ? 0.06 : 0.3;
                var outer = [[-w * 0.12, -h * 0.12], [w * 1.12, -h * 0.12], [w * 1.12, h * 1.12], [-w * 0.12, h * 1.12]];
                var at = function (p, d) { return [cx + (p[0] - cx) * d, cy + (p[1] - cy) * d]; };
                var sides = floor ? [2] : [0, 1, 2, 3];
                var cols = w < 700 ? 6 : 12;
                var edge = function (side, f) {
                    var a = outer[side], b = outer[(side + 1) % 4];
                    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
                };
                ctx.lineWidth = 1;
                sides.forEach(function (side) {
                    for (var k = 0; k <= cols; k++) {
                        var p = edge(side, k / cols), a = at(p, back), b = at(p, 1);
                        var g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
                        g.addColorStop(0, 'rgba(255,255,255,0.03)'); g.addColorStop(1, 'rgba(255,255,255,0.17)');
                        ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
                    }
                });
                var rows = 9;
                for (var r = 0; r < rows; r++) {
                    var t = (r + (time * 0.12) % 1) / rows, d = back + (1 - back) * Math.pow(t, 1.7);
                    ctx.strokeStyle = 'rgba(255,255,255,' + (0.025 + t * 0.12).toFixed(3) + ')';
                    sides.forEach(function (side) {
                        var a = at(outer[side], d), b = at(outer[(side + 1) % 4], d);
                        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
                    });
                }
                ctx.lineWidth = 2; ctx.lineCap = 'round';
                pulses.forEach(function (q) {
                    var prog = (q.o + time * q.v) % 1;
                    var p = edge(q.side, (q.k % (cols + 1)) / cols);
                    var d1 = back + (1 - back) * Math.pow(prog, 1.7), d0 = back + (1 - back) * Math.pow(Math.max(0, prog - 0.14), 1.7);
                    var a = at(p, d0), b = at(p, d1);
                    var g = ctx.createLinearGradient(a[0], a[1], b[0] + 0.01, b[1]);
                    g.addColorStop(0, 'rgba(' + accentRGB + ',0)'); g.addColorStop(1, 'rgba(' + accentRGB + ',' + (0.35 + prog * 0.65).toFixed(2) + ')');
                    ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
                });
            }
            s = sizedCanvas(canvas, function () { setTimeout(draw, 0); });
            draw();
            document.addEventListener('kavo:theme', draw);
            var last = 0;
            whenVisible(canvas, function (t) {
                if (t - last < 30) return; // ~30fps is plenty for a backdrop
                time += Math.min(0.06, (t - last) / 1000); last = t; ease(); draw();
            });
        });
    }

    function globe() {
        var canvas = $('canvas[data-globe]');
        if (!canvas) return;
        var s = null, angle = 0.6;
        function project(lat, lon, R) {
            var x = Math.cos(lat) * Math.sin(lon + angle), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon + angle);
            var tilt = 0.38 + pointer.y * 0.25;
            var y2 = y * Math.cos(tilt) - z * Math.sin(tilt), z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
            return [s.w / 2 + x * R, s.h / 2 - y2 * R, z2];
        }
        function line(pts) {
            for (var i = 1; i < pts.length; i++) {
                var a = pts[i - 1], b = pts[i], front = (a[2] + b[2]) / 2;
                s.ctx.strokeStyle = 'rgba(255,255,255,' + (front > 0 ? 0.1 + front * 0.34 : 0.055).toFixed(3) + ')';
                s.ctx.beginPath(); s.ctx.moveTo(a[0], a[1]); s.ctx.lineTo(b[0], b[1]); s.ctx.stroke();
            }
        }
        function draw() {
            if (!s) return;
            var ctx = s.ctx, R = Math.min(s.w, s.h) * 0.47;
            ctx.clearRect(0, 0, s.w, s.h); ctx.lineWidth = 1;
            var i, j, pts;
            for (i = -3; i <= 3; i++) { pts = []; for (j = 0; j <= 48; j++) pts.push(project(i * Math.PI / 8, j / 48 * Math.PI * 2, R)); line(pts); }
            for (i = 0; i < 14; i++) { pts = []; for (j = 0; j <= 32; j++) pts.push(project(-Math.PI / 2 + j / 32 * Math.PI, i / 14 * Math.PI * 2, R)); line(pts); }
            for (i = 0; i < 22; i++) {
                var p = project(Math.asin(-0.8 + (i * 0.618 % 1) * 1.6), i * 2.4, R);
                if (p[2] < 0) continue;
                ctx.fillStyle = 'rgba(' + accentRGB + ',' + (0.4 + p[2] * 0.6).toFixed(2) + ')';
                ctx.beginPath(); ctx.arc(p[0], p[1], 1.6 + p[2] * 2.4, 0, 7); ctx.fill();
            }
        }
        s = sizedCanvas(canvas, function () { setTimeout(draw, 0); });
        draw();
        document.addEventListener('kavo:theme', draw);
        var last = 0;
        whenVisible(canvas, function (t) { angle += Math.min(0.05, (t - last) / 1000) * 0.22; last = t; ease(); draw(); });
    }

    /* ---------- 3D mark ---------- */
    function marks() {
        $$('[data-mark3d]').forEach(function (el) {
            var spin = $('.m3-spin', el);
            whenVisible(el, function (t) {
                ease();
                var s = t / 1000;
                spin.style.setProperty('--ty', (Math.sin(s * 0.62) * 22 + pointer.x * 26).toFixed(2) + 'deg');
                spin.style.setProperty('--tx', (6 + Math.cos(s * 0.47) * 6 - pointer.y * 22 + Math.min(window.scrollY, 600) * 0.025).toFixed(2) + 'deg');
            });
        });
    }

    /* ---------- hero extras ---------- */
    function hero() {
        var section = $('[data-hero]');
        if (section && fine && !reduce) {
            var floats = $$('.float', section);
            whenVisible(section, function () {
                floats.forEach(function (f) {
                    var d = +f.dataset.depth || 1;
                    f.style.setProperty('--px', (pointer.x * -34 * d).toFixed(1) + 'px');
                    f.style.setProperty('--py', (pointer.y * -24 * d).toFixed(1) + 'px');
                });
            });
        }
        var typed = $('[data-typed]');
        if (typed && !reduce) {
            var words = typed.dataset.words.split('|'), w = 0, n = words[0].length, deleting = true;
            var begin = function () {
                var word = words[w], wait = deleting ? 45 : 80;
                n += deleting ? -1 : 1;
                typed.textContent = word.slice(0, Math.max(0, n)) || '​';
                if (!deleting && n >= word.length) { deleting = true; wait = 1700; }
                else if (deleting && n <= 0) { deleting = false; w = (w + 1) % words.length; wait = 260; }
                setTimeout(begin, wait);
            };
            setTimeout(begin, 2200);
        }
    }

    /* ---------- orbit disciplines ---------- */
    function orbit() {
        var section = $('[data-orbit]');
        if (!section) return;
        var tabs = $$('[role="tab"]', section), box = $('.orbit', section), auto = 0, touched = false;
        function select(i, focus) {
            tabs.forEach(function (t, k) {
                t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1;
                $('#' + t.getAttribute('aria-controls')).hidden = k !== i;
            });
            box.dataset.active = tabs[i].id.replace('tab-', '');
            if (focus) tabs[i].focus();
        }
        function stop() { touched = true; clearInterval(auto); auto = 0; }
        tabs.forEach(function (t, i) {
            t.addEventListener('click', function () { stop(); select(i); });
            t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { stop(); select(i); } });
            t.addEventListener('keydown', function (e) {
                var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                if (d) { e.preventDefault(); stop(); select((i + d + tabs.length) % tabs.length, true); }
            });
        });
        section.addEventListener('focusin', stop);
        select(0);
        if (!reduce && hasIO) {
            new IntersectionObserver(function (es) {
                clearInterval(auto); auto = 0;
                if (es[0].isIntersecting && !touched) auto = setInterval(function () {
                    var cur = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; });
                    select((cur + 1) % tabs.length);
                }, 4200);
            }, { threshold: 0.3 }).observe(box);
        }
    }

    /* ---------- horizontal sliders ---------- */
    function sliders() {
        $$('[data-slider]').forEach(function (el) {
            var prev = $('[data-slide-prev="' + el.id + '"]'), next = $('[data-slide-next="' + el.id + '"]');
            var bar = $('[data-progress-for="' + el.id + '"] i');
            function step(dir) {
                var item = $('.slider-track > li', el);
                el.scrollBy({ left: dir * (item.getBoundingClientRect().width + 22), behavior: reduce ? 'auto' : 'smooth' });
            }
            function update() {
                var max = el.scrollWidth - el.clientWidth, x = el.scrollLeft;
                if (bar) {
                    var size = clamp(el.clientWidth / el.scrollWidth, 0.08, 1);
                    bar.style.width = (size * 100) + '%';
                    bar.style.transform = 'translateX(' + (max > 0 ? (x / max) * (1 / size - 1) * 100 : 0) + '%)';
                }
                if (prev) prev.disabled = x < 8;
                if (next) next.disabled = x > max - 8;
            }
            if (prev) prev.addEventListener('click', function () { step(-1); });
            if (next) next.addEventListener('click', function () { step(1); });
            el.addEventListener('scroll', update, { passive: true });
            window.addEventListener('resize', update);
            el.addEventListener('keydown', function (e) {
                if (e.target !== el) return;
                if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
                if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
            });
            // Mouse drag. Touch devices use native swiping.
            var down = false, moved = false, startX = 0, startLeft = 0;
            el.addEventListener('pointerdown', function (e) {
                if (e.pointerType !== 'mouse' || e.button !== 0) return;
                down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
            });
            window.addEventListener('pointermove', function (e) {
                if (!down) return;
                var dx = e.clientX - startX;
                if (!moved && Math.abs(dx) > 6) { moved = true; el.classList.add('is-dragging'); }
                if (moved) el.scrollLeft = startLeft - dx;
            });
            window.addEventListener('pointerup', function () {
                if (!down) return;
                down = false;
                setTimeout(function () { el.classList.remove('is-dragging'); }, 0);
            });
            el.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
            el.addEventListener('dragstart', function (e) { e.preventDefault(); });
            update();
        });

        var cards = $$('[data-cursor]');
        if (!cards.length || !fine || reduce) return;
        var tag = document.createElement('div');
        tag.className = 'cursor-tag'; tag.setAttribute('aria-hidden', 'true');
        document.body.appendChild(tag);
        cards.forEach(function (c) {
            var zone = $('figure', c) || c;
            zone.addEventListener('pointerenter', function () { tag.textContent = c.dataset.cursor; tag.classList.add('is-on'); });
            zone.addEventListener('pointerleave', function () { tag.classList.remove('is-on'); });
            zone.addEventListener('pointermove', function (e) { tag.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; });
        });
        window.addEventListener('scroll', function () { tag.classList.remove('is-on'); }, { passive: true });
    }

    /* ---------- accordion ---------- */
    function accordion() {
        $$('[data-accordion]').forEach(function (acc) {
            acc.addEventListener('click', function (e) {
                var btn = e.target.closest('.acc-btn');
                if (!btn) return;
                var item = btn.closest('.acc-item'), open = !item.classList.contains('is-open');
                $$('.acc-item', acc).forEach(function (i) {
                    var on = i === item && open;
                    i.classList.toggle('is-open', on);
                    $('.acc-btn', i).setAttribute('aria-expanded', String(on));
                });
            });
        });
    }

    /* ---------- showreel: loads only when needed, pauses off screen ---------- */
    function reel() {
        var box = $('[data-reel]');
        if (!box) return;
        var video = $('video', box), play = $('[data-reel-play]', box), sound = $('[data-reel-sound]', box);
        var userPaused = reduce, loaded = false;
        var PAUSE = '<path d="M9 5v14M15 5v14"/>', PLAY = $('svg', play).innerHTML;
        function load() {
            if (loaded) return;
            loaded = true;
            var src = $('source', video); src.src = src.dataset.src; video.load();
        }
        function start() { load(); var p = video.play(); if (p && p.catch) p.catch(function () { /* autoplay blocked */ }); }
        video.addEventListener('play', function () { $('svg', play).innerHTML = PAUSE; play.setAttribute('aria-label', 'Pause video'); });
        video.addEventListener('pause', function () { $('svg', play).innerHTML = PLAY; play.setAttribute('aria-label', 'Play video'); });
        play.addEventListener('click', function () { if (video.paused) { userPaused = false; start(); } else { userPaused = true; video.pause(); } });
        sound.addEventListener('click', function () {
            video.muted = !video.muted;
            sound.setAttribute('aria-pressed', String(!video.muted));
            sound.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
            if (!video.muted) { userPaused = false; start(); }
        });
        if (!hasIO) return;
        new IntersectionObserver(function (es) {
            if (es[0].isIntersecting) { if (!userPaused) start(); }
            else if (loaded) video.pause();
        }, { threshold: 0.35 }).observe(box);
    }

    /* ---------- WhatsApp buttons ---------- */
    function whatsapp() {
        $$('.whatsapp-cta').forEach(function (cta) {
            var msg = 'Hi Kavo Tech, I would like to get started with: ' + (cta.dataset.service || 'Website service') + '.';
            cta.href = 'https://wa.me/447418356179?text=' + encodeURIComponent(msg);
            cta.target = '_blank'; cta.rel = 'noopener noreferrer';
        });
    }

    /* ---------- cookie notice ---------- */
    function cookies() {
        var popup = $('#cookiePopup');
        if (!popup) return;
        var KEY = 'kavo_cookie_consent_v1', PREFS = 'kavo_cookie_prefs_v1';
        var panel = $('#cookiePrefsPanel'), prefs = $('#cookiePrefs'), timer = 0, opener = null;
        function open() {
            clearTimeout(timer);
            try {
                var saved = JSON.parse(store.get(PREFS) || '{}');
                $('#prefAnalytics').checked = !!saved.analytics; $('#prefMarketing').checked = !!saved.marketing;
            } catch (e) { /* ignore malformed value */ }
            popup.hidden = false; void popup.offsetWidth; popup.classList.add('show');
        }
        function showPrefs(on) { panel.hidden = !on; prefs.setAttribute('aria-expanded', String(on)); }
        function close() {
            popup.classList.remove('show'); showPrefs(false);
            timer = setTimeout(function () { popup.hidden = true; }, 400);
            if (opener) { opener.focus({ preventScroll: true }); opener = null; }
        }
        function save(analytics, marketing) {
            store.set(KEY, 'accepted'); store.set(PREFS, JSON.stringify({ analytics: analytics, marketing: marketing })); close();
        }
        $('#cookieAccept').addEventListener('click', function () { save(true, true); });
        $('#cookieClose').addEventListener('click', close);
        prefs.addEventListener('click', function () { showPrefs(panel.hidden); });
        $('#prefsSave').addEventListener('click', function () { save($('#prefAnalytics').checked, $('#prefMarketing').checked); });
        $('#prefsCancel').addEventListener('click', function () { showPrefs(false); });
        $$('[data-cookie-open]').forEach(function (b) {
            b.addEventListener('click', function () { opener = b; open(); showPrefs(true); $('#prefAnalytics').focus({ preventScroll: true }); });
        });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !popup.hidden) close(); });
        if (store.get(KEY) !== 'accepted') timer = setTimeout(open, 2400);
    }

    /* ---------- reCAPTCHA badge on every page ---------- */
    function captcha() {
        var meta = $('meta[name="kavo-recaptcha"]');
        if (!meta || !meta.content) return;
        function add() {
            var s = document.createElement('script');
            s.src = 'https://www.google.com/recaptcha/api.js?render=' + meta.content;
            s.async = true;
            document.head.appendChild(s);
        }
        // The quote form needs it straight away; elsewhere it waits until the page has loaded.
        if ($('.quote-form') || document.readyState === 'complete') add();
        else window.addEventListener('load', function () { setTimeout(add, 300); });
    }

    /* ---------- quote form ---------- */
    function quoteForm() {
        var form = $('.quote-form');
        if (!form) return;
        var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var button = $('button[type="submit"]', form), label = $('.quote-submit-label', form), status = $('.form-status', form);
        var started = $('#formStartedAt', form), service = $('#service', form), groups = $$('.service-fields', form);
        var success = $('#formSuccessScreen'), keyMeta = $('meta[name="kavo-recaptcha"]');

        function sync() {
            groups.forEach(function (g) {
                var on = g.dataset.serviceFields === service.value;
                g.hidden = !on;
                $$('input, select, textarea', g).forEach(function (f) { f.disabled = !on; f.required = on && f.dataset.required === 'true'; });
            });
        }
        function say(message, state) { status.textContent = message; if (state) status.dataset.state = state; }
        function pending(on) { button.disabled = on; button.setAttribute('aria-busy', String(on)); label.textContent = on ? 'Sending...' : 'Send message'; }
        function reset() { form.hidden = false; success.hidden = true; say(''); }
        function val(id) { var f = $('#' + id, form); return f ? f.value.trim() : ''; }
        function text(id) { var f = $('#' + id, form); return f && f.value ? f.options[f.selectedIndex].text.trim() : ''; }
        function answers() {
            var group = $('.service-fields:not([hidden])', form);
            if (!group) return [];
            return $$('input, select, textarea', group).map(function (f) {
                var l = $('label', f.closest('.field'));
                var v = f.tagName === 'SELECT' ? (f.value ? f.options[f.selectedIndex].text.trim() : '') : f.value.trim();
                return { label: l ? l.textContent.replace('*', '').trim() : '', value: v };
            }).filter(function (a) { return a.label && a.value; });
        }
        function token() {
            var key = keyMeta && keyMeta.content;
            if (!key || !window.grecaptcha || !window.grecaptcha.ready) return Promise.resolve('');
            return new Promise(function (resolve) {
                var t = setTimeout(function () { resolve(''); }, 8000);
                var finish = function (v) { clearTimeout(t); resolve(v || ''); };
                try {
                    window.grecaptcha.ready(function () {
                        try { window.grecaptcha.execute(key, { action: 'contact_form' }).then(finish, function () { finish(''); }); }
                        catch (e) { finish(''); }
                    });
                } catch (e) { finish(''); }
            });
        }

        var wanted = new URLSearchParams(location.search).get('service');
        if (wanted && $$('option', service).some(function (o) { return o.value === wanted; })) service.value = wanted;
        service.addEventListener('change', sync);
        sync(); reset();
        started.value = String(Date.now());
        window.addEventListener('pageshow', function (e) { if (e.persisted) { reset(); sync(); } });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            sync();
            if (!form.checkValidity()) {
                form.classList.add('was-validated'); form.reportValidity();
                say('Please complete all required fields.', 'error'); return;
            }
            var payload = {
                name: val('name'), email: val('email'), phone: val('phone'), companyName: val('companyName'),
                serviceKey: service.value, service: text('service'), serviceAnswers: answers(),
                budget: text('budget'), timeline: text('timeline'), referralSource: text('referralSource'),
                message: val('details'), consent: $('#consent', form).checked,
                honeypot: val('websiteTrap'), formStartedAt: started.value, recaptchaToken: ''
            };
            var problem = '';
            if (!payload.name || !payload.message) problem = 'Please complete all required fields.';
            else if (!payload.serviceAnswers.length) problem = 'Please answer the service-specific questions.';
            else if (!EMAIL.test(payload.email)) problem = 'Please enter a valid email address.';
            else if (payload.message.length < 10) problem = 'Please provide a bit more detail about your project.';
            if (problem) { say(problem, 'error'); return; }

            pending(true); say('Sending your message...', 'pending');
            token().then(function (t) {
                payload.recaptchaToken = t;
                return fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            }).then(function (res) {
                return res.json().catch(function () { return {}; }).then(function (j) {
                    if (res.ok && j.success) return j;
                    var fallback = {
                        400: 'Please complete all required form fields and try again.',
                        404: 'The contact service is unavailable right now. Please email info@kavotech.uk.',
                        429: 'Submission blocked. Please wait a moment and try again.'
                    }[res.status] || 'We could not send your message right now. Please try again shortly.';
                    var err = new Error(j.error || j.message || fallback); err.friendly = true; throw err;
                });
            }).then(function () {
                form.reset(); sync(); form.classList.remove('was-validated');
                started.value = String(Date.now());
                $('#formSuccessBody').textContent = 'Thanks ' + payload.name + ', we’ll be in touch within 24 hours.';
                say(''); form.hidden = true; success.hidden = false;
                success.focus({ preventScroll: true });
                success.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
            }).catch(function (err) {
                console.error('Contact form submission failed:', err);
                say(err.friendly ? err.message : 'Network error while sending your message. Please check your connection and try again.', 'error');
            }).then(function () { pending(false); });
        });
    }

    safe(theme);
    safe(transitions);
    safe(chrome);
    safe(dropdowns);
    safe(mobileMenu);
    safe(split);
    safe(scrub);
    safe(onScroll);
    safe(grids);
    safe(globe);
    safe(marks);
    safe(orbit);
    safe(sliders);
    safe(accordion);
    safe(reel);
    safe(whatsapp);
    safe(cookies);
    safe(quoteForm);
    safe(captcha);
    safe(pointerFx);
    // Entrance animations start as the loader lifts.
    loader(function () { safe(reveal); safe(counters); safe(hero); });
})();
