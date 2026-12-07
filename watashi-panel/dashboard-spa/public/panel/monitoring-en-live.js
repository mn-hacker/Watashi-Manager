
// ===== Monitoring page logic (device-based) =====
var INITIAL_USERS = [{"device_count": 3, "devices": [{"app": "v2rayNG", "created_at": "2026-12-07 11:44", "hwid": "A1", "last_seen": "2026-12-07 11:44", "model": "Pixel 7", "name": "Android 14 Pixel 7", "online": true, "operator": "MCI", "os": "Android 14", "usage": 11799857518}, {"app": "Streisand", "created_at": "2026-12-07 11:37", "hwid": "A2", "last_seen": "2026-12-07 11:37", "model": "iPhone 15", "name": "iOS 17 iPhone 15", "online": false, "operator": "Irancell", "os": "iOS 17", "usage": 5493037120}, {"app": "v2rayNG", "created_at": "2026-12-07 11:30", "hwid": "A3", "last_seen": "2026-12-07 11:30", "model": "Galaxy A54", "name": "Android 13 Galaxy A54", "online": false, "operator": "MCI", "os": "Android 13", "usage": 2034458192}], "enabled": true, "enforced": true, "is_active": true, "last_online": "2026-12-07 11:44", "limit": 2, "name": "\u0639\u0644\u06cc", "online": true, "over_limit": true, "total_usage": 19327352832, "uuid": "OwnerbbUUAaUD"}, {"device_count": 2, "devices": [{"app": "Happ", "created_at": "2026-12-07 07:45", "hwid": "H1", "last_seen": "2026-12-07 07:45", "model": "Redmi 10", "name": "Android 13 Redmi 10", "online": true, "operator": "Irancell", "os": "Android 13", "usage": 49094846614}, {"app": "Happ", "created_at": "2026-12-07 07:38", "hwid": "H2", "last_seen": "2026-12-07 07:38", "model": "Redmi 10", "name": "Android 13 Redmi 10", "online": false, "operator": "Irancell", "os": "Android 13", "usage": 22854497562}], "enabled": true, "enforced": false, "is_active": true, "last_online": "2026-12-07 07:45", "limit": 1, "name": "\u0632\u0647\u0631\u0627", "online": false, "over_limit": true, "total_usage": 71949344177, "uuid": "u8"}, {"device_count": 4, "devices": [{"app": "v2rayN", "created_at": "2026-12-07 11:00", "hwid": "E1", "last_seen": "2026-12-07 11:00", "model": "Windows 11", "name": "Windows 11 Windows 11", "online": true, "operator": "MCI", "os": "Windows 11", "usage": 28650296059}, {"app": "v2rayNG", "created_at": "2026-12-07 10:53", "hwid": "E2", "last_seen": "2026-12-07 10:53", "model": "Pixel 6a", "name": "Android 14 Pixel 6a", "online": false, "operator": "MCI", "os": "Android 14", "usage": 13337206786}, {"app": "v2rayNG", "created_at": "2026-12-07 10:46", "hwid": "E3", "last_seen": "2026-12-07 10:46", "model": "Pixel 6a", "name": "Android 14 Pixel 6a", "online": false, "operator": "MCI", "os": "Android 14", "usage": 4939706217}, {"app": "NapsternetV", "created_at": "2026-12-07 10:39", "hwid": "E4", "last_seen": "2026-12-07 10:39", "model": "Nokia 5", "name": "Android 9 Nokia 5", "online": false, "operator": "Shatel", "os": "Android 9", "usage": 2469853108}], "enabled": true, "enforced": false, "is_active": true, "last_online": "2026-12-07 11:00", "limit": 5, "name": "\u062d\u0633\u06cc\u0646", "online": false, "over_limit": false, "total_usage": 49397062172, "uuid": "u5"}, {"device_count": 3, "devices": [{"app": "v2rayN", "created_at": "2026-12-07 11:25", "hwid": "I1", "last_seen": "2026-12-07 11:25", "model": "Windows 10", "name": "Windows 10 Windows 10", "online": true, "operator": "MCI", "os": "Windows 10", "usage": 48516555238}, {"app": "v2rayNG", "created_at": "2026-12-07 11:18", "hwid": "I2", "last_seen": "2026-12-07 11:18", "model": "Pixel 5", "name": "Android 13 Pixel 5", "online": false, "operator": "MCI", "os": "Android 13", "usage": 22585292956}, {"app": "Streisand", "created_at": "2026-12-07 11:11", "hwid": "I3", "last_seen": "2026-12-07 11:11", "model": "iPad 9", "name": "iOS 16 iPad 9", "online": false, "operator": "Irancell", "os": "iOS 16", "usage": 8364923317}], "enabled": true, "enforced": true, "is_active": true, "last_online": "2026-12-07 11:25", "limit": 4, "name": "\u0628\u0627\u0628\u06a9", "online": false, "over_limit": false, "total_usage": 79466771512, "uuid": "u9"}, {"device_count": 2, "devices": [{"app": "Happ", "created_at": "2026-12-07 11:42", "hwid": "B1", "last_seen": "2026-12-07 11:42", "model": "iPhone 13", "name": "iOS 17 iPhone 13", "online": true, "operator": "Irancell", "os": "iOS 17", "usage": 18317614702}, {"app": "Happ", "created_at": "2026-12-07 11:35", "hwid": "B2", "last_seen": "2026-12-07 11:35", "model": "Redmi Note 12", "name": "Android 13 Redmi Note 12", "online": false, "operator": "MCI", "os": "Android 13", "usage": 8527165464}], "enabled": true, "enforced": false, "is_active": true, "last_online": "2026-12-07 11:42", "limit": 3, "name": "\u0645\u0631\u06cc\u0645", "online": false, "over_limit": false, "total_usage": 26844780167, "uuid": "u2"}, {"device_count": 2, "devices": [{"app": "Hiddify", "created_at": "2026-12-07 11:33", "hwid": "D1", "last_seen": "2026-12-07 11:33", "model": "MacBook Pro", "name": "macOS 14 MacBook Pro", "online": true, "operator": "Irancell", "os": "macOS 14", "usage": 28576692006}, {"app": "Hiddify", "created_at": "2026-12-07 11:26", "hwid": "D2", "last_seen": "2026-12-07 11:26", "model": "iPad Air", "name": "iOS 17 iPad Air", "online": false, "operator": "Irancell", "os": "iOS 17", "usage": 13302942830}], "enabled": true, "enforced": false, "is_active": true, "last_online": "2026-12-07 11:33", "limit": 2, "name": "\u0633\u0627\u0631\u0627", "online": false, "over_limit": false, "total_usage": 41879634837, "uuid": "u4"}, {"device_count": 2, "devices": [{"app": "Sing-box", "created_at": "2026-12-07 11:37", "hwid": "F1", "last_seen": "2026-12-07 11:37", "model": "iPhone 12", "name": "iOS 16 iPhone 12", "online": true, "operator": "Irancell", "os": "iOS 16", "usage": 38835769310}, {"app": "Sing-box", "created_at": "2026-12-07 11:30", "hwid": "F2", "last_seen": "2026-12-07 11:30", "model": "iPhone 12", "name": "iOS 16 iPhone 12", "online": false, "operator": "Irancell", "os": "iOS 16", "usage": 18078720196}], "enabled": true, "enforced": true, "is_active": true, "last_online": "2026-12-07 11:37", "limit": 2, "name": "\u0646\u06af\u0627\u0631", "online": false, "over_limit": false, "total_usage": 56914489507, "uuid": "u6"}, {"device_count": 2, "devices": [{"app": "Happ", "created_at": "2026-12-07 11:43", "hwid": "L1", "last_seen": "2026-12-07 11:43", "model": "iPhone 14", "name": "iOS 17 iPhone 14", "online": true, "operator": "Irancell", "os": "iOS 17", "usage": 69613001223}, {"app": "Hiddify", "created_at": "2026-12-07 11:36", "hwid": "L2", "last_seen": "2026-12-07 11:36", "model": "MacBook Air", "name": "macOS 15 MacBook Air", "online": false, "operator": "Irancell", "os": "macOS 15", "usage": 32406052293}], "enabled": true, "enforced": true, "is_active": true, "last_online": "2026-12-07 11:43", "limit": 3, "name": "\u067e\u0631\u06cc\u0633\u0627", "online": true, "over_limit": false, "total_usage": 102019053517, "uuid": "u12"}, {"device_count": 1, "devices": [{"app": "v2rayNG", "created_at": "2026-12-07 11:45", "hwid": "C1", "last_seen": "2026-12-07 11:45", "model": "M311", "name": "Android 12 M311", "online": true, "operator": "Rightel", "os": "Android 12", "usage": 34362207502}], "enabled": true, "enforced": true, "is_active": true, "last_online": "2026-12-07 11:45", "limit": 1, "name": "\u0631\u0636\u0627", "online": true, "over_limit": false, "total_usage": 34362207502, "uuid": "u3"}, {"device_count": 1, "devices": [{"app": "v2rayNG", "created_at": "2026-12-07 09:45", "hwid": "G1", "last_seen": "2026-12-07 09:45", "model": "Galaxy S21", "name": "Android 14 Galaxy S21", "online": true, "operator": "MCI", "os": "Android 14", "usage": 64431916842}], "enabled": true, "enforced": false, "is_active": true, "last_online": "2026-12-07 09:45", "limit": 3, "name": "\u0627\u0645\u06cc\u0631", "online": false, "over_limit": false, "total_usage": 64431916842, "uuid": "u7"}, {"device_count": 1, "devices": [{"app": "Happ", "created_at": "2026-12-07 06:45", "hwid": "J1", "last_seen": "2026-12-07 06:45", "model": "Galaxy A53", "name": "Android 14 Galaxy A53", "online": true, "operator": "Rightel", "os": "Android 14", "usage": 86984198847}], "enabled": true, "enforced": false, "is_active": true, "last_online": "2026-12-07 06:45", "limit": 2, "name": "\u0627\u0644\u0647\u0627\u0645", "online": false, "over_limit": false, "total_usage": 86984198847, "uuid": "u10"}, {"device_count": 1, "devices": [{"app": "v2rayNG", "created_at": "2026-12-07 11:30", "hwid": "K1", "last_seen": "2026-12-07 11:30", "model": "Nova 9", "name": "Android 12 Nova 9", "online": true, "operator": "MCI", "os": "Android 12", "usage": 94501626182}], "enabled": true, "enforced": false, "is_active": true, "last_online": "2026-12-07 11:30", "limit": 1, "name": "\u0633\u06cc\u0646\u0627", "online": false, "over_limit": false, "total_usage": 94501626182, "uuid": "u11"}];
var STATS = {"forced": true, "limit_enabled": true, "total_devices": 24, "total_users": 128, "users_over_limit": 2, "users_with_devices": 12};
var I18N = {
  user: "\u06a9\u0627\u0631\u0628\u0631",
  deviceUsage: "\u0645\u0635\u0631\u0641 \u062f\u0633\u062a\u06af\u0627\u0647",
  devices: "\u062f\u0633\u062a\u06af\u0627\u0647\u200c\u0647\u0627",
  actions: "\u0639\u0645\u0644\u06cc\u0627\u062a",
  online: "\u0622\u0646\u0644\u0627\u06cc\u0646",
  offline: "\u0622\u0641\u0644\u0627\u06cc\u0646",
  active: "\u0641\u0639\u0627\u0644",
  inactive: "\u063a\u06cc\u0631\u0641\u0639\u0627\u0644",
  more: "\u062f\u06cc\u06af\u0631",
  noDevices: "\u0628\u062f\u0648\u0646 \u062f\u0633\u062a\u06af\u0627\u0647",
  overLimit: "\u0628\u06cc\u0634 \u0627\u0632 \u062d\u062f",
  logs: "\u0644\u0627\u06af\u200c\u0647\u0627",
  reset: "\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06cc",
  removeDevice: "\u062d\u0630\u0641 \u062f\u0633\u062a\u06af\u0627\u0647",
  connectedDevices: "\u062f\u0633\u062a\u06af\u0627\u0647\u200c\u0647\u0627\u06cc \u0645\u062a\u0635\u0644",
  sessionTraffic: "\u062a\u0631\u0627\u0641\u06cc\u06a9 \u0646\u0634\u0633\u062a",
  upload: "\u0622\u067e\u0644\u0648\u062f",
  download: "\u062f\u0627\u0646\u0644\u0648\u062f",
  recentDest: "\u0645\u0642\u0635\u062f\u0647\u0627\u06cc \u0627\u062e\u06cc\u0631",
  dailyUsage: "\u0645\u0635\u0631\u0641 \u0631\u0648\u0632\u0627\u0646\u0647 (\u06f7 \u0631\u0648\u0632)",
  status: "\u0648\u0636\u0639\u06cc\u062a",
  loading: "\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc...",
  totalUsage: "\u0645\u0635\u0631\u0641 \u06a9\u0644",
  noLogs: "\u06af\u0632\u0627\u0631\u0634\u06cc \u06cc\u0627\u0641\u062a \u0646\u0634\u062f",
  noDataYet: "\u0647\u0646\u0648\u0632 \u062f\u0627\u062f\u0647\u200c\u0627\u06cc \u0646\u06cc\u0633\u062a",
  otherEntries: "\u0633\u0627\u06cc\u0631",
  lastOnline: "\u0622\u062e\u0631\u06cc\u0646 \u0628\u0627\u0631 \u0622\u0646\u0644\u0627\u06cc\u0646",
  lastSeen: "\u0622\u062e\u0631\u06cc\u0646 \u0627\u062a\u0635\u0627\u0644",
  accountInfo: "\u0627\u0637\u0644\u0627\u0639\u0627\u062a \u062d\u0633\u0627\u0628",
  accountState: "\u0648\u0636\u0639\u06cc\u062a \u062d\u0633\u0627\u0628",
  stateActive: "\u0641\u0639\u0627\u0644",
  stateDisabled: "\u063a\u06cc\u0631\u0641\u0639\u0627\u0644",
  trafficRule: "\u0627\u062c\u0628\u0627\u0631 \u0645\u062d\u062f\u0648\u062f\u06cc\u062a \u062f\u0633\u062a\u06af\u0627\u0647",
  ruleOn: "\u0641\u0639\u0627\u0644",
  ruleOff: "\u063a\u06cc\u0631\u0641\u0639\u0627\u0644",
  devicesAllowed: "\u062f\u0633\u062a\u06af\u0627\u0647 \u0645\u062c\u0627\u0632",
  totalUsage: "\u0645\u0635\u0631\u0641 \u06a9\u0644",
  perDeviceUsage: "\u0645\u0635\u0631\u0641 \u0628\u0647 \u062a\u0641\u06a9\u06cc\u06a9 \u062f\u0633\u062a\u06af\u0627\u0647",
  avgPerDevice: "\u0645\u06cc\u0627\u0646\u06af\u06cc\u0646 \u0647\u0631 \u062f\u0633\u062a\u06af\u0627\u0647",
  biggestDevice: "\u0628\u06cc\u0634\u062a\u0631\u06cc\u0646 \u0645\u0635\u0631\u0641"
};
var KICK_CONFIRM = "\u0622\u06cc\u0627 \u0627\u06cc\u0646 \u062f\u0633\u062a\u06af\u0627\u0647 \u062d\u0630\u0641 \u0634\u0648\u062f\u061f";
var RESET_CONFIRM = "\u0647\u0645\u0647\u200c\u06cc \u062f\u0633\u062a\u06af\u0627\u0647\u200c\u0647\u0627\u06cc \u0627\u06cc\u0646 \u06a9\u0627\u0631\u0628\u0631 \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06cc \u0634\u0648\u0646\u062f\u061f";
var KICK_TITLE = "\u062d\u0630\u0641 \u062f\u0633\u062a\u06af\u0627\u0647";
var RESET_TITLE = "\u0631\u06cc\u0633\u062a \u062f\u0633\u062a\u06af\u0627\u0647\u200c\u0647\u0627";
var REQ_FAILED = "\u062f\u0631\u062e\u0648\u0627\u0633\u062a \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062f";
var REFRESH_MS = 5000;
var API_BASE = wsApi('monitoring-admin/');
var deviceTable;

function esc(x){ return String(x==null?'':x).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function escAttr(x){ return esc(x).replace(/`/g,'&#96;'); }
function pct(count, limit){ var L=(limit&&limit>0)?limit:1; var p=(count/L)*100; return p>100?100:p; }
function fmtBytes(n){ n=Number(n)||0; if(n<1024) return n+' B'; if(n<1048576) return (n/1024).toFixed(1)+' KB'; if(n<1073741824) return (n/1048576).toFixed(1)+' MB'; return (n/1073741824).toFixed(2)+' GB'; }

function toggleRow(rowNum){
  var tr=document.querySelector('tr[data-row="'+rowNum+'"]');
  var detail=document.getElementById('detail-'+rowNum);
  if(!tr||!detail) return;
  var wrapper=detail.querySelector('.detail-wrapper');
  if(tr.classList.contains('expanded')){
    tr.classList.remove('expanded'); if(wrapper) wrapper.classList.remove('open');
    setTimeout(function(){ if(!tr.classList.contains('expanded')) detail.style.display='none'; },350);
  } else {
    document.querySelectorAll('.conn-row.expanded').forEach(function(r){
      var od=document.getElementById('detail-'+r.getAttribute('data-row'));
      if(od){ var ow=od.querySelector('.detail-wrapper'); if(ow) ow.classList.remove('open');
        setTimeout(function(){ if(!r.classList.contains('expanded')) od.style.display='none'; },350); }
      r.classList.remove('expanded');
    });
    tr.classList.add('expanded'); detail.style.display='table-row'; detail.offsetHeight;
    if(wrapper) wrapper.classList.add('open');
    loadDetail(rowNum, tr.getAttribute('data-uuid'));
  }
}

function logIcon(t){
  if(t==='access') return 'fa-globe';
  if(t==='traffic') return 'fa-arrow-right-arrow-left';
  if(t==='daily_usage') return 'fa-chart-column';
  if(t==='error') return 'fa-triangle-exclamation';
  return 'fa-circle-info';
}
function renderLogs(logs){
  var body=document.getElementById('logsBody'); if(!body) return;
  if(!logs||!logs.length){ body.innerHTML='<div class="logs-empty">'+esc(I18N.noLogs)+'</div>'; return; }
  var h='';
  logs.forEach(function(e){
    h+='<div class="log-row log-'+esc(e.type||'')+'"><span class="log-ico"><i class="fa-solid '+logIcon(e.type)+'"></i></span><span class="log-time">'+esc(e.time||'')+'</span><span class="log-msg">'+esc(e.message||'')+'</span></div>';
  });
  body.innerHTML=h;
}
function showLogs(uuid){
  var u=document.getElementById('logsUser'); if(u) u.textContent=uuid;
  var body=document.getElementById('logsBody'); if(body) body.innerHTML='<div class="logs-loading">'+esc(I18N.loading)+'</div>';
  var box=document.getElementById('logsModal'); if(box) box.classList.add('show');
  fetch(API_BASE+'api/user/'+encodeURIComponent(uuid)+'/logs',{headers:{'X-Requested-With':'XMLHttpRequest'}})
    .then(function(r){ return r.json(); }).then(function(res){ renderLogs((res&&res.logs)||[]); })
    .catch(function(){ renderLogs([]); });
}
function closeModal(id){ var el=document.getElementById(id); if(el) el.classList.remove('show'); }
(function(){ var m=document.getElementById('logsModal'); if(m){ m.addEventListener('click',function(e){ if(e.target===this) closeModal('logsModal'); }); } })();

function loadDetail(idx, uuid){
  var d=document.getElementById('detail-'+idx);
  if(!d || d.getAttribute('data-loaded')==='1' || !uuid) return;
  d.setAttribute('data-loaded','1');
  fetch(API_BASE+'api/user/'+encodeURIComponent(uuid)+'/logs',{headers:{'X-Requested-With':'XMLHttpRequest'}})
    .then(function(r){ return r.json(); }).then(function(res){ fillDetail(idx,(res&&res.logs)||[]); })
    .catch(function(){ fillDetail(idx,[]); });
}
function fillDetail(idx, logs){
  var total=null, status=null, daily=[];
  logs.forEach(function(e){
    if(e.type==='total_usage') total=e;
    else if(e.type==='status'){ if(!status) status=e; }
    else if(e.type==='daily_usage') daily.push(e);
  });
  // watashi v12.3.68dev: the live payload now feeds the new zones — the
  // account-state row flips the dot, the hero shows the real total, the split
  // rows get per-device shares, and the wave is drawn in its own host.
  var bytes=(total&&total.details&&total.details.usage!=null)?total.details.usage:null;
  var online=!!(status&&status.details&&status.details.online);
  var dotEl=document.getElementById('account-state-'+idx);
  if(dotEl){
    dotEl.innerHTML='<span class="status-dot '+(online?'green':'gray')+'"></span> '+esc(online?I18N.online:I18N.offline);
  }
  var heroEl=document.getElementById('usage-total-'+idx);
  if(heroEl&&bytes!=null){ heroEl.textContent=fmtBytes(bytes); }
  var dEl=document.getElementById('dest-'+idx);
  if(dEl){ dEl.closest('.detail-section').style.display='none'; }
  var uEl=document.getElementById('usage-'+idx), uDays=document.getElementById('usageDays-'+idx);
  if(uEl){
    var arr=daily.slice().reverse();
    if(!arr.length){ uEl.innerHTML=''; if(uDays) uDays.innerHTML='<span>'+esc(I18N.noDataYet)+'</span>'; }
    else {
      // watashi v12.3.67dev: analytic-style area chart — smooth bezier line,
      // soft gradient fill under it, dashed gridlines, hollow dots with a
      // filled peak, and the peak date highlighted on the axis.
      var max=1; arr.forEach(function(e){ var v=(e.details&&e.details.usage)||0; if(v>max) max=v; });
      var W=300, H=110, PADX=14, TOP=18, BASE=12, n=arr.length;
      var host=uEl.closest('.usage-wave-host')||uEl;
      var pts=arr.map(function(e,i){
        var v=(e.details&&e.details.usage)||0;
        return {
          x: n===1 ? W/2 : PADX + i*(W-2*PADX)/(n-1),
          y: H-BASE-(v/max)*(H-BASE-TOP),
          v: v, d: String((e.details&&e.details.date)||e.time||'').slice(5)
        };
      });
      var peak=0; pts.forEach(function(p,i){ if(p.v>pts[peak].v) peak=i; });
      // smooth path: cubic beziers with horizontal control points
      var line='M '+pts[0].x.toFixed(1)+' '+pts[0].y.toFixed(1);
      for(var i=0;i<pts.length-1;i++){
        var p=pts[i], q=pts[i+1], dx=(q.x-p.x)/2;
        line+=' C '+(p.x+dx).toFixed(1)+' '+p.y.toFixed(1)+' '+(q.x-dx).toFixed(1)+' '+q.y.toFixed(1)+' '+q.x.toFixed(1)+' '+q.y.toFixed(1);
      }
      var area=line+' L '+pts[pts.length-1].x.toFixed(1)+' '+(H-BASE)+' L '+pts[0].x.toFixed(1)+' '+(H-BASE)+' Z';
      // gridlines at 1/2 and 85% of the value range, plus the baseline
      var g1=H-BASE-(H-BASE-TOP)*0.5, g2=H-BASE-(H-BASE-TOP)*0.85;
      var grid='<line class="grid-line" x1="'+PADX+'" y1="'+g1.toFixed(1)+'" x2="'+(W-PADX)+'" y2="'+g1.toFixed(1)+'"/>'
        + '<line class="grid-line" x1="'+PADX+'" y1="'+g2.toFixed(1)+'" x2="'+(W-PADX)+'" y2="'+g2.toFixed(1)+'"/>'
        + '<line x1="'+PADX+'" y1="'+(H-BASE)+'" x2="'+(W-PADX)+'" y2="'+(H-BASE)+'" stroke="rgba(148,163,184,.25)" stroke-width="1"/>';
      var dots=pts.map(function(p,i){
        return '<circle class="point-dot'+(i===peak?' hot':'')+'" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="3.5">'
          + '<title>'+escAttr(fmtBytes(p.v))+' — '+esc(p.d)+'</title></circle>';
      }).join('');
      host.innerHTML='<svg class="usage-wave" viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">'
        + '<defs><linearGradient id="usageAreaGrad-'+idx+'" x1="0" y1="0" x2="0" y2="1">'
        + '<stop offset="0%" stop-color="var(--primary-purple)" stop-opacity="0.7"/>'
        + '<stop offset="70%" stop-color="var(--primary-purple)" stop-opacity="0.08"/>'
        + '<stop offset="100%" stop-color="var(--primary-purple)" stop-opacity="0"/>'
        + '</linearGradient></defs>'
        + grid
        + '<path class="area-fill" fill="url(#usageAreaGrad-'+idx+')" d="'+area+'"/>'
        + '<path class="line-path" d="'+line+'"/>'
        + dots + '</svg>'
        + '<div class="usage-bubble"></div>';
      if(uDays){
        var dl='';
        pts.forEach(function(p,i){ dl+='<span'+(i===peak?' class="peak"':'')+'>'+esc(p.d)+'</span>'; });
        uDays.innerHTML=dl;
      }
      // hover bubble follows the pointer across the chart
      var svg=host.querySelector('.usage-wave'), bubble=host.querySelector('.usage-bubble');
      if(svg&&bubble){
        svg.addEventListener('mousemove', function(ev){
          var r=svg.getBoundingClientRect(), rel=(ev.clientX-r.left)/r.width;
          var i=Math.max(0, Math.min(n-1, Math.round(rel*(n-1))));
          var p=pts[i];
          bubble.textContent=fmtBytes(p.v)+' · '+p.d;
          bubble.style.left=Math.min(80, Math.max(20, p.x/W*100))+'%';
          bubble.style.top='0px'; bubble.style.opacity='1';
        });
        svg.addEventListener('mouseleave', function(){ bubble.style.opacity='0'; });
      }
    }
  }
}

/* Themed dialog and toasts instead of the browser ones: the native popups
   cannot be styled and they freeze and hide the custom cursor. Both helpers
   fall back to the browser version if the theme script is ever missing. */
function wsAsk(opts){
  if (typeof window.wsConfirm === 'function') { return window.wsConfirm(opts); }
  return Promise.resolve(window.confirm((opts && opts.message) || ''));
}
function wsSay(message, kind){
  if (typeof window.wsToast === 'function') { window.wsToast(message, kind || 'info'); return; }
  window.alert(message);
}
function postForm(url, body){
  return fetch(url, { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded','X-Requested-With':'XMLHttpRequest'}, body: body||'' })
    .then(function(r){ return r.json().catch(function(){ return {success:false, message:REQ_FAILED}; }); });
}
function kickDevice(uuid, hwid, btn){
  wsAsk({ title: KICK_TITLE, message: KICK_CONFIRM, confirmText: 'Remove', danger: true }).then(function(agreed){
    if(!agreed) return;
    if(btn) btn.disabled=true;
    postForm(API_BASE+'device/'+encodeURIComponent(uuid)+'/remove', 'hwid='+encodeURIComponent(hwid))
      .then(function(res){ if(res&&res.success){ refreshNow(); } else { if(btn) btn.disabled=false; wsSay((res&&res.message)||REQ_FAILED, 'error'); } })
      .catch(function(){ if(btn) btn.disabled=false; wsSay(REQ_FAILED, 'error'); });
  });
}
function resetDevices(uuid){
  wsAsk({ title: RESET_TITLE, message: RESET_CONFIRM, confirmText: 'Reset', danger: true }).then(function(agreed){
    if(!agreed) return;
    postForm(API_BASE+'user/'+encodeURIComponent(uuid)+'/reset-devices', '')
      .then(function(res){ if(res&&res.success===false&&res.message){ wsSay(res.message, 'error'); } refreshNow(); })
      .catch(function(){ wsSay(REQ_FAILED, 'error'); });
  });
}

function rowHtml(u, idx){
  var over=!!u.over_limit; var count=u.device_count||0;
  var limit=u.limit? u.limit : '\u221e';
  var initial=esc((String(u.name||'?')).charAt(0).toUpperCase());
  var grad=over? '#ef4444, #dc2626' : 'rgb(var(--ws-a-600)), rgb(var(--ws-i))'; // watashi v12.3.44dev: the avatar wears the palette
  // watashi v12.3.55dev: online now comes from user.last_online (the users
  // page system), not from "the user has at least one device".
  var online=!!u.online; var devs=u.devices||[];
  var preview;
  if(devs.length>0){ preview='<span class="device-tag">'+esc(devs[0].name)+'</span>';
    if(devs.length>1){ preview+='<span class="device-more">+'+(devs.length-1)+' '+esc(I18N.more)+'</span>'; }
  } else { preview='<span class="device-tag">'+esc(I18N.noDevices)+'</span>'; }
  var overCell=over? '<span class="status-badge badge-red">\ud83d\udd34 '+esc(I18N.overLimit)+'</span>' : '<span style="color: var(--primary-green); font-size: 12px;">\u2014</span>';
  var actions='<button class="btn btn-sm btn-ghost" onclick="showLogs(\''+escAttr(u.uuid)+'\')"><i class="fa-solid fa-file-lines"></i> '+esc(I18N.logs)+'</button>';
  if(over){ actions+='<button class="btn btn-sm btn-danger" onclick="resetDevices(\''+escAttr(u.uuid)+'\')"><i class="fa-solid fa-ban"></i> '+esc(I18N.reset)+'</button>'; }
  return '<tr class="conn-row'+(over?' over-limit':'')+'" data-row="'+idx+'" data-uuid="'+escAttr(u.uuid)+'" onclick="toggleRow('+idx+')">'
    + '<td><i class="fa-solid fa-chevron-down expand-icon"></i></td>'
    + '<td data-label="'+escAttr(I18N.user)+'"><div class="user-cell"><div class="user-avatar-sm" style="background: linear-gradient(135deg, '+grad+');">'+initial+'</div>'
    +   '<div><div style="font-weight:600;">'+esc(u.name)+'</div><div style="font-size:10px;color:var(--text-muted);">'+esc(u.is_active?I18N.active:I18N.inactive)+'</div></div></div></td>'
    + '<td data-label="'+escAttr(I18N.status)+'"><div class="status-cell"'+(u.last_online?' title="'+escAttr(I18N.lastOnline+': '+u.last_online)+'"':'')+'><div class="status-dot '+(online?'green':'gray')+'"></div> '+esc(online?I18N.online:I18N.offline)+'</div></td>'
    + '<td data-label="'+escAttr(I18N.deviceUsage)+'"><div class="conn-count"><span style="font-weight:600;'+(over?'color:var(--primary-red);':'')+'">'+count+' / '+esc(limit)+'</span>'
    +   '<div class="conn-bar"><div class="conn-bar-fill" style="width:'+pct(count,u.limit)+'%;background:'+(over?'var(--primary-red)':'var(--primary-green)')+';"></div></div></div></td>'
    + '<td data-label="'+escAttr(I18N.devices)+'"><div class="device-list-preview">'+preview+'</div></td>'
    + '<td data-label="'+escAttr(I18N.overLimit)+'">'+overCell+'</td>'
    + '<td data-label="'+escAttr(I18N.actions)+'"><div class="actions-cell" onclick="event.stopPropagation();">'+actions+'</div></td>'
    + '</tr>';
}
function detailHtml(u, idx){
  var devs=u.devices||[]; var items='';
  if(devs.length>0){
    devs.forEach(function(d){
      var tags='';
      if(d.app) tags+='<span class="device-meta-tag"><i class="fa-solid fa-window-restore"></i> '+esc(d.app)+'</span>';
      if(d.operator) tags+='<span class="device-meta-tag"><i class="fa-solid fa-tower-cell"></i> '+esc(d.operator)+'</span>';
      // watashi v12.3.63dev: the per-device status is a real pill chip (dot +
      // label) instead of a bare floating dot, and the last-seen stamp sits
      // on its own line under the tags — the chip answers "which device is
      // live" at a glance when one subscription carries two devices.
      var chip='<span class="device-online '+(d.online?'on':'off')+'"><span class="status-dot '+(d.online?'green':'gray')+'"></span> '+esc(d.online?I18N.online:I18N.offline)+'</span>';
      items+='<li class="device-detail-item"><div class="device-detail-info"><span class="device-name">\ud83d\udcbb '+esc(d.name)+'</span>'
        +'<span class="device-meta">'+chip+tags+'</span>'
        +'<span class="first-seen"'+(d.last_seen?' title="'+escAttr(I18N.lastSeen+': '+d.last_seen)+'"':'')+'>'+(d.online?'':esc(d.last_seen))+'</span></div>'
        +'<button class="device-kick-btn" title="'+escAttr(I18N.removeDevice)+'" onclick="event.stopPropagation();kickDevice(\''+escAttr(u.uuid)+'\',\''+escAttr(d.hwid)+'\',this)"><i class="fa-solid fa-trash-can"></i></button></li>';
    });
  } else { items='<li class="device-detail-item"><span>'+esc(I18N.noDevices)+'</span></li>'; }
  // watashi v12.3.55dev: two dead columns are gone. "Session traffic" and
  // "Recent destinations" never received data (the old daily query died on a
  // missing column), so the modal now shows the two live sections only, with
  // the user's real total usage from the same row the users page reads.
  // watashi v12.3.64dev: the header strip is gone (it was the red-framed row
  // the user circled) — status and total usage live in their own card, and
  // the 7-day daily usage gets a third card with a smooth wave chart. Three
  // cards in one row keep the modal short like the users-page one; the row
  // only grows when the device list really needs the room.
  var totalUsage=u.total_usage||0;
  var load='<div class="detail-loading">'+esc(I18N.loading)+'</div>';
  // watashi v12.3.65dev: the idle placeholder — a flat rail with the same
  // column rhythm, so the card keeps its height while the data is loading
  var wave='<svg class="usage-wave" viewBox="0 0 300 96" preserveAspectRatio="none" aria-hidden="true">'
    + '<line x1="0" y1="90" x2="300" y2="90" stroke="rgba(148,163,184,.18)" stroke-width="1"/></svg>'
    + '<div class="usage-wave-days" id="usageDays-'+idx+'"><span>'+esc(I18N.loading)+'</span></div>';
  var totalUsage=u.total_usage||0;
  var load='<div class="detail-loading">'+esc(I18N.loading)+'</div>';
  // watashi v12.3.68dev: the expanded row drops the card frames — four flat
  // zones separated by vertical hairlines (cells), like a spec sheet. Zones:
  // devices | account info | usage breakdown | 7-day wave.
  var state=!!u.is_active;
  var enforced=!!u.enforced;
  var dcount=u.device_count||devs.length||0;
  var dlimit=u.limit? u.limit : '\u221e';
  // watashi v12.3.80dev: real per-device bytes from the server (each usage
  // round is credited to the devices active in it), biggest first; bars are
  // relative to the user's total.
  var perDevice='';
  if(devs.length){
    devs.slice().sort(function(a,b){ return (b.usage||0)-(a.usage||0); }).forEach(function(d){
      var used=d.usage||0;
      perDevice+='<li class="usage-split-row"><span class="usage-split-name">'+esc(d.name)+'</span>'
        +'<span class="usage-split-bar"><span style="width:'+pct(used,Math.max(totalUsage,1))+'%;"></span></span>'
        +'<span class="usage-split-val">'+esc(fmtBytes(used))+'</span></li>';
    });
  } else { perDevice='<li class="usage-split-row"><span>'+esc(I18N.noDevices)+'</span></li>'; }
  var topUse=0; devs.forEach(function(d){ if((d.usage||0)>topUse) topUse=d.usage||0; });
  var wave='<svg class="usage-wave" viewBox="0 0 300 96" preserveAspectRatio="none" aria-hidden="true">'
    + '<line x1="0" y1="90" x2="300" y2="90" stroke="rgba(148,163,184,.18)" stroke-width="1"/></svg>'
    + '<div class="usage-wave-days" id="usageDays-'+idx+'"><span>'+esc(I18N.loading)+'</span></div>';
  return '<tr class="detail-panel" id="detail-'+idx+'"><td colspan="7"><div class="detail-wrapper"><div class="detail-inner">'
    + '<div class="detail-grid detail-grid-4">'
    + '<div class="detail-zone"><h4><i class="fa-solid fa-network-wired"></i> '+esc(I18N.connectedDevices)+' — '+devs.length+'</h4><div class="zone-body"><ul class="device-detail-list" id="devices-'+idx+'">'+items+'</ul></div></div>'
    + '<div class="detail-zone"><h4><i class="fa-solid fa-id-card"></i> '+esc(I18N.accountInfo)+'</h4><div class="zone-body">'
    +   '<div class="kv-row"><span class="kv-label">'+esc(I18N.accountState)+'</span><span class="kv-val" id="account-state-'+idx+'">'+esc(state?I18N.stateActive:I18N.stateDisabled)+'</span></div>'
    +   '<div class="kv-row"><span class="kv-label">'+esc(I18N.trafficRule)+'</span><span class="kv-val'+(enforced?' warn':'')+'">'+esc(enforced?I18N.ruleOn:I18N.ruleOff)+'</span></div>'
    +   '<div class="kv-row"><span class="kv-label">'+esc(I18N.devicesAllowed)+'</span><span class="kv-val">'+dcount+' / '+esc(dlimit)+'</span></div>'
    +   '<div class="kv-row"><span class="kv-label">'+esc(I18N.lastOnline)+'</span><span class="kv-val">'+esc(u.last_online||'\u2014')+'</span></div>'
    + '</div></div>'
    + '<div class="detail-zone"><h4><i class="fa-solid fa-chart-simple"></i> '+esc(I18N.perDeviceUsage)+'</h4><div class="zone-body">'
    +   '<div class="usage-hero"><span class="usage-hero-num" id="usage-total-'+idx+'">'+(totalUsage?esc(fmtBytes(totalUsage)):load)+'</span><span class="usage-hero-label">'+esc(I18N.totalUsage)+' · '+esc(I18N.biggestDevice)+' '+esc(fmtBytes(topUse))+'</span></div>'
    +   '<ul class="usage-split" id="usage-split-'+idx+'">'+perDevice+'</ul>'
    + '</div></div>'
    + '<div class="detail-zone"><h4><i class="fa-solid fa-chart-line"></i> '+esc(I18N.dailyUsage)+'</h4><div class="zone-body"><div class="usage-wave-wrap"><div id="usage-'+idx+'" class="usage-wave-host">'+wave+'</div></div></div></div>'
    + '</div></div></div></td></tr>';
}

class DeviceTable {
  constructor(){
    this.tbody=document.getElementById('connTableBody');
    this.perPage=5; this.page=1; this.search=''; this.filter='all'; this.data=[];
    var p=document.getElementById('activePagination');
    this.startEl=p.querySelector('[id$="Start"]');
    this.endEl=p.querySelector('[id$="End"]');
    this.totalEl=p.querySelector('[id$="Total"]');
    this.prevBtn=p.querySelector('[id$="Prev"]');
    this.nextBtn=p.querySelector('[id$="Next"]');
    this.numbersEl=p.querySelector('.page-numbers');
    this.countEl=document.getElementById('activeConnCount');
    var self=this;
    var si=document.getElementById('activeConnSearch');
    if(si){ si.addEventListener('input', function(e){ self.search=String(e.target.value||'').toLowerCase(); self.page=1; self.render(); }); }
    this.prevBtn.addEventListener('click', function(){ if(self.page>1){ self.page--; self.render(); } });
    this.nextBtn.addEventListener('click', function(){ var tp=Math.ceil(self.filtered().length/self.perPage)||1; if(self.page<tp){ self.page++; self.render(); } });
    document.querySelectorAll('.filter-chip').forEach(function(chip){
      chip.addEventListener('click', function(){
        document.querySelectorAll('.filter-chip').forEach(function(c){ c.classList.remove('active'); });
        chip.classList.add('active'); self.filter=chip.getAttribute('data-filter'); self.page=1; self.render();
      });
    });
  }
  setData(users){ this.data=Array.isArray(users)?users:[]; this.render(); }
  filtered(){
    var f=this.filter, q=this.search;
    return this.data.filter(function(u){
      if(f==='online' && !u.online) return false;
      if(f==='over' && !u.over_limit) return false;
      // watashi v12.3.50dev: flagged users and the rest of them, side by side
      if(f==='enforced' && !u.enforced) return false;
      if(f==='regular' && u.enforced) return false;
      if(q){ var hay=((u.name||'')+' '+(u.devices||[]).map(function(d){ return d.name+' '+d.os+' '+d.model+' '+d.app+' '+d.operator; }).join(' ')).toLowerCase(); if(hay.indexOf(q)<0) return false; }
      return true;
    });
  }
  render(){
    var rows=this.filtered(); var total=rows.length;
    var totalPages=Math.ceil(total/this.perPage)||1;
    if(this.page>totalPages) this.page=totalPages;
    var start=(this.page-1)*this.perPage; var end=Math.min(start+this.perPage, total);
    var slice=rows.slice(start,end); var html='';
    for(var i=0;i<slice.length;i++){ html+=rowHtml(slice[i], i)+detailHtml(slice[i], i); }
    this.tbody.innerHTML = html || '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text-muted);">'+esc(I18N.noDevices)+'</td></tr>';
    if(this.countEl) this.countEl.textContent=total;
    this.startEl.textContent = total===0?0:start+1;
    this.endEl.textContent = end;
    this.totalEl.textContent = total;
    this.prevBtn.disabled = this.page===1;
    this.nextBtn.disabled = this.page===totalPages;
    this.numbersEl.innerHTML='';
    for(var n=1;n<=totalPages;n++){
      if(totalPages>5 && n!==1 && n!==totalPages && Math.abs(n-this.page)>1){
        if(n===2||n===totalPages-1){ var dot=document.createElement('div'); dot.className='page-num'; dot.textContent='...'; dot.style.cursor='default'; this.numbersEl.appendChild(dot); }
        continue;
      }
      var b=document.createElement('div'); b.className='page-num'+(n===this.page?' active':''); b.textContent=n;
      (function(page){ b.addEventListener('click', function(){ deviceTable.page=page; deviceTable.render(); }); })(n);
      this.numbersEl.appendChild(b);
    }
  }
}

function updateStats(st){
  if(!st) return;
  var a=document.getElementById('statOnlineUsers'); if(a) a.textContent=st.users_with_devices;
  var b=document.getElementById('totalConnections'); if(b) b.textContent=st.total_devices;
  var c=document.getElementById('statOverLimit'); if(c) c.textContent=st.users_over_limit;
  var tot=st.total_users||0, withdev=st.users_with_devices||0;
  var p=tot>0?Math.round(withdev/tot*100):0; if(p>100)p=100;
  var ring=document.getElementById('onlineRing'); if(ring) ring.setAttribute('stroke-dashoffset', (100-p));
  var rl=document.getElementById('onlineRingLabel'); if(rl) rl.textContent=p+'%';
}
function canRefresh(){
  if(document.hidden) return false;
  if(document.querySelector('.conn-row.expanded')) return false;
  if(document.querySelector('.modal-overlay.show')) return false;
  var si=document.getElementById('activeConnSearch');
  if(si && document.activeElement===si) return false;
  return true;
}
function applyData(data){ if(!data) return; if(data.stats) updateStats(data.stats); if(deviceTable) deviceTable.setData(data.users||[]); }
function refreshNow(){ fetch(API_BASE+'api/devices', {headers:{'X-Requested-With':'XMLHttpRequest'}}).then(function(r){ return r.json(); }).then(applyData).catch(function(){}); }
function pollDevices(){ if(canRefresh()) refreshNow(); }

document.addEventListener('DOMContentLoaded', function(){
  deviceTable=new DeviceTable();
  deviceTable.setData(INITIAL_USERS);
  updateStats(STATS);
  setInterval(pollDevices, REFRESH_MS);
});


(function(){
  var OS_DIST = [{"count": 104, "label": "Android"}, {"count": 61, "label": "iOS"}, {"count": 22, "label": "Windows"}, {"count": 9, "label": "macOS"}, {"count": 4, "label": "Linux"}];
  var APP_DIST = [{"count": 71, "label": "v2rayNG"}, {"count": 58, "label": "Happ"}, {"count": 24, "label": "Streisand"}, {"count": 19, "label": "Hiddify"}, {"count": 15, "label": "v2rayN"}, {"count": 13, "label": "Sing-box"}];
  var OP_DIST = [{"count": 82, "label": "MCI"}, {"count": 64, "label": "Irancell"}, {"count": 31, "label": "Rightel"}, {"count": 23, "label": "Shatel"}];
  var DEVICE_TREND = [{"count": 5, "date": "11/08"}, {"count": 10, "date": "11/09"}, {"count": 6, "date": "11/10"}, {"count": 2, "date": "11/11"}, {"count": 7, "date": "11/12"}, {"count": 3, "date": "11/13"}, {"count": 8, "date": "11/14"}, {"count": 4, "date": "11/15"}, {"count": 9, "date": "11/16"}, {"count": 5, "date": "11/17"}, {"count": 10, "date": "11/18"}, {"count": 6, "date": "11/19"}, {"count": 2, "date": "11/20"}, {"count": 7, "date": "11/21"}, {"count": 3, "date": "11/22"}, {"count": 8, "date": "11/23"}, {"count": 4, "date": "11/24"}, {"count": 9, "date": "11/25"}, {"count": 5, "date": "11/26"}, {"count": 10, "date": "11/27"}, {"count": 6, "date": "11/28"}, {"count": 2, "date": "11/29"}, {"count": 7, "date": "11/30"}, {"count": 3, "date": "12/01"}, {"count": 8, "date": "12/02"}, {"count": 1, "date": "12/03"}, {"count": 6, "date": "12/04"}, {"count": 2, "date": "12/05"}, {"count": 7, "date": "12/06"}, {"count": 3, "date": "12/07"}];
  var TREND_LABEL = "\u062f\u0633\u062a\u06af\u0627\u0647\u200c\u0647\u0627\u06cc \u062c\u062f\u06cc\u062f";
  var BULK_RESET_LABEL = "\u0631\u06cc\u0633\u062a \u0647\u0645\u0647\u200c\u06cc \u06a9\u0627\u0631\u0628\u0631\u0627\u0646 \u0628\u06cc\u0634 \u0627\u0632 \u062d\u062f";
  var BULK_RESET_CONFIRM = "\u062f\u0633\u062a\u06af\u0627\u0647\u200c\u0647\u0627\u06cc \u0647\u0645\u0647\u200c\u06cc \u06a9\u0627\u0631\u0628\u0631\u0627\u0646\u0650 \u0628\u06cc\u0634 \u0627\u0632 \u062d\u062f \u0645\u062c\u0627\u0632 \u0631\u06cc\u0633\u062a \u0634\u0648\u0646\u062f\u061f \u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0647\u0645\u0647\u200c\u06cc \u062f\u0633\u062a\u06af\u0627\u0647\u200c\u0647\u0627\u06cc \u062b\u0628\u062a\u200c\u0634\u062f\u0647\u200c\u06cc \u0622\u0646\u200c\u0647\u0627 \u0631\u0627 \u062d\u0630\u0641 \u0645\u06cc\u200c\u06a9\u0646\u062f.";
  var BULK_RESET_TITLE = "\u0635\u0641\u0631 \u06a9\u0631\u062f\u0646 \u0645\u0635\u0631\u0641 \u0647\u0645\u0647\u0654 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646 \u0627\u0632 \u062d\u062f \u06af\u0630\u0634\u062a\u0647";

  function initCharts(){
    if (typeof Chart === 'undefined') { return; }
    var css = getComputedStyle(document.documentElement);
    function cvar(n, fb){ var x = css.getPropertyValue(n); return (x && x.trim()) || fb; }
    var textMuted = cvar('--text-muted', '#94a3b8');
    var borderC = cvar('--border-color', 'rgba(148,163,184,.15)');
    Chart.defaults.color = textMuted;
    var bf = getComputedStyle(document.body).fontFamily; if (bf) { Chart.defaults.font.family = bf; }

    var tEl = document.getElementById('deviceTrendChart');
    if (tEl) {
      new Chart(tEl.getContext('2d'), {
        type: 'bar',
        data: { labels: DEVICE_TREND.map(function(d){ return d.date; }), datasets: [ { label: TREND_LABEL, data: DEVICE_TREND.map(function(d){ return d.count; }), backgroundColor: wsHex('a-600', '#7c3aed'), borderRadius: 5, maxBarThickness: 18 } ] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { intersect: false, mode: 'index' } }, scales: { y: { beginAtZero: true, grid: { color: borderC }, ticks: { color: textMuted, precision: 0 } }, x: { grid: { display: false }, ticks: { color: textMuted, maxTicksLimit: 12, autoSkip: true } } } }
      });
    }

    var oEl = document.getElementById('osDistChart');
    if (oEl) {
      if (OS_DIST && OS_DIST.length) {
        var pal = ['#7c3aed', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#14b8a6', '#64748b'];
        new Chart(oEl.getContext('2d'), {
          type: 'doughnut',
          data: { labels: OS_DIST.map(function(d){ return d.label; }), datasets: [ { data: OS_DIST.map(function(d){ return d.count; }), backgroundColor: pal, borderWidth: 0, hoverOffset: 6 } ] },
          options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { color: textMuted, boxWidth: 12, padding: 14, usePointStyle: true } } } }
        });
      } else {
        oEl.parentNode.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);font-size:13px;">' + (typeof I18N !== 'undefined' && I18N.noDataYet ? I18N.noDataYet : '') + '</div>';
      }
    }

    // watashi v12.3.50dev: the app and the carrier charts, same doughnut, same palette
    function distChart(elId, data) {
      var el = document.getElementById(elId);
      if (!el) { return; }
      if (data && data.length) {
        var pal2 = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#7c3aed', '#14b8a6', '#64748b', '#ef4444', '#8b5cf6', '#0ea5e9'];
        // watashi v12.3.57dev: dozens of tiny slices used to grow a legend that
        // overflowed the card and clipped. The small slices fold into one grey
        // "other" entry (the full list stays in the tooltip), and the legend
        // gets its own scrollable box so any length fits inside the card.
        var I18N_OTHER = (typeof I18N !== 'undefined' && I18N.otherEntries) ? I18N.otherEntries : 'Other';
        var MAX_SLICES = 6;
        var total = data.reduce(function (s, d) { return s + d.count; }, 0) || 1;
        var head = data.slice(0, MAX_SLICES);
        var tail = data.slice(MAX_SLICES);
        var shown = head.map(function (d, i) { return { label: d.label, count: d.count, color: pal2[i % pal2.length] }; });
        if (tail.length === 1) { shown.push({ label: tail[0].label, count: tail[0].count, color: pal2[MAX_SLICES % pal2.length] }); }
        else if (tail.length > 1) {
          shown.push({
            label: I18N_OTHER + ' (' + tail.length + ')',
            count: tail.reduce(function (s, d) { return s + d.count; }, 0),
            color: '#64748b', tails: tail
          });
        }
        var wrap = el.parentNode;
        // watashi v12.3.58dev: the flex-shrunk canvas kept a 250px bitmap under
        // a ~110px box (the legend took the rest) so the doughnut rendered as
        // an ellipse; the chart now gets its own fixed-height box and the wrap
        // is set to auto so the card grows around both
        wrap.style.height = 'auto';
        wrap.innerHTML = '';
        var holder = document.createElement('div');
        holder.className = 'ws-dist-chart';
        wrap.appendChild(holder);
        var canvas = document.createElement('canvas');
        holder.appendChild(canvas);
        var box = document.createElement('div');
        box.className = 'ws-dist-legend';
        wrap.appendChild(box);
        new Chart(canvas.getContext('2d'), {
          type: 'doughnut',
          data: { labels: shown.map(function (d) { return d.label; }), datasets: [ { data: shown.map(function (d) { return d.count; }), backgroundColor: shown.map(function (d) { return d.color; }), borderWidth: 0, hoverOffset: 6 } ] },
          options: { responsive: true, maintainAspectRatio: false, cutout: '62%',
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  title: function (items) { return items[0].label; },
                  label: function (item) {
                    var pct = Math.round(item.parsed / total * 1000) / 10;
                    var d = shown[item.dataIndex];
                    if (d && d.tails) { return d.tails.map(function (t) { return t.label + ': ' + t.count; }); }
                    return d.label + ': ' + d.count + ' (' + pct + '%)';
                  }
                }
              }
            }
          }
        });
        // the scrollable legend: every entry, tiny ones included
        var all = data.map(function (d, i) {
          var folded = null;
          for (var k = 0; k < shown.length; k++) { if (shown[k].label === d.label) { folded = shown[k]; break; } }
          return { label: d.label, count: d.count, color: folded ? folded.color : '#64748b' };
        });
        all.forEach(function (d) {
          var row = document.createElement('div');
          row.className = 'ws-dist-legend-row';
          var dot = document.createElement('span');
          dot.className = 'ws-dist-dot';
          dot.style.background = d.color;
          var name = document.createElement('span');
          name.className = 'ws-dist-name';
          name.textContent = d.label;
          name.title = d.label;
          var val = document.createElement('span');
          val.className = 'ws-dist-val';
          val.textContent = d.count;
          row.appendChild(dot); row.appendChild(name); row.appendChild(val);
          box.appendChild(row);
        });
      } else {
        el.parentNode.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);font-size:13px;">' + (typeof I18N !== 'undefined' && I18N.noDataYet ? I18N.noDataYet : '') + '</div>';
      }
    }
    distChart('appDistChart', APP_DIST);
    distChart('opDistChart', OP_DIST);
  }

  function initBulk(){
    var btn = document.getElementById('bulkResetBtn');
    var lbl = document.getElementById('bulkResetLabel');
    if (!btn) { return; }
    function sync(){
      var el = document.getElementById('statOverLimit');
      var n = parseInt((el && el.textContent) || '0', 10) || 0;
      btn.style.display = n > 0 ? 'inline-flex' : 'none';
      if (lbl) { lbl.textContent = BULK_RESET_LABEL + ' (' + n + ')'; }
    }
    sync();
    setInterval(sync, 3000);
    btn.addEventListener('click', function(){
      wsAsk({ title: BULK_RESET_TITLE, message: BULK_RESET_CONFIRM, confirmText: 'Reset', danger: true }).then(function(agreed){
        if (!agreed) { return; }
        btn.disabled = true;
        var base = (typeof API_BASE !== 'undefined') ? API_BASE : (location.pathname.replace(/\/+$/, '') + '/');
        var failMsg = (typeof REQ_FAILED !== 'undefined') ? REQ_FAILED : 'Request failed';
        fetch(base + 'devices/reset-over-limit', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' }, body: '' })
          .then(function(r){ return r.json(); })
          .then(function(res){ btn.disabled = false; if (res && res.message) { wsSay(res.message, 'info'); } if (typeof refreshNow === 'function') { refreshNow(); } })
          .catch(function(){ btn.disabled = false; wsSay(failMsg, 'error'); });
      });
    });
  }

  function initAll(){ initCharts(); initBulk(); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initAll); } else { initAll(); }
})();

