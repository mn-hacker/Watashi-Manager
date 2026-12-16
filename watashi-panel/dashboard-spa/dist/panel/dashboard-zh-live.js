
    var refresh_s = 1;  // watashi v12.3.49dev: the owner wants live figures at 1s; the stats poll is a lightweight ajax call, so the page stays smooth
    var isFetching = false;
    
    var maxPoints = 30;  // watashi v12.2.84
    
    var cpuHistory = Array(maxPoints).fill(12.4);
    var memHistory = Array(maxPoints).fill(46.3);  // watashi v12.2.71
    var netHistory = Array(maxPoints).fill(0);

    // watashi v12.2.129.4: wsEase lived here. It walked a sixth of the way
    // toward every reading because the readings bounced: they were counter
    // differences presented as speeds, never divided by the time they covered,
    // with a baseline any other caller could consume. hutils/sysstat.py fixes
    // that at the source - every rate is now per second over a measured
    // interval - so nothing has to be smoothed on the way to the screen and
    // the number shown is the number the server sent.
    // watashi v12.2.90: apexcharts is the wrong tool for a live line. told to
    // animate, it slid all thirty points to new places at once, which is the
    // rubbery motion that was rejected here; told not to animate, it jumped
    // the whole line one point sideways every two seconds, which is why the
    // animation was switched off in the first place. a streaming line needs
    // one thing neither setting gives: the picture must travel left at
    // exactly the rate the readings arrive. that is all this does, on a
    // canvas, at the refresh rate of the screen, with the newest reading
    // rising into place as the line carries it in from the right. one frame
    // loop drives all three lines, it stands still while the tab is hidden,
    // and a machine asking for less motion gets a still picture. the popup
    // chart is still apexcharts, where it has axes and a tooltip to draw.
    var wsSparks = [];
    // watashi v12.3.43dev: the Motion picked on the Personalization page decides first:
    // calm stills the lines, full keeps them moving, system asks the device as before.
    var wsMotion = document.documentElement.getAttribute('data-motion') || 'system';
    var wsCalm = wsMotion === 'calm' || (wsMotion !== 'full' && !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    function wsClock() {
        return (window.performance && performance.now) ? performance.now() : Date.now();
    }
    function wsSpark(sel, opt) {
        var host = document.querySelector(sel);
        if (!host || !host.getContext && !document.createElement('canvas').getContext) {
            return { push: function () {} };
        }
        var cv = document.createElement('canvas');
        cv.style.display = 'block';
        cv.style.width = '100%';
        cv.style.height = opt.height + 'px';
        host.innerHTML = '';
        host.appendChild(cv);
        var ctx = cv.getContext('2d');
        if (!ctx) return { push: function () {} };
        var n = 34;
        var pts = [];
        var i;
        // watashi v12.2.91: a seeded line starts from history already held
        // rather than from a flat row of one value, which is what the popup
        // needs when it opens part way through a session.
        var seed = (opt.seed && opt.seed.length) ? opt.seed : null;
        for (i = 0; i < n; i++) {
            pts.push(Number(seed ? seed[Math.max(0, seed.length - n + i)] : opt.start) || 0);
        }
        var prev = pts[n - 1];
        // watashi v12.2.91: round 90 slid the picture left over a fixed 2000ms
        // and then stopped dead until the next reading arrived. the readings do
        // not arrive every 2000ms: the interval is 2000ms of timer plus the
        // fetch, the json and the work done on it, so every cycle the travel
        // finished early and the line froze for the remainder. that freeze is
        // the pause on screen, and it is a timer only in the sense that a fixed
        // duration was being counted to. nothing counts to a fixed duration any
        // more. the travel is driven by how far the newest reading has aged
        // against the interval actually being observed, measured from the
        // arrivals themselves, so the picture moves at the rate the data really
        // comes in and a late reading merely slows the glide instead of halting
        // it. the cap is there so a dead connection cannot walk the line off
        // the canvas: past one interval with nothing new, it waits.
        // watashi v12.3.49dev: the gap now starts at the real poll interval
        // (1s), not 2000ms. the old start made t reach only half a point
        // before each new reading reset it, so the line crept forward and
        // snapped back every second - the jiggle on the cards and in the
        // popup. t is also clamped at 1: a late reading holds the line
        // still instead of overshooting left and jumping back.
        var gap = refresh_s * 1000;
        var lastAt = 0;
        var born = 0;
        var lid = 0;
        var w = 0;
        var h = opt.height;
        var ready = false;
        function size() {
            var dpr = window.devicePixelRatio || 1;
            var nw = host.clientWidth || 260;
            var pw = Math.max(1, Math.round(nw * dpr));
            var ph = Math.max(1, Math.round(h * dpr));
            if (cv.width === pw && cv.height === ph && w === nw) return;
            w = nw;
            cv.width = pw;
            cv.height = ph;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            // setting canvas width clears it; repaint right away so the sidebar
            // width animation never leaves a blank chart on screen
            if (ready) { draw(wsClock()); }
        }
        size();
        if (window.ResizeObserver) { new ResizeObserver(size).observe(host); }
        window.addEventListener('resize', size);
        // a fixed ceiling for the two percentages; the network line finds its
        // own, and the ceiling itself glides so the line never leaps because
        // the scale moved under it.
        function ceiling() {
            if (opt.max) { return opt.max; }
            var m = 0;
            for (var k = 0; k < n; k++) { if (pts[k] > m) { m = pts[k]; } }
            m = m * 1.3 + 0.08;
            lid = lid ? lid + (m - lid) * 0.06 : m;
            return lid || 1;
        }
        // watashi v12.2.91: only the popup asks for these two. the cards have
        // their figure printed above them and no room for a scale; the popup had
        // both from apexcharts and must not lose them, so the canvas draws them.
        var hover = -1;
        function rules(lim) {
            var steps = 4;
            var g, y, val;
            ctx.font = '10px system-ui, -apple-system, sans-serif';
            ctx.textBaseline = 'bottom';
            ctx.textAlign = 'left';
            for (g = 0; g <= steps; g++) {
                y = 16 + (h - 32) * (g / steps);
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
                val = lim * (1 - g / steps);
                ctx.fillStyle = 'rgba(148, 163, 184, 0.75)';
                ctx.fillText(opt.tick ? opt.tick(val) : String(Math.round(val)), 3, y - 3);
            }
        }
        if (opt.axis) {
            cv.style.cursor = 'crosshair';
            cv.addEventListener('mousemove', function (ev) {
                hover = ev.clientX - cv.getBoundingClientRect().left;
            });
            cv.addEventListener('mouseleave', function () { hover = -1; });
        }
        function draw(now) {
            var age = born ? (now - born) : gap;
            var t = Math.min(1, age / gap);
            var k = t;
            var ease = k * k * (3 - 2 * k);
            var lim = ceiling();
            var pad = opt.axis ? 18 : 4;
            var base = w / (n - 2);
            var tall = h - pad * 2;
            var xs = [];
            var ys = [];
            var v, f;
            for (i = 0; i < n; i++) {
                v = (i === n - 1) ? prev + (pts[i] - prev) * ease : pts[i];
                f = Math.max(0, Math.min(1, v / lim));
                xs.push(w - (n - 1 - i) * base + base * (1 - t));
                ys.push(pad + (1 - f) * tall);
            }
            ctx.clearRect(0, 0, w, h);
            if (opt.axis) { rules(lim); }
            function trace() {
                ctx.beginPath();
                ctx.moveTo(xs[0], ys[0]);
                for (var j = 0; j < n - 1; j++) {
                    ctx.quadraticCurveTo(xs[j], ys[j], (xs[j] + xs[j + 1]) / 2, (ys[j] + ys[j + 1]) / 2);
                }
                ctx.lineTo(xs[n - 1], ys[n - 1]);
            }
            trace();
            ctx.lineTo(xs[n - 1], h + 2);
            ctx.lineTo(xs[0], h + 2);
            ctx.closePath();
            var grad = ctx.createLinearGradient(0, pad, 0, h);
            grad.addColorStop(0, opt.color + '59');
            grad.addColorStop(1, opt.color + '00');
            ctx.fillStyle = grad;
            ctx.fill();
            trace();
            ctx.strokeStyle = opt.color;
            ctx.lineWidth = 2;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.shadowColor = opt.color + '73';
            ctx.shadowBlur = 7;
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(xs[n - 1], ys[n - 1], 6, 0, Math.PI * 2);
            ctx.fillStyle = opt.color + '2b';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(xs[n - 1], ys[n - 1], 2.6, 0, Math.PI * 2);
            ctx.fillStyle = opt.color;
            ctx.fill();
            if (opt.axis && hover >= 0) {
                var best = 0;
                for (i = 1; i < n; i++) {
                    if (Math.abs(xs[i] - hover) < Math.abs(xs[best] - hover)) { best = i; }
                }
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(xs[best], 6);
                ctx.lineTo(xs[best], h - 6);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(xs[best], ys[best], 4, 0, Math.PI * 2);
                ctx.fillStyle = opt.color;
                ctx.fill();
                ctx.font = '11px system-ui, -apple-system, sans-serif';
                ctx.textBaseline = 'bottom';
                ctx.textAlign = (xs[best] > w / 2) ? 'right' : 'left';
                ctx.fillStyle = 'rgba(226, 232, 240, 0.95)';
                ctx.fillText(opt.tick ? opt.tick(pts[best]) : String(pts[best]),
                    xs[best] + ((xs[best] > w / 2) ? -8 : 8),
                    Math.max(14, ys[best] - 10));
            }
        }
        draw(wsClock());
        ready = true;
        if (!wsCalm) { wsSparks.push(draw); }
        return {
            push: function (val) {
                var num = Number(val);
                if (isNaN(num)) return;
                var now = wsClock();
                if (lastAt) {
                    var seen = now - lastAt;
                    if (seen > 300 && seen < 15000) { gap += (seen - gap) * 0.3; }
                }
                lastAt = now;
                prev = pts[n - 1];
                pts.shift();
                pts.push(num);
                born = now;
                if (wsCalm) { draw(now + gap); }
            },
            stop: function () {
                for (var q = wsSparks.length - 1; q >= 0; q--) {
                    if (wsSparks[q] === draw) { wsSparks.splice(q, 1); }
                }
            }
        };
    }
    function wsFrames(now) {
        if (!document.hidden) {
            for (var s = 0; s < wsSparks.length; s++) { wsSparks[s](now); }
        }
        window.requestAnimationFrame(wsFrames);
    }
    if (!wsCalm && window.requestAnimationFrame) { window.requestAnimationFrame(wsFrames); }

    var cpuSpark = wsSpark('#cpu-chart', { height: 60, color: '#3b82f6', max: 100, start: cpuHistory[cpuHistory.length - 1] });
    var memSpark = wsSpark('#mem-chart', { height: 60, color: wsHex('p', '#a855f7'), max: 100, start: memHistory[memHistory.length - 1] });
    var netSpark = wsSpark('#net-chart', { height: 60, color: '#10b981', max: 0, start: 0 });

    // Refit the sparkline charts ONCE after the sidebar finishes its width
    // animation, instead of letting ApexCharts re-render on every animation frame
    // (that per-frame re-render was the multi-second lag on opening/closing the menu).
    (function () {
        var sb = document.querySelector('.sidebar');
        if (!sb) return;
        var refitTimer = null;
        sb.addEventListener('transitionend', function (e) {
            if (e.target !== sb || e.propertyName !== 'width') return;
            if (refitTimer) clearTimeout(refitTimer);
            refitTimer = setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 80);
        });
    })();

    // === Live metric chart modal (Watashi) ===
    function openModal(id){ var el=document.getElementById(id); if(el) el.classList.add('show'); }
    function closeModal(id){ var el=document.getElementById(id); if(el) el.classList.remove('show'); if(id==='metric-modal'){ activeMetric=null; if(metricModalChart && metricModalChart.stop){ metricModalChart.stop(); metricModalChart=null; } } /* watashi v12.2.91 */ if(id==='process-modal'){ activeProcMetric=null; } }
    document.addEventListener('click', function(e){ if(e.target && e.target.classList && e.target.classList.contains('modal-overlay')){ closeModal('metric-modal'); closeModal('process-modal'); } });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeModal('metric-modal'); closeModal('process-modal'); } });

    var activeMetric=null, metricModalChart=null;
    var lastProcs={ cpu:[], mem:[] }, activeProcMetric=null, tickCount=0;
    var PROC_PREVIEW=2;
    var procMeta={ cpu:{ icon:'fa-microchip', color:'#3b82f6' }, mem:{ icon:'fa-memory', color:wsHex('p', '#a855f7') } };
    function procChipHtml(item, iconClass){ return '<span class="proc-item">'+item.name+' <i class="fa-solid '+iconClass+'" style="font-size:8px;"></i> '+item.val+'</span>'; }
    function renderProcPreview(containerId, items, iconClass, metric){
        var el=document.getElementById(containerId); if(!el) return;
        var html=""; var shown=Math.min(items.length, PROC_PREVIEW);
        for(var i=0;i<shown;i++){ html+=procChipHtml(items[i], iconClass); }
        if(items.length>0){ html+='<span class="proc-item proc-more" onclick="openProcessModal(&quot;'+metric+'&quot;)">'+(items.length>PROC_PREVIEW?('+'+(items.length-PROC_PREVIEW)+' '):'')+'<i class="fa-solid fa-ellipsis"></i></span>'; }
        el.innerHTML=html;
    }
    function openProcessModal(metric){
        if(!procMeta[metric]) return;
        activeProcMetric=metric;
        var title=(metricMeta[metric]&&metricMeta[metric].title)?metricMeta[metric].title:'';
        var t=document.getElementById('process-modal-title'); if(t) t.innerText=title;
        var ic=document.getElementById('process-modal-icon'); if(ic){ ic.className='fa-solid '+procMeta[metric].icon; ic.style.color=procMeta[metric].color; }
        refreshProcessModal(); openModal('process-modal');
    }
    function refreshProcessModal(){
        if(!activeProcMetric) return;
        var meta=procMeta[activeProcMetric]; var items=lastProcs[activeProcMetric]||[];
        var body=document.getElementById('process-modal-body'); if(!body) return;
        if(!items.length){ body.innerHTML='<div style="color:var(--text-muted); text-align:center; padding:20px;">-</div>'; return; }
        var html=""; for(var i=0;i<items.length;i++){ html+='<div class="proc-row"><span class="proc-row-name"><i class="fa-solid '+meta.icon+'" style="color:'+meta.color+'; font-size:11px;"></i> '+items[i].name+'</span><span class="proc-row-val">'+items[i].val+'</span></div>'; }
        body.innerHTML=html;
    }
    var metricMeta={
        cpu:{ title:'پردازنده', icon:'fa-microchip', color:'#3b82f6', unit:'%', ymax:100, type:'area', data:function(){return cpuHistory;}, fmt:function(v){return v.toFixed(1)+'%';} },
        mem:{ title:'حافظه', icon:'fa-memory', color:wsHex('p', '#a855f7'), unit:'%', ymax:100, type:'area', data:function(){return memHistory;}, fmt:function(v){return v.toFixed(1)+'%';} },
        net:{ title:'تاریخچه شبکه', icon:'fa-chart-line', color:'#10b981', unit:'MB/s', ymax:null, type:'line', data:function(){return netHistory;}, fmt:function(v){return v.toFixed(2)+' MB/s';} }
    };
    // watashi v12.2.91: the popup was the last chart still drawn by
    // apexcharts. asked to move like the cards, it cannot: its animation
    // interpolates from one finished series to the next, which is a jump per
    // reading however long the easing is set to. it now uses the same
    // streaming canvas as the cards, seeded with the history already
    // collected so it opens mid session with a real line instead of a flat
    // one, and it keeps the two things only the popup ever had: the scale of
    // values down its side and a reading under the pointer. nothing that
    // belonged to this chart is lost. with its last caller gone the
    // apexcharts cdn script goes with it, which is one fewer third party
    // request for a filtered network to drop on the way to the dashboard.
    function buildMetricChart(meta){
        if(metricModalChart && metricModalChart.stop){ metricModalChart.stop(); }
        metricModalChart=null;
        var host=document.querySelector('#metric-modal-chart');
        if(!host) return;
        host.innerHTML='';
        metricModalChart=wsSpark('#metric-modal-chart', {
            height:320,
            color:meta.color,
            max:meta.ymax || 0,
            axis:true,
            tick:meta.fmt,
            seed:meta.data(),
            start:0
        });
    }
    function openMetricModal(metric){
        var meta=metricMeta[metric]; if(!meta) return;
        activeMetric=metric;
        document.getElementById('metric-modal-title').innerText=meta.title;
        var ic=document.getElementById('metric-modal-icon'); ic.className='fa-solid '+meta.icon; ic.style.color=meta.color;
        var d=meta.data(); var last=d.length? d[d.length-1]:0;
        var cur=document.getElementById('metric-modal-current'); cur.innerText=meta.fmt(last); cur.style.color=meta.color;
        buildMetricChart(meta);
        openModal('metric-modal');
    }
    function refreshMetricModal(){
        if(!activeMetric||!metricModalChart) return;
        var meta=metricMeta[activeMetric];
        var d=meta.data(); var last=d.length? d[d.length-1]:0;
        metricModalChart.push(last);
        document.getElementById('metric-modal-current').innerText=meta.fmt(last);
    }


    
    function fmtUsage(bytes) {
        bytes = Number(bytes) || 0;
        if (bytes <= 0) return "0 B";
        var units = ["B", "KB", "MB", "GB", "TB", "PB"];
        var i = Math.floor(Math.log(bytes) / Math.log(1024));
        if (i < 0) i = 0;
        if (i >= units.length) i = units.length - 1;
        var v = bytes / Math.pow(1024, i);
        var dec = i >= 3 ? 2 : (i >= 2 ? 1 : 0);
        return v.toFixed(dec) + " " + units[i];
    }

    function formatUptime(seconds) {
        if (!seconds || seconds <= 0) return "0S";
        var d = Math.floor(seconds / (3600*24));
        var h = Math.floor(seconds % (3600*24) / 3600);
        var m = Math.floor(seconds % 3600 / 60);
        var s = Math.floor(seconds % 60);
        
        var res = [];
        if (d > 0) res.push(d + " روز");
        if (h > 0) res.push(h + " ساعت");
        if (m > 0) res.push(m + " دقیقه");
        if (s > 0) res.push(s + " ثانیه");
        
        return res.join(" ");
    }

    function strband(num) {
        if (num < 1) return num.toFixed(3);
        if (num < 10) return num.toFixed(2);
        if (num < 100) return num.toFixed(1);
        return Math.round(num);
    }

    // watashi v12.2.71: this was named smoothSet but it snapped the number
    // across in a single frame, so every refresh looked like a twitch. It now
    // used to walk from the old reading to the new one on every animation
    // frame. round 90 took that walk away: see the v12.2.90 note below for
    // what replaced it and why the walk was the problem all along.
    // watashi v12.2.90: round 89 slowed the tween down and it did not help,
    // because the tween itself was the fault. writing the text on every
    // animation frame means the digits are redrawn sixty times a second for
    // most of the gap between readings, so the figure looks like it is
    // racing even when the reading behind it barely moved. nothing is
    // animated here any more. readings still arrive every two seconds, but
    // three of them make one displayed figure, written once, six seconds
    // apart. the middle reading of the three is used rather than their
    // average, so one spike cannot drag the figure with it. a change that is
    // small next to the figure itself is not shown at all, and after five
    // quiet turns the figure is written anyway so a slow drift cannot leave
    // it stale for ever. the swap fades in instead of counting up.
    // watashi v12.2.91: three readings to one figure was steady but slow to
    // react, six seconds from a change happening to it being shown. two
    // readings keeps the steadiness and halves the wait to four seconds.
    // an even count has no single middle reading, so the two in the middle
    // are averaged; taking sorted[length/2] on a pair would have silently
    // used the larger of the two every time and biased every figure upward.
    /* watashi v12.2.129.4: how a figure changes on screen.

       What was here before did two jobs at once and both were the wrong job.
       It took the median of two readings and hid any change smaller than four
       percent of the figure, which meant a correct reading could sit unshown
       for four seconds, and it eased every value a sixth of the way toward the
       truth so the number on screen was never quite the number the server
       sent. Both existed to cover for readings that bounced. The readings do
       not bounce any more - they are rates over measured intervals now - so
       the display can simply tell the truth, and spend its effort on making
       the change legible instead of making it quiet.

       Two motions, chosen per kind of figure:
         gauge    a ring fills and the figure counts beside it, for anything
                  with a ceiling
         tween    a smooth count, for every other figure, with a moment of
                  green or red to say which way it went
         delta    the same count with a small +/- chip, for speeds, where the
                  size of the change is the news

       watashi v12.2.129.5: the scramble that used to greet the first paint and
       the rolling odometer are both gone. The opening reading travels from
       zero through the very motion it will keep, so the page never shows one
       style and then replaces it with another a moment later.

       A machine asking for less motion gets none of it: every figure is
       written outright. */
    // watashi v12.3.43dev: the same Motion choice as the lines above
    var wsCalmNum = wsCalm;
    var WS_KIND = {
        'cpu-val': 'gauge', 'mem-val': 'gauge',
        'net-val': 'delta', 'in-speed-val': 'delta', 'out-speed-val': 'delta',
        // watashi v12.2.129.5: counts tween now; the rolling digits are gone.
        'threads-val': 'tween', 'total-users-val': 'tween',
        'usage-today-val': 'tween', 'usage-yesterday-val': 'tween',
        'usage-month-val': 'tween', 'usage-total-val': 'tween',
        'total-traffic-val': 'tween', 'consumed-data-val': 'tween'
    };
    var WS_CEIL = { 'cpu-val': 100, 'mem-val': 100 };
    var wsFig = {};

    function wsFmt(n, dec, suffix) { return Number(n).toFixed(dec) + (suffix || ''); }

    /* --- a smooth count between two numbers ----------------------------- */
    function wsCount(el, from, to, dur, paint) {
        if (el.__wsR) { cancelAnimationFrame(el.__wsR); el.__wsR = null; }
        if (el.__wsSafe) { clearTimeout(el.__wsSafe); el.__wsSafe = null; }
        if (wsCalmNum || document.hidden || !window.requestAnimationFrame) { paint(to); return; }
        // watashi v12.2.129.4: a browser that throttles frames - a background
        // tab, a machine under load - would otherwise leave the figure frozen
        // at the value it started from, which is worse than not animating at
        // all: the page would be showing an old number as if it were current.
        // The target is therefore always written, frames or no frames.
        el.__wsSafe = setTimeout(function () { el.__wsSafe = null; paint(to); }, dur + 150);
        var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
        (function loop(now) {
            var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
            paint(from + (to - from) * e);
            if (p < 1) { el.__wsR = requestAnimationFrame(loop); }
            else {
                el.__wsR = null;
                if (el.__wsSafe) { clearTimeout(el.__wsSafe); el.__wsSafe = null; }
                paint(to);
            }
        })(t0);
    }

    /* --- the gauge: a ring with its figure beside it -------------------- */
    /* watashi v12.2.129.5: the ring used to be inserted as a sibling of the
       value, and the value is a block element, so the figure fell under the
       circle. The value element itself is now the flex row from the preview:
       circle first, figure beside it, ltr so the pair keeps its order in an
       rtl page. Returns the node the figure is written into. */
    /* --- what colour a filled ring should be -------------------------- */
    /* watashi v12.2.129.6: muted on purpose. A ring that lives on the page all
       day should read as a state and not as an alarm, so these are
       desaturated sage, ochre and brick rather than the bright green,
       amber and rose the momentary chips use. */
    var WS_GA_HUES = [
        { upto: 0.60, hue: '#5c9e85' },
        { upto: 0.85, hue: '#bf9440' },
        { upto: 1.01, hue: '#b96a63' }
    ];
    function wsGaugeHue(p) {
        for (var i = 0; i < WS_GA_HUES.length; i++) {
            if (p <= WS_GA_HUES[i].upto) { return WS_GA_HUES[i].hue; }
        }
        return WS_GA_HUES[WS_GA_HUES.length - 1].hue;
    }

    function wsGauge(el, share) {
        var num = el.__wsNum;
        if (!num) {
            el.classList.add('ws-ga');
            el.innerHTML = '<svg viewBox="0 0 40 40"><circle class="b" cx="20" cy="20" r="16"></circle>' +
                '<circle class="f" cx="20" cy="20" r="16"></circle></svg><b></b>';
            num = el.querySelector('b');
            el.__wsNum = num;
            el.__wsArc = el.querySelector('circle.f');
            var C = 2 * Math.PI * 16;
            el.__wsArc.style.strokeDasharray = C;
            el.__wsArc.style.strokeDashoffset = C;
            el.__wsC = C;
        }
        var p = Math.max(0, Math.min(1, share));
        el.__wsArc.style.strokeDashoffset = el.__wsC * (1 - p);
        el.__wsArc.style.stroke = wsGaugeHue(p);
        return num;
    }

    /* --- the chip that says how much a speed moved --------------------- */
    function wsChip(el, diff, dec, suffix) {
        if (wsCalmNum || Math.abs(diff) < Math.pow(10, -dec)) { return; }
        var chip = el.__wsChip;
        if (!chip) {
            chip = document.createElement('span');
            chip.className = 'ws-chip';
            el.parentNode.insertBefore(chip, el.nextSibling);
            el.__wsChip = chip;
        }
        chip.textContent = (diff > 0 ? '+' : '-') + wsFmt(Math.abs(diff), dec, suffix);
        chip.className = 'ws-chip show ' + (diff > 0 ? 'up' : 'down');
        if (el.__wsChipT) { clearTimeout(el.__wsChipT); }
        el.__wsChipT = setTimeout(function () { chip.className = 'ws-chip ' + (diff > 0 ? 'up' : 'down'); }, 1500);
    }

    /* --- the one door every figure goes through ------------------------- */
    /* watashi v12.2.129.5: the first paint used to arrive through a scramble
       and then settle into another motion, which read as the page changing
       its mind. A figure now starts at zero and travels to its value with
       exactly the motion it will use for every reading after it. */
    /* watashi v12.2.130ag: what counts as a reading. null, undefined, an empty
       string and NaN all mean "the server could not measure this now"; they
       must never become a zero on a card, because a card that falls to zero
       and climbs back reads as real movement that never happened. */
    function wsReading(value) {
        if (value === null || value === undefined || value === '') { return null; }
        var n = Number(value);
        return isFinite(n) ? n : null;
    }

    function wsPut(id, value, dec, suffix, fmt) {
        var el = document.getElementById(id);
        if (!el) { return; }
        var n = wsReading(value);
        if (n === null) { return; }
        var kind = WS_KIND[id] || 'tween';
        var state = wsFig[id] || (wsFig[id] = { last: null });
        var was = state.last;
        var first = (was === null || was === undefined);
        var ceiling = WS_CEIL[id];
        var target = el;

        if (kind === 'gauge') { target = wsGauge(el, ceiling ? n / ceiling : 0); }

        var paint = function (v) {
            target.textContent = fmt ? fmt(v) : wsFmt(v, dec, suffix);
        };

        if (kind === 'delta' && !first) { wsChip(el, n - was, dec, suffix); }
        if (kind === 'tween') {
            el.classList.add('ws-tw');
            el.classList.remove('up', 'dn');
            if (!first && n !== was) { el.classList.add(n > was ? 'up' : 'dn'); }
            if (el.__wsFade) { clearTimeout(el.__wsFade); }
            el.__wsFade = setTimeout(function () { el.classList.remove('up', 'dn'); }, 900);
        }
        wsCount(target, first ? 0 : was, n, first ? 900 : 600, paint);
        state.last = n;
    }

    /* A hand refresh needs no louder paint any more: every reading already
       travels. The hook stays so the callers that ask for it keep working. */
    function wsLoudOnce() { }
    window.wsLoudOnce = wsLoudOnce;

    function smoothSet(id, newVal, decimals, suffix) { wsPut(id, newVal, decimals, suffix); }
    function smoothSetBytes(id, newBytes) {
        if (newBytes === null || newBytes === undefined) {
            var el = document.getElementById(id);
            if (el) { el.textContent = '-'; }
            return;
        }
        wsPut(id, newBytes, 0, '', fmtUsage);
    }

    function update_from_json(data) {
        const stats = data['stats'];
        const usage_history = data['usage_history'];
        
        /* watashi v12.2.130ag: a reading the server could not take arrives as
           null. It used to be turned into zero by `|| 0`, and the card then
           travelled all the way down to nothing and back up on the next poll,
           which read as the figures jumping about. A missing reading now
           leaves the card exactly as it is. */
        var cpuShown = wsReading(stats.system.cpu_percent);
        smoothSet("cpu-val", cpuShown, 1, "%");
        
        // watashi v12.2.71: prefer the figure the server now sends.
        var memPercent = (stats.system.ram_percent === undefined || stats.system.ram_percent === null)
            ? (stats.system.ram_total > 0 ? (stats.system.ram_used / stats.system.ram_total * 100) : 0)
            : stats.system.ram_percent;
        var memShown = wsReading(memPercent);
        smoothSet("mem-val", memShown, 1, "%");
        
        // watashi v12.2.129.4: the server sends bytes per second over the
        // interval it actually measured. This used to be a counter difference
        // times eight divided by a fixed two seconds: the eight made bits look
        // like bytes, so every speed on this page was eight times too large,
        // and the fixed two seconds meant a late or skipped poll was reported
        // as a burst of traffic that never happened.
        var MB = 1024 * 1024;
        var recvRaw = wsReading(stats.system.net_recv_rate);
        var sendRaw = wsReading(stats.system.net_sent_rate);
        var recvRate = recvRaw === null ? null : recvRaw / MB;
        var sendRate = sendRaw === null ? null : sendRaw / MB;
        var totalRate = (recvRate === null || sendRate === null) ? null : recvRate + sendRate;
        var netShown = totalRate;
        smoothSet("net-val", totalRate, 2, " MB/s");
        smoothSet("in-speed-val", recvRate, 2, " MB/s");
        smoothSet("out-speed-val", sendRate, 2, " MB/s");
        
        var memVal = document.getElementById("mem-usage-val");
        if (memVal) {
            memVal.innerHTML = Number(stats.system.ram_used || 0).toFixed(2) + ' GB <span class="total">/ ' + Number(stats.system.ram_total || 0).toFixed(2) + ' GB</span>';
        }
        var diskVal = document.getElementById("disk-usage-val");
        if (diskVal) {
            diskVal.innerHTML = Number(stats.system.disk_used || 0).toFixed(2) + ' GB <span class="total">/ ' + Number(stats.system.disk_total || 0).toFixed(2) + ' GB</span>';
        }
        
        var swapVal = document.getElementById("swap-usage-val");
        if (swapVal && stats.system.swap_used !== undefined) {
            swapVal.innerHTML = Math.round(stats.system.swap_used) + ' MB <span class="total">/ ' + Math.round(stats.system.swap_total) + ' MB</span>';
        }
        
        smoothSet("threads-val", stats.system.total_connections, 0, "");
        // watashi v12.2.129.4: this card said PANEL MEMORY and showed the size
        // of /opt/watashi-manager on disk. panel_ram is the resident memory of
        // the panel processes, which is what it always claimed to be.
        smoothSet("panel-mem-val", (stats.system.panel_ram !== undefined ? stats.system.panel_ram : 0) * 1024, 1, " MB");
        if (stats.system.panel_ram_share !== undefined) {
            var pmShare = document.getElementById("panel-mem-share");
            if (pmShare) { pmShare.textContent = Number(stats.system.panel_ram_share || 0).toFixed(1) + '%'; }
        }
        
        smoothSet("total-traffic-val", stats.system.net_total_cumulative_GB, 2, " GB");
        /* watashi v12.2.130cp: the two directions, from the same reading */
        smoothSet("traffic-in-val", stats.system.net_recv_cumulative_GB, 2, " GB");
        smoothSet("traffic-out-val", stats.system.net_sent_cumulative_GB, 2, " GB");
        // watashi v12.2.129.4: the users' own total, from the same table the
        // Usage Overview cards and the usage page read, so the two agree.
        if (usage_history && usage_history.total) { smoothSetBytes("consumed-data-val", usage_history.total.usage); }
        
        if (usage_history && usage_history.total && usage_history.total.users !== undefined) {
            document.getElementById("total-users-val").innerText = usage_history.total.users;
        }

        if (usage_history && usage_history.m5 && usage_history.m5.online !== undefined) {
            document.getElementById("active-users-val").innerText = usage_history.m5.online + " فعال";
        }

        if (usage_history) {
            var _totUsers = (usage_history.total && usage_history.total.users !== undefined) ? usage_history.total.users : 0;
            var _setUsage = function (valId, bytes, onlineId, online) {
                if (bytes !== undefined) smoothSetBytes(valId, bytes);
                var o = document.getElementById(onlineId); if (o) o.textContent = (online !== undefined ? online : 0) + " / " + _totUsers;
            };
            if (usage_history.today) _setUsage("usage-today-val", usage_history.today.usage, "usage-today-online", usage_history.today.online);
            if (usage_history.yesterday) _setUsage("usage-yesterday-val", usage_history.yesterday.usage, "usage-yesterday-online", usage_history.yesterday.online);
            if (usage_history.last_30_days) _setUsage("usage-month-val", usage_history.last_30_days.usage, "usage-month-online", usage_history.last_30_days.online);
            if (usage_history.total) _setUsage("usage-total-val", usage_history.total.usage, "usage-total-online", usage_history.total.online);
        }

        if (stats.system.load_avg_1min !== undefined) {
            document.getElementById("load-avg-val").innerText = Number(stats.system.load_avg_1min || 0).toFixed(2) + " | " + Number(stats.system.load_avg_5min || 0).toFixed(2) + " | " + Number(stats.system.load_avg_15min || 0).toFixed(2);
        }

        

        // Populate Top CPU (preview 3 + full list in popup)
        if (stats.top5 && stats.top5.cpu) {
            var cpuItems = [];
            for (let i = 0; i < stats.top5.cpu.length; i++) {
                if (stats.top5.cpu[i][0].trim() !== "" && stats.top5.cpu[i][1] > 0.1) {
                    cpuItems.push({ name: stats.top5.cpu[i][0], val: stats.top5.cpu[i][1].toFixed(1) + "%" });
                }
            }
            lastProcs.cpu = cpuItems;
            renderProcPreview("cpu-processes", cpuItems, "fa-microchip", "cpu");
        }

        // Populate Top Mem (preview 3 + full list in popup)
        if (stats.top5 && stats.top5.ram) {
            var memItems = [];
            let ramTotal = stats.system.ram_total || 1;
            for (let i = 0; i < stats.top5.ram.length; i++) {
                if (stats.top5.ram[i][0].trim() !== "" && stats.top5.ram[i][1] > 0.01) {
                    let pct = (stats.top5.ram[i][1] / ramTotal) * 100;
                    memItems.push({ name: stats.top5.ram[i][0], val: pct.toFixed(1) + "%" });
                }
            }
            lastProcs.mem = memItems;
            renderProcPreview("mem-processes", memItems, "fa-memory", "mem");
        }

        // Populate Disk (Watashi Size)
        if (stats.system.watashi_used !== undefined) {
            document.getElementById("disk-processes").innerHTML = `<span class="proc-item" style="color: #ec4899; background: rgba(236, 72, 153, 0.1);">پوشه پنل: ${Number(stats.system.watashi_used || 0).toFixed(2)} GB</span>`;
        }



        
        if (stats.system.system_uptime !== undefined) {
            document.getElementById("system-uptime-val").innerText = "آپ‌تایم سیستم: " + formatUptime(stats.system.system_uptime);
        }
        if (stats.system.panel_uptime !== undefined) {
            document.getElementById("panel-uptime-val").innerText = "آپ‌تایم پنل: " + formatUptime(stats.system.panel_uptime);
        }
        if (stats.system.xray_uptime !== undefined) {
            document.getElementById("xray-uptime-val").innerText = "آپ‌تایم ایکس‌ری: " + formatUptime(stats.system.xray_uptime);
        }

        // Update Arrays
        // watashi v12.2.84: the lines follow the same settled figures as the
        // numbers above them, so a chart never disagrees with its own card.
        cpuHistory.shift(); cpuHistory.push(cpuShown);
        memHistory.shift(); memHistory.push(memShown);
        netHistory.shift(); netHistory.push(netShown);
        

        // Keep the full-process popup live while it is open
        if (activeProcMetric) { refreshProcessModal(); }

        // Update Charts (staggered across frames so a single 2s tick never blocks
        // the main thread with 4 synchronous chart re-renders at once). The panel
        // bar chart is the heaviest, so it refreshes every other tick.
        // watashi v12.2.89: the second argument is the animate flag. it was
        // false, which is why a new point appeared rather than arrived.
        tickCount++;
        // watashi v12.3.49dev: the pushes are canvas writes now, not
        // apexcharts re-renders - the staggered requestAnimationFrame chain
        // from the old engine only delayed them by frames for nothing.
        cpuSpark.push(cpuShown);
        memSpark.push(memShown);
        netSpark.push(netShown);
        refreshMetricModal();
    }

    wsLoudOnce();

    /* watashi v12.2.129.6: the rings used to appear only when the first stats
       reply came back, which is a couple of seconds after the page opens,
       so the two percentage cards sat there as bare text and then jumped as
       the ring was inserted beside them. They are now built empty, at zero,
       in the very first frame: the grey track is there immediately, the
       layout never shifts, and the arc simply fills when the reading lands.
       The server-rendered figure is carried into the new node so nothing is
       blank while we wait. */
    (function wsPrimeGauges() {
        var ids = Object.keys(WS_KIND);
        for (var i = 0; i < ids.length; i++) {
            if (WS_KIND[ids[i]] !== 'gauge') { continue; }
            var el = document.getElementById(ids[i]);
            if (!el || el.__wsNum) { continue; }
            var shown = el.textContent;
            wsGauge(el, 0).textContent = shown;
        }
    })();

    function wsPullStats() {
        if (document.hidden || isFetching) return; isFetching = true;
        fetch(wsPanelApi('api/v2/admin/server_status/'))
            .then(response => response.json())
            .then(data => {
                update_from_json(data);
            })
            .catch(() => update_from_json(window.wsDemoTick && window.wsDemoTick()))
            .finally(function () { isFetching = false; });
    }

    /* watashi v12.2.129.6: ask once straight away, then on the interval. Waiting
       a full interval for the first reply is what made the rings and the
       live figures look asleep for the first seconds of the page. */
    wsPullStats();
    setInterval(wsPullStats, refresh_s * 1000);

    // watashi v12.2.92: the core versions, on the dashboard.
    // reading the core list on the server means running a shell script, and
    // that call is allowed up to 25 seconds, so it is deliberately kept out
    // of the stats loop above that repeats every couple of seconds. it is
    // asked for once the dashboard has settled, and then only every five
    // minutes, because an installed version does not change on its own.
    (function wsCoreRow() {
        var head = document.getElementById('ws-cores-head');
        var row = document.getElementById('ws-cores-row');
        if (!head || !row) { return; }
        var ASK = wsApi('cores/list');
        var UNKNOWN = "نسخه نامعلوم";
        var OFF_TESTED = "این نسخه‌ای نیست که پنل با آن آزمایش شده است.";
        var GREEN = '#10b981';
        var AMBER = '#f97316';

        function badge(core) {
            var el = document.createElement('div');
            el.className = 'uptime-badge';
            el.style.color = core.off_tested ? AMBER : GREEN;
            if (core.off_tested) { el.title = OFF_TESTED; }
            var name = document.createElement('b');
            // a core name and a version number are always latin. this panel
            // gives a right-to-left direction to any element whose own text
            // reads that way, and a pinned dir is what it steps around, so
            // the two are pinned here and can never be reordered.
            name.setAttribute('dir', 'ltr');
            name.textContent = core.name || '?';
            el.appendChild(name);
            el.appendChild(document.createTextNode(': '));
            var ver = document.createElement('span');
            ver.setAttribute('dir', 'ltr');
            ver.textContent = (core.installed || '').toString() || UNKNOWN;
            el.appendChild(ver);
            return el;
        }

        function paint(cores) {
            var live = [];
            var i;
            for (i = 0; i < cores.length; i++) {
                if (cores[i] && cores[i].present) { live.push(cores[i]); }
            }
            if (!live.length) { return; }
            row.textContent = '';
            for (i = 0; i < live.length; i++) { row.appendChild(badge(live[i])); }
            head.style.display = '';
            row.style.display = '';
        }

        function ask() {
            fetch(ASK, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(function (d) {
                    if (d && d.ok && d.cores && d.cores.length) { paint(d.cores); }
                })
                .catch(function () { /* the row stays hidden, nothing else breaks */ });
        }

        setTimeout(ask, 1500);
        setInterval(ask, 300000);
    })();
