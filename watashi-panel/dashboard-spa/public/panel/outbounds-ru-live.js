
const OB_ROWS = [{"address": "203.0.113.10", "enable": true, "groups": [], "id": 1, "message": "", "node_name": "", "opts": {}, "port": 443, "protocol": "vless", "remark": "Demo exit", "routing_sites": [], "status": "ok", "tag_name": "custom-out-demo"}];
const OB_I18N = {
  saved: "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e",
  deleted: "\u0423\u0434\u0430\u043b\u0435\u043d\u043e",
  failed: "\u041e\u0448\u0438\u0431\u043a\u0430 \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
  newOut: "\u041d\u043e\u0432\u044b\u0439 \u0430\u0443\u0442\u0431\u0430\u0443\u043d\u0434",
  editOut: "\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0430\u0443\u0442\u0431\u0430\u0443\u043d\u0434",
  sure: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u0430\u0443\u0442\u0431\u0430\u0443\u043d\u0434?",
  testing: "\u042f\u0434\u0440\u043e \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u043a\u043e\u043d\u0444\u0438\u0433\u2026",
  probing: "\u042f\u0434\u0440\u043e \u0441\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442 \u0443 \u0432\u044b\u0445\u043e\u0434\u0430 \u0435\u0433\u043e IP\u2026",
};
const OB_API = wsApi('outbounds/');

function obShow() { document.getElementById('obEditModal').classList.add('show'); }
function obHide() { document.getElementById('obEditModal').classList.remove('show'); }

function obSay(kind, text) {
  const bar = document.getElementById('obBar');
  bar.className = 'ob-bar show ' + (kind || '');
  document.getElementById('obBarText').textContent = text || '';
}

async function obPost(path, body) {
  const res = await fetch(OB_API + path, {method: 'POST', headers: {'Content-Type': 'application/json'},
                                          body: JSON.stringify(body || {})});
  return res.json();
}

function obSeg(id, value) {
  const seg = document.getElementById(id);
  seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === value));
}
function obSegVal(id, fallback) {
  const on = document.querySelector('#' + id + ' button.on');
  return on ? on.dataset.v : fallback;
}

function obFind(id) { return OB_ROWS.find(r => r.id === id); }

window.editRow = (id) => {
  const r = obFind(id); if (!r) return;
  document.getElementById('obModalTitle').textContent = OB_I18N.editOut;
  document.getElementById('fId').value = r.id;
  document.getElementById('fRemark').value = r.remark || '';
  document.getElementById('fTag').value = r.tag_name || '';
  document.getElementById('fAddress').value = r.address || '';
  document.getElementById('fPort').value = r.port || 443;
  document.getElementById('fSni').value = (r.settings && r.settings.sni) || '';
  document.getElementById('fUuid').value = (r.settings && (r.settings.uuid || r.settings.password)) || '';
  document.getElementById('fNetwork').value = r.network || 'tcp';
  document.getElementById('fFallbacks').value = (r.fallbacks || []).join(', ');
  const protoSeg = ['vless','vmess','trojan','shadowsocks','socks','http','wireguard'].includes(r.protocol) ? 'segProto' : 'segProtoSb';
  obSeg(protoSeg, r.protocol);
  obSeg('segSecurity', r.security || 'none');
  obShow();
};

window.toggleRow = async (id) => { await obPost('toggle', {id}); location.reload(); };
window.deleteRow = async (id) => {
  if (!confirm(OB_I18N.sure)) return;
  await obPost('delete', {id});
  location.reload();
};

window.testRow = async (id) => {
  obSay('run', OB_I18N.testing);
  const r = obFind(id) || {};
  const res = await obPost('test', r);
  obSay(res.success ? 'good' : 'bad', res.message || (res.success ? OB_I18N.saved : OB_I18N.failed));
};

window.connectRow = async (id) => {
  const cell = document.getElementById('connect-' + id);
  const old = cell ? cell.innerHTML : '';
  if (cell) cell.innerHTML = '<span class="ob-state"><i class="fa-solid fa-spinner fa-spin"></i> …</span>';
  obSay('run', OB_I18N.probing);
  const res = await obPost('connect', {id});
  if (res.success && cell) {
    cell.innerHTML = '<span class="ob-state st-serving"><i class="fa-solid fa-circle-check"></i> ' + (res.exit_ip || '') +
      (res.country ? ' · ' + res.country : '') + ' · ' + (res.latency_ms || 0) + 'ms</span>';
    obSay('good', OB_I18N.saved);
  } else {
    if (cell) cell.innerHTML = '<span class="ob-state st-down"><i class="fa-solid fa-circle-xmark"></i> ' + (OB_I18N.failed) + '</span>';
    obSay('bad', res.message || OB_I18N.failed);
  }
};

document.getElementById('btnNew').onclick = () => {
  document.getElementById('obModalTitle').textContent = OB_I18N.newOut;
  document.getElementById('fId').value = '';
  document.getElementById('fRemark').value = '';
  document.getElementById('fTag').value = '';
  document.getElementById('fAddress').value = '';
  document.getElementById('fPort').value = 443;
  document.getElementById('fSni').value = '';
  document.getElementById('fUuid').value = '';
  document.getElementById('fFallbacks').value = '';
  obSeg('segProto', 'vless'); obSeg('segSecurity', 'none');
  document.getElementById('fNetwork').value = 'tcp';
  obShow();
};

for (const segId of ['segProto', 'segProtoSb', 'segSecurity']) {
  document.getElementById(segId).addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    obSeg(segId, b.dataset.v);
  });
}

document.getElementById('btnSave').onclick = async () => {
  const protocol = obSegVal('segProto') ? obSegVal('segProto') : obSegVal('segProtoSb', 'vless');
  const body = {
    id: document.getElementById('fId').value || null,
    remark: document.getElementById('fRemark').value.trim(),
    tag_name: document.getElementById('fTag').value.trim(),
    protocol: protocol,
    address: document.getElementById('fAddress').value.trim(),
    port: parseInt(document.getElementById('fPort').value) || 443,
    security: obSegVal('segSecurity', 'none'),
    network: document.getElementById('fNetwork').value,
    enable: true,
    settings: {
      sni: document.getElementById('fSni').value.trim(),
      uuid: document.getElementById('fUuid').value.trim(),
      password: document.getElementById('fUuid').value.trim(),
    },
  };
  const res = await obPost('save', body);
  if (res.success) {
    const chain = document.getElementById('fFallbacks').value.split(',').map(s => s.trim()).filter(Boolean);
    if (res.row && res.row.id && chain.length) await obPost('fallbacks', {id: res.row.id, fallbacks: chain});
    obSay('good', OB_I18N.saved);
    setTimeout(() => location.reload(), 350);
  } else {
    obSay('bad', res.message || OB_I18N.failed);
  }
};

document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') obHide(); });

// watashi v12.3.58dev: the browser's own shutter is replaced with the panel's
// dropdown. The original select stays in the DOM, hidden, so every reader of
// select.value keeps working; the dropdown only writes the value into it.
function obSyncSelect(sel) {
  const cont = sel.nextElementSibling;
  if (!cont || !cont.classList.contains('dropdown-container')) return;
  const opt = sel.options[sel.selectedIndex];
  cont.querySelector('.dropdown-trigger span').textContent = opt ? opt.textContent : '';
  cont.querySelectorAll('.dropdown-option').forEach(item =>
    item.classList.toggle('selected', item.dataset.value === sel.value));
}
function obEnhanceSelect(sel) {
  if (sel.dataset.obEnhanced) return;
  sel.dataset.obEnhanced = '1';
  sel.classList.add('ob-select-hidden');
  const cont = document.createElement('div');
  cont.className = 'dropdown-container form-dropdown';
  cont.innerHTML = '<div class="dropdown-trigger"><span></span><i class="fa-solid fa-chevron-down"></i></div>' +
                   '<div class="dropdown-menu"></div>';
  sel.parentNode.insertBefore(cont, sel.nextSibling);
  const trigger = cont.querySelector('.dropdown-trigger');
  const menu = cont.querySelector('.dropdown-menu');
  Array.from(sel.options).forEach(opt => {
    const item = document.createElement('div');
    item.className = 'dropdown-option';
    item.dataset.value = opt.value;
    item.textContent = opt.textContent;
    menu.appendChild(item);
    item.addEventListener('click', (ev) => {
      ev.stopPropagation();
      sel.value = opt.value;
      obSyncSelect(sel);
      cont.classList.remove('open');
      sel.dispatchEvent(new Event('change'));
    });
  });
  trigger.addEventListener('click', (ev) => {
    ev.stopPropagation();
    document.querySelectorAll('.dropdown-container.open').forEach(other => {
      if (other !== cont) other.classList.remove('open');
    });
    if (!cont.classList.contains('open')) {
      const tRect = trigger.getBoundingClientRect();
      const clip = cont.closest('.modal-body') || document.documentElement;
      const cRect = clip.getBoundingClientRect();
      const menuH = menu.scrollHeight || menu.offsetHeight || 200;
      const spaceBelow = cRect.bottom - tRect.bottom;
      const spaceAbove = tRect.top - cRect.top;
      cont.classList.toggle('dropup', spaceBelow < menuH + 16 && spaceAbove > spaceBelow);
    }
    cont.classList.toggle('open');
  });
  const desc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  Object.defineProperty(sel, 'value', {
    get: function () { return desc.get.call(this); },
    set: function (v) { desc.set.call(this, v); obSyncSelect(this); }
  });
  obSyncSelect(sel);
}
document.querySelectorAll('#obEditModal select').forEach(obEnhanceSelect);
document.addEventListener('click', () => {
  document.querySelectorAll('.dropdown-container.open').forEach(c => c.classList.remove('open'));
});

