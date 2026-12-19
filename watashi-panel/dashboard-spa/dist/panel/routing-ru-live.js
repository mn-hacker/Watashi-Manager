
const RT_ROWS = [{"core": "both", "domains": ["geosite:google"], "enable": true, "id": 1, "inbound_tags": [], "ips": [], "network": "both", "order": 1, "ports": "", "protocol": "", "remark": "Google via demo exit", "target": "custom-out-demo"}];
const RT_I18N = {
  saved: "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e",
  deleted: "\u0423\u0434\u0430\u043b\u0435\u043d\u043e",
  failed: "\u041e\u0448\u0438\u0431\u043a\u0430 \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
  newRule: "\u041d\u043e\u0432\u043e\u0435 \u043f\u0440\u0430\u0432\u0438\u043b\u043e",
  editRule: "\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u0430\u0432\u0438\u043b\u043e",
  sure: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u043e \u043f\u0440\u0430\u0432\u0438\u043b\u043e?",
  testing: "\u042f\u0434\u0440\u043e \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0438\u044e\u2026",
};
const RT_API = wsApi('routing/');

function rtShow() { document.getElementById('rtEditModal').classList.add('show'); }
function rtHide() { document.getElementById('rtEditModal').classList.remove('show'); }

function rtSay(kind, text) {
  const bar = document.getElementById('rtBar');
  bar.className = 'rt-bar show ' + (kind || '');
  document.getElementById('rtBarText').textContent = text || '';
}

async function rtPost(path, body) {
  const res = await fetch(RT_API + path, {method: 'POST', headers: {'Content-Type': 'application/json'},
                                           body: JSON.stringify(body || {})});
  return res.json();
}

function rtFind(id) { return RT_ROWS.find(r => r.id === id); }

/* watashi v12.3.58dev: the browser's own shutter is replaced with the panel's
   dropdown. The original select stays in the DOM, hidden, so every reader of
   select.value keeps working; the dropdown only writes the value into it. */
function rtEnhanceSelect(sel) {
  if (sel.dataset.rtEnhanced) return;
  sel.dataset.rtEnhanced = '1';
  sel.classList.add('rt-select-hidden');
  const cont = document.createElement('div');
  cont.className = 'dropdown-container form-dropdown';
  cont.innerHTML = '<div class="dropdown-trigger"><span></span><i class="fa-solid fa-chevron-down"></i></div>' +
                   '<div class="dropdown-menu"></div>';
  sel.parentNode.insertBefore(cont, sel.nextSibling);
  const trigger = cont.querySelector('.dropdown-trigger');
  const label = trigger.querySelector('span');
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
      rtSyncSelect(sel);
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
  rtSyncSelect(sel);
}

function rtSyncSelect(sel) {
  const cont = sel.nextElementSibling;
  if (!cont || !cont.classList.contains('dropdown-container')) return;
  const opt = sel.options[sel.selectedIndex];
  cont.querySelector('.dropdown-trigger span').textContent = opt ? opt.textContent : '';
  cont.querySelectorAll('.dropdown-option').forEach(item =>
    item.classList.toggle('selected', item.dataset.value === sel.value));
}

document.querySelectorAll('#rtEditModal select').forEach(rtEnhanceSelect);
document.addEventListener('click', () => {
  document.querySelectorAll('.dropdown-container.open').forEach(c => c.classList.remove('open'));
});

window.editRow = (id) => {
  const r = rtFind(id); if (!r) return;
  document.getElementById('rtModalTitle').textContent = RT_I18N.editRule;
  document.getElementById('fId').value = r.id;
  document.getElementById('fRemark').value = r.remark || '';
  document.getElementById('fTarget').value = r.target;
  document.getElementById('fCore').value = r.core;
  document.getElementById('fDomains').value = (r.domains || []).join('\n');
  document.getElementById('fIps').value = (r.ips || []).join('\n');
  document.getElementById('fPorts').value = r.ports || '';
  document.getElementById('fProtocol').value = r.protocol || '';
  document.getElementById('fNetwork').value = r.network || 'both';
  document.getElementById('fInbounds').value = (r.inbound_tags || []).join(', ');
  ['fTarget', 'fCore', 'fProtocol', 'fNetwork'].forEach(n => rtSyncSelect(document.getElementById(n)));
  rtShow();
};

window.moveRow = async (id, way) => { await rtPost('move', {id, way}); location.reload(); };
window.toggleRow = async (id) => { await rtPost('toggle', {id}); location.reload(); };
window.deleteRow = async (id) => {
  if (!confirm(RT_I18N.sure)) return;
  await rtPost('delete', {id});
  location.reload();
};

document.getElementById('btnNew').onclick = () => {
  document.getElementById('rtModalTitle').textContent = RT_I18N.newRule;
  for (const el of document.querySelectorAll('#rtEditModal input:not([type=hidden]), #rtEditModal select, #rtEditModal textarea')) {
    el.value = el.tagName === 'SELECT' ? el.options[0].value : '';
  }
  ['fTarget', 'fCore', 'fProtocol', 'fNetwork'].forEach(n => rtSyncSelect(document.getElementById(n)));
  rtShow();
};

document.getElementById('btnSave').onclick = async () => {
  const body = {
    id: document.getElementById('fId').value || null,
    remark: document.getElementById('fRemark').value.trim(),
    target: document.getElementById('fTarget').value,
    core: document.getElementById('fCore').value,
    domains: document.getElementById('fDomains').value.split('\n').map(s => s.trim()).filter(Boolean),
    ips: document.getElementById('fIps').value.split('\n').map(s => s.trim()).filter(Boolean),
    ports: document.getElementById('fPorts').value.trim(),
    protocol: document.getElementById('fProtocol').value,
    network: document.getElementById('fNetwork').value,
    inbound_tags: document.getElementById('fInbounds').value.split(',').map(s => s.trim()).filter(Boolean),
  };
  const res = await rtPost('save', body);
  if (res.success) {
    rtSay('good', RT_I18N.saved);
    setTimeout(() => location.reload(), 400);
  } else {
    const box = document.getElementById('rtErrors');
    box.textContent = res.message || RT_I18N.failed;
    box.classList.add('show');
    rtSay('bad', res.message || RT_I18N.failed);
  }
};

async function testCore(core) {
  rtSay('run', RT_I18N.testing);
  const res = await rtPost('test', {core});
  rtSay(res.success ? 'good' : 'bad', res.message || (res.success ? RT_I18N.saved : RT_I18N.failed));
}
document.getElementById('rtTestX').onclick = () => testCore('xray');
document.getElementById('rtTestS').onclick = () => testCore('singbox');

document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') rtHide(); });
document.getElementById('rtEditModal').addEventListener('click', (ev) => {
  if (ev.target.classList.contains('modal-overlay')) rtHide();
});

