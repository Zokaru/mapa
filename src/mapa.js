/* Mapa v0.1.0 - interactive map editor/viewer */
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const tpl = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild };
const ov = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

const iconPlus = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M11.252 20.2498C11.252 20.6641 11.5878 20.9999 12.002 20.9999C12.4162 20.9999 12.752 20.6641 12.752 20.2499V12.7498H20.2519C20.6661 12.7498 21.0019 12.414 21.0019 11.9998C21.0019 11.5856 20.6661 11.2498 20.2519 11.2498H12.752V3.74988C12.752 3.33567 12.4162 2.99988 12.002 2.99988C11.5878 2.99988 11.252 3.33566 11.252 3.74988V11.2498H3.75195C3.33774 11.2498 3.00195 11.5856 3.00195 11.9998C3.00195 12.414 3.33774 12.7498 3.75195 12.7498H11.252V20.2498Z" /></svg>';
const iconMinus = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3.75 12.7497C3.33579 12.7497 3 12.414 3 11.9997C3 11.5855 3.33579 11.2498 3.75 11.2498L20.25 11.2498C20.6642 11.2498 21 11.5855 21 11.9997C21 12.414 20.6642 12.7497 20.25 12.7497L3.75 12.7497Z" /></svg>';
const iconCompass = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.6987 9.43377C10.1015 9.63284 9.63284 10.1015 9.43377 10.6987L8.13246 14.6026C7.87187 15.3844 8.61561 16.1281 9.39737 15.8675L13.3013 14.5662C13.8985 14.3672 14.3672 13.8985 14.5662 13.3013L15.8675 9.39737C16.1281 8.61561 15.3844 7.87187 14.6026 8.13246L10.6987 9.43377ZM14.1283 9.87171L11.173 10.8568C11.0237 10.9066 10.9066 11.0237 10.8568 11.173L9.87171 14.1283L12.827 13.1432C12.9763 13.0934 13.0934 12.9763 13.1432 12.827L14.1283 9.87171Z" /><path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM20.5 12C20.5 16.6944 16.6944 20.5 12 20.5C7.30558 20.5 3.5 16.6944 3.5 12C3.5 7.30558 7.30558 3.5 12 3.5C16.6944 3.5 20.5 7.30558 20.5 12Z" /></svg>';
const iconFilter = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 7.24976C3 6.83554 3.33579 6.49976 3.75 6.49976H20.25C20.6642 6.49976 21 6.83554 21 7.24976C21 7.66397 20.6642 7.99976 20.25 7.99976H3.75C3.33579 7.99976 3 7.66397 3 7.24976Z" /><path d="M6 11.9997C6 11.5855 6.33579 11.2497 6.75 11.2497H17.25C17.6642 11.2497 18 11.5855 18 11.9997C18 12.4139 17.6642 12.7497 17.25 12.7497H6.75C6.33579 12.7497 6 12.4139 6 11.9997Z" /><path d="M9.75 15.9998C9.33579 15.9998 9 16.3355 9 16.7498C9 17.164 9.33579 17.4998 9.75 17.4998H14.25C14.6642 17.4998 15 17.164 15 16.7498C15 16.3355 14.6642 15.9998 14.25 15.9998H9.75Z" /></svg>';
const iconClose = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.0121 4.92865C18.305 4.63576 18.7798 4.63576 19.0727 4.92865C19.3656 5.22155 19.3656 5.69642 19.0727 5.98931L13.0623 11.9997L19.0727 18.0101C19.3656 18.303 19.3656 18.7779 19.0727 19.0708C18.7798 19.3637 18.305 19.3637 18.0121 19.0708L12.0016 13.0604L5.99127 19.0707C5.95466 19.1074 5.9152 19.1394 5.87361 19.1669C5.5825 19.3591 5.18689 19.327 4.93061 19.0707C4.63771 18.7779 4.63771 18.303 4.93061 18.0101L10.941 11.9997L4.93061 5.98936C4.63772 5.69647 4.63772 5.22159 4.93061 4.9287C5.2235 4.63581 5.69838 4.63581 5.99127 4.9287L12.0016 10.9391L18.0121 4.92865Z" /></svg>';
const iconChevron = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M8.54487 18.8944L15.4392 12.0001L8.54487 5.10577C8.50825 5.06916 8.47622 5.0297 8.44876 4.98811C8.38491 4.89141 8.34581 4.78318 8.33145 4.67235C8.32728 4.64019 8.3252 4.60781 8.3252 4.57544C8.3252 4.40646 8.38194 4.23749 8.49544 4.09955C8.51087 4.08081 8.52734 4.06263 8.54487 4.04511C8.55859 4.03138 8.57272 4.01829 8.58722 4.00585C8.88188 3.75286 9.32636 3.76595 9.60553 4.04511L17.0301 11.4697C17.1708 11.6104 17.2498 11.8012 17.2498 12.0001C17.2498 12.199 17.1708 12.3897 17.0301 12.5304L9.60553 19.955C9.56891 19.9916 9.52946 20.0237 9.48787 20.0511C9.19676 20.2433 8.80115 20.2113 8.54487 19.955C8.50825 19.9184 8.47622 19.8789 8.44876 19.8374C8.25655 19.5462 8.28858 19.1506 8.54487 18.8944Z" /></svg>';
const iconEye = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M16.0001 12C16.0001 14.2091 14.2092 16 12.0001 16C9.79097 16 8.0001 14.2091 8.0001 12C8.0001 9.79086 9.79097 8 12.0001 8C14.2092 8 16.0001 9.79086 16.0001 12ZM14.5001 12C14.5001 13.3807 13.3808 14.5 12.0001 14.5C10.6194 14.5 9.5001 13.3807 9.5001 12C9.5001 10.6193 10.6194 9.5 12.0001 9.5C13.3808 9.5 14.5001 10.6193 14.5001 12Z" /><path fill-rule="evenodd" clip-rule="evenodd" d="M22.6059 12.7781C22.8745 12.2893 22.8745 11.7107 22.6059 11.2219C21.5011 9.21142 18.0534 4 12.0001 4C5.94677 4 2.49915 9.21141 1.39435 11.2219C1.12571 11.7107 1.12571 12.2893 1.39435 12.7781C2.49915 14.7886 5.94677 20 12.0001 20C18.0534 20 21.5011 14.7886 22.6059 12.7781ZM18.1648 16.0196C19.744 14.6224 20.7838 12.9792 21.2913 12.0557C21.3043 12.0319 21.3073 12.0135 21.3073 12C21.3073 11.9865 21.3043 11.9681 21.2913 11.9443C20.7838 11.0208 19.744 9.3776 18.1648 7.98045C16.5983 6.59458 14.5621 5.5 12.0001 5.5C9.43809 5.5 7.40191 6.59458 5.83546 7.98045C4.25626 9.3776 3.21643 11.0208 2.70894 11.9443C2.69587 11.9681 2.69287 11.9865 2.69287 12C2.69287 12.0135 2.69587 12.0319 2.70894 12.0557C3.21643 12.9792 4.25626 14.6224 5.83546 16.0196C7.40191 17.4054 9.43809 18.5 12.0001 18.5C14.5621 18.5 16.5983 17.4054 18.1648 16.0196Z" /></svg>';
const iconPen = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M20.8358 8.16416L8.58579 20.4142C8.21071 20.7892 7.70201 20.9999 7.17157 20.9999H4C3.44772 20.9999 3 20.5522 3 19.9999V16.8284C3 16.2979 3.21071 15.7892 3.58579 15.4142L15.8358 3.16416C16.6168 2.38311 17.8832 2.38311 18.6642 3.16416L20.8358 5.33573C21.6168 6.11678 21.6168 7.38311 20.8358 8.16416ZM14.3916 6.72967L17.2703 9.60835L7.52513 19.3535C7.43136 19.4473 7.30418 19.4999 7.17157 19.4999H4.5V16.8284C4.5 16.6958 4.55268 16.5686 4.64645 16.4748L14.3916 6.72967ZM15.4523 5.669L18.3309 8.54769L19.7751 7.1035C19.9704 6.90824 19.9704 6.59165 19.7751 6.39639L17.6036 4.22482C17.4083 4.02955 17.0917 4.02955 16.8965 4.22482L15.4523 5.669Z" /></svg>';
const iconGear = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.0002 16C14.2094 16 16.0002 14.2091 16.0002 12C16.0002 9.79086 14.2094 8 12.0002 8C9.79109 8 8.00023 9.79086 8.00023 12C8.00023 14.2091 9.79109 16 12.0002 16ZM12.0002 14.5C13.3809 14.5 14.5002 13.3807 14.5002 12C14.5002 10.6193 13.3809 9.5 12.0002 9.5C10.6195 9.5 9.50023 10.6193 9.50023 12C9.50023 13.3807 10.6195 14.5 12.0002 14.5Z" /><path fill-rule="evenodd" clip-rule="evenodd" d="M15.1182 1.86489L15.5203 4.81406C15.8475 4.97464 16.1621 5.1569 16.4623 5.35898L19.2185 4.23223C19.6814 4.043 20.2129 4.2248 20.463 4.65787L22.5901 8.34213C22.8401 8.77521 22.7318 9.3264 22.3365 9.63266L19.9821 11.4566C19.9941 11.6362 20.0002 11.8174 20.0002 12C20.0002 12.1826 19.9941 12.3638 19.9821 12.5434L22.3365 14.3673C22.7318 14.6736 22.8401 15.2248 22.5901 15.6579L20.463 19.3421C20.2129 19.7752 19.6814 19.957 19.2185 19.7678L16.4623 18.641C16.1621 18.8431 15.8475 19.0254 15.5203 19.1859L15.1182 22.1351C15.0506 22.6306 14.6274 23 14.1273 23H9.87313C9.37306 23 8.94987 22.6306 8.8823 22.1351L8.48014 19.1859C8.15296 19.0254 7.83835 18.8431 7.53818 18.641L4.78195 19.7678C4.31907 19.957 3.78756 19.7752 3.53752 19.3421L1.41042 15.6579C1.16038 15.2248 1.26869 14.6736 1.66401 14.3673L4.01841 12.5434C4.00636 12.3638 4.00025 12.1826 4.00025 12C4.00025 11.8174 4.00636 11.6362 4.01841 11.4566L1.66401 9.63266C1.26869 9.3264 1.16038 8.77521 1.41041 8.34213L3.53752 4.65787C3.78755 4.2248 4.31906 4.043 4.78195 4.23223L7.53818 5.35898C7.83835 5.1569 8.15296 4.97464 8.48014 4.81406L8.8823 1.86489C8.94987 1.3694 9.37306 1 9.87313 1H14.1273C14.6274 1 15.0506 1.3694 15.1182 1.86489ZM14.1421 5.80854L14.8595 6.16063C15.1251 6.29098 15.3806 6.43902 15.6246 6.60328L16.2888 7.05042L19.3822 5.78584L21.0728 8.71416L18.432 10.76L18.4854 11.557C18.4952 11.7032 18.5002 11.8509 18.5002 12C18.5002 12.1491 18.4952 12.2968 18.4854 12.443L18.432 13.24L21.0728 15.2858L19.3822 18.2142L16.2888 16.9496L15.6246 17.3967C15.3806 17.561 15.1251 17.709 14.8595 17.8394L14.1421 18.1915L13.6909 21.5H10.3096L9.85841 18.1915L9.14101 17.8394C8.87543 17.709 8.61987 17.561 8.37587 17.3967L7.7117 16.9496L4.61834 18.2142L2.92768 15.2858L5.5685 13.24L5.51505 12.443C5.50524 12.2968 5.50024 12.1491 5.50024 12C5.50024 11.8509 5.50524 11.7032 5.51505 11.557L5.5685 10.76L2.92767 8.71416L4.61834 5.78584L7.7117 7.05042L8.37587 6.60328C8.61986 6.43902 8.87543 6.29098 9.14102 6.16063L9.85841 5.80854L10.3096 2.5H13.6909L14.1421 5.80854Z" /></svg>';
const iconDownload = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.7511 13.1888L15.9404 9.99953C16.2333 9.70663 16.7081 9.70663 17.001 9.99953C17.2939 10.2924 17.2939 10.7673 17.001 11.0602L12.5314 15.5298C12.3907 15.6705 12.2 15.7495 12.0011 15.7495C11.8021 15.7495 11.6114 15.6705 11.4707 15.5298L7.00103 11.0601C6.70814 10.7673 6.70814 10.2924 7.00103 9.99949C7.29393 9.70659 7.7688 9.70659 8.06169 9.99949L11.2511 13.1888V2.74951C11.2511 2.72362 11.2524 2.69804 11.2549 2.67283C11.2933 2.29464 11.6127 1.99951 12.0011 1.99951C12.4153 1.99951 12.7511 2.3353 12.7511 2.74951V13.1888Z" /><path d="M4.75098 14.7498C4.75098 14.3355 4.41519 13.9998 4.00098 13.9998C3.58676 13.9998 3.25098 14.3355 3.25098 14.7498V18.9998C3.25098 19.9662 4.03448 20.7497 5.00098 20.7497H19.001C19.9675 20.7497 20.751 19.9662 20.751 18.9998V14.7498C20.751 14.3355 20.4152 13.9998 20.001 13.9998C19.5868 13.9998 19.251 14.3355 19.251 14.7498V18.9998C19.251 19.1378 19.139 19.2498 19.001 19.2498H5.00098C4.86291 19.2498 4.75098 19.1378 4.75098 18.9998V14.7498Z" /></svg>';
const iconSearch = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.502 2.24976C5.9456 2.24976 2.25195 5.94341 2.25195 10.4998C2.25195 15.0561 5.9456 18.7498 10.502 18.7498C12.5098 18.7498 14.351 18.0317 15.7812 16.8397L20.9413 21.9998C21.2342 22.2927 21.7091 22.2927 22.002 21.9998C22.2948 21.7069 22.2948 21.232 22.002 20.9391L16.8419 15.779C18.0339 14.3488 18.752 12.5076 18.752 10.4998C18.752 5.94341 15.0583 2.24976 10.502 2.24976ZM3.75195 10.4998C3.75195 6.77183 6.77403 3.74976 10.502 3.74976C14.2299 3.74976 17.252 6.77183 17.252 10.4998C17.252 12.3639 16.4973 14.0504 15.2749 15.2727C14.0526 16.4951 12.3661 17.2498 10.502 17.2498C6.77403 17.2498 3.75195 14.2277 3.75195 10.4998Z" /></svg>';

class Mapa {
  static VERSION = '0.2.0';
  /* URL of the file that called new Mapa(): first stack frame outside mapa.js. Falls back to the page URL. */
  static callerBase() {
    const urls = (new Error().stack || '').match(/(?:https?|file):\/\/[^\s)]+?(?=:\d+:\d+)/g) || [];
    return urls.find(u => u !== urls[0]) || document.baseURI;
  }
  static U = { km: { k: 1, l: 'km' }, m: { k: 1000, l: 'm' }, mi: { k: .621371, l: 'mi' }, nmi: { k: .539957, l: 'nmi' } };
  constructor(sel, o = {}) {
    this.root = typeof sel === 'string' ? document.querySelector(sel) : sel;
    this.o = { unit: 'km', edit: false, ...o };
    if (!Mapa.U[this.o.unit]) this.o.unit = 'km';
    const base = Mapa.callerBase(), abs = p => new URL(p, base).href;
    if (this.o.data) this.o.data = abs(this.o.data);
    if (this.o.vaultIndex) this.o.vaultIndex = abs(this.o.vaultIndex);
    this.o.maps = (this.o.maps || []).map(m => ({ name: m.name || 'Map', path: abs(m.path) }));
    this.hidden = new Set(); this.mi = 0;
    this.key = 'mapa:' + this.o.data;
    this.mode = 'view'; this.sel = null; this.draft = null; this.placing = false; this.ptr = new Map(); this.pins = {}; this.moved = 0; this.allAreas = false; this.verts = false; this.vbak = null; this.vdrag = null;
    this.d = { name: 'Untitled map', width: 100, height: 100, obsidian: '', categories: [], locations: [] };
    this.v = { x: 50, y: 50, z: 1, r: 0 };
    this.ui(); this.load();
  }
  q(s) { return this.root.querySelector(s) }
  get U() { return Mapa.U[this.o.unit] }
  get L() { return this.draft ? [...this.d.locations, this.draft] : this.d.locations }
  get hk() { return this.d.width * this.ih / this.iw }
  cat(id) { return this.d.categories.find(c => c.id === id) }
  save() { this.d.height = Math.round(this.hk || this.d.height); try { localStorage.setItem(this.key, JSON.stringify(this.d, null, 1)) } catch { } }
  err(m) { const e = this.q('.m-error'); e.hidden = false; e.textContent = m }

  ui() {
    const r = this.root; r.classList.add('mapa');
    r.innerHTML = `<div class="m-stage"><img class="m-img" alt=""><svg class="m-area"></svg><div class="m-pins"></div><div class="m-verts"></div></div>
  <div class="m-tl">
  <button data-a="mode" class="m-btn m-btn-mode" title="Toggle edit mode"><span class="m-btn-mode-view">${iconEye}</span><span class="m-btn-mode-edit">${iconPen}</span></button>
  <div class="m-logo"><h1 id="m-title" class="m-title">Mapa</h1><small class="m-version">Mapa v${Mapa.VERSION}</small></div>
  <button data-a="settings" class="m-btn m-btn-square" title="Settings">${iconGear} </button>
  </div>
  <div class="m-tr">
  <button data-a="new" class="m-btn m-new-loc"></button>
  <button data-a="filter" class="m-btn m-btn-square" title="Filter">${iconFilter}</button></div>
  <div class="m-filter" hidden>
  </div>
  <div class="m-br">
  <button data-a="north" hidden title="Reset rotation" aria-label="Reset rotation" class="m-btn m-btn-square">${iconCompass}</button>
  <button data-a="in" title="Zoom in" aria-label="Zoom in" class="m-btn m-btn-square">${iconPlus}</button>
  <button data-a="out" title="Zoom out" aria-label="Zoom out" class="m-btn m-btn-square">${iconMinus}</button>
  </div>
  <div class="m-bl">
  <div class="m-maps"></div>
  <div class="m-scale"><i></i><span></span></div>
  </div>
  <div class="m-coords" aria-live="off"></div>
  <p class="m-instr m-new-pin-instr hidden">Click anywhere on the map to place the new marker.</p>
  <p class="m-instr m-instr-h m-vert-instr hidden"><span>Click anywhere on the map to add vertices. Drag the dots to move them; double-click a dot to remove it.</span><span class="m-instr-btnCont"><button data-a="vsave" class="m-btn pri">Save</button><button data-a="vcancel" class="m-btn">Cancel</button></span></p>
  <button class="m-btn m-tab" data-a="side" aria-label="Toggle sidebar">${iconChevron}</button>
  <div class="m-side">
  <section class="m-search">${iconSearch}<input class="m-input" placeholder="Search locations"><ul class="m-search-results"></ul></section>
  <button data-a="sidem" class="m-btn m-btn-square m-side-close-m" aria-label="Close sidebar">${iconClose}</button>
  <section class="m-det"></section>
  </div>
  <div class="m-error" hidden></div><dialog id="mapa-dialog" class="m-dialog"></dialog>`;
    r.addEventListener('click', e => {
      if (!e.target.closest('.m-filter,[data-a=filter]')) this.q('.m-filter').hidden = true;
      const n = e.target.closest('[data-note]');
      if (n) { e.preventDefault(); const d = this.q('.m-doc'); d.innerHTML = '<p>Loading…</p>'; this.fetchDoc(`[[${n.dataset.note}]]`, n.dataset.from || '').then(h => d.innerHTML = h); return }
      const li = e.target.closest('.m-search button');
      if (li) { this.select(li.dataset.id, true); this.q('.m-search ul').innerHTML = ''; this.q('.m-search input').value = ''; return }
      const b = e.target.closest('[data-a]'); if (b) this.act(b.dataset.a, b)
    });
    this.q('.m-filter').addEventListener('change', e => {
      const t = e.target, C = this.d.categories;
      if (t.hasAttribute('data-areas')) { this.allAreas = t.checked; this.buildFilter(); this.render(); return }
      if (t.hasAttribute('data-all')) this.hidden = new Set(t.checked ? [] : C.map(c => c.id));
      else t.checked ? this.hidden.delete(t.dataset.cat) : this.hidden.add(t.dataset.cat);
      if (this.sel && !this.draft && this.hidden.has(this.sel.category)) { this.sel = null; this.renderDet() }
      this.buildFilter(); this.render()
    });
    const inp = this.q('.m-search input');
    inp.addEventListener('input', () => {
      const t = inp.value.trim().toLowerCase();
      this.q('.m-search ul').innerHTML = t ? this.d.locations.filter(l => !this.hidden.has(l.category) && l.name.toLowerCase().includes(t)).slice(0, 8).map(l => `<li><button class="m-btn" data-id="${l.id}">${esc(l.name)}<small>${esc(this.cat(l.category)?.name || '')}</small></button></li>`).join('') || '<li class="none">No matches</li>' : ''
    });
    this.q('.m-det').addEventListener('change', e => {
      const f = e.target.dataset.f; if (!f || !this.sel) return; let v = e.target.value; const k = this.U.k;
      if (f === 'x' || f === 'y') v = +v / k;
      else if (f === 'area') v = v.split('\n').map(s => s.split(',').map(n => +n / k)).filter(a => a.length === 2 && a.every(isFinite));
      this.sel[f] = v; if (!this.draft) this.save(); this.syncPins(); this.doc()
    });
    this.q('.m-dialog').addEventListener('change', e => {
      const t = e.target, d = this.d, k = this.U.k;
      if (t.dataset.s) {
        const s = t.dataset.s;
        if (s === 'width') d.width = +t.value / k; else if (s === 'height') d.width = +t.value / k * this.iw / this.ih; else { d[s] = t.value; if (s === 'obsidian') this._vault = this._ix = null }
        this.openSettings()
      }
      else if (t.dataset.k) { const c = this.cat(t.closest('[data-c]').dataset.c); c[t.dataset.k] = t.value }
      this.save(); this.buildFilter(); this.syncPins(); this.renderDet()
    });
    new ResizeObserver(() => this.render()).observe(r);
    this.updateUI();
  }

  act(a, b) {
    const d = this.d;
    switch(a) {
      case 'mode': this.vend(false); this.mode = this.mode === 'edit' ? 'view' : 'edit'; this.placing = false; this.q('.m-new-pin-instr').classList.add("hidden"); this.draft = null; this.q('.m-new-loc').disabled = false; if (this.sel && !d.locations.includes(this.sel)) this.sel = null; this.syncPins(); this.renderDet(); break;
      case 'new': this.vend(false); this.placing = !this.placing; this.q('.m-new-pin-instr').classList.toggle("hidden"); this.draft = null; this.sel = null; this.syncPins(); this.renderDet(); break;
      case 'vert': if (!this.sel || this.verts) break; this.q('.m-new-loc').disabled = true; this.sel.area ||= []; this.vbak = this.sel.area.map(p => [...p]); this.verts = true; this.root.classList.remove('open'); this.render(); break;
      case 'vsave': this.vend(true); this.q('.m-new-loc').disabled = false; break;
      case 'vcancel': this.vend(false); this.q('.m-new-loc').disabled = false; this.root.classList.add('open'); break;
      case 'settings': this.openSettings(); break;
      case 'in': this.zoomBy(1.5); break;
      case 'out': this.zoomBy(1 / 1.5); break;
      case 'north': this.v.r = 0; this.v.z = this.clamp(this.v.z); this.render(); break;
      case 'filter': const f = this.q('.m-filter'); f.hidden = !f.hidden; if (!f.hidden) this.buildFilter(); break;
      case 'map': this.mi = +b.dataset.i; this.q('.m-img').src = this.o.maps[this.mi].path; this.mapBtns(); break;
      case 'side': this.root.classList.toggle('open'); break;
      case 'sidem': this.root.classList.toggle('open'); break;
      case 'save': this.vend(true); const l = this.draft; l.name = l.name.trim() || 'Untitled'; d.locations.push(l); this.draft = null; this.sel = l; this.save(); this.syncPins(); this.renderDet(); break;
      case 'cancelnew': this.vend(false); this.q('.m-new-pin-instr').classList.remove("hidden"); this.draft = null; this.sel = null; this.placing = true; this.root.classList.remove('open'); this.syncPins(); this.renderDet(); break;
      case 'del': this.vend(false); if (confirm(`Delete "${this.sel.name}"?`)) { d.locations = d.locations.filter(l => l !== this.sel); this.sel = null; this.save(); this.syncPins(); this.renderDet(); } break;
      case 'addcat': d.categories.push({ id: uid(), name: 'New category', color: '#888888' }); this.save(); this.openSettings(); break;
      case 'delcat': if (d.categories.length < 2) return; const id = b.closest('[data-c]').dataset.c; d.categories = d.categories.filter(c => c.id !== id); d.locations.forEach(l => { if (l.category === id) l.category = d.categories[0].id }); this.save(); this.syncPins(); this.openSettings(); break;
      case 'export': const u = URL.createObjectURL(new Blob([JSON.stringify(d, null, 1)], { type: 'text/plain' })), x = document.createElement('a'); x.href = u; x.download = (d.name || 'map') + '.mapa.json'; x.click(); URL.revokeObjectURL(u); break;
      case 'close': this.q('.m-dialog').close(); break;
      default: break;
    }
    this.updateUI();
  }

  updateUI() {
    const e = this.mode === 'edit', s = a => this.q(`[data-a=${a}]`);
    s('mode').hidden = !this.o.edit; e ? s('mode').classList.add('edit') : s('mode').classList.remove('edit');
    s('settings').hidden = !e; s('new').hidden = !e; s('new').innerHTML = this.placing ? iconClose + '<span>Cancel</span>' : iconPlus + '<span>New location</span>';
    this.q('.m-stage').classList.toggle('put', this.placing || this.verts);
    this.q('.m-vert-instr').classList.toggle('hidden', !this.verts);
    const vb = this.q('[data-a=vert]'); if (vb) vb.disabled = this.verts;
  }

  async load() {
    try {
      let t = null; try { t = localStorage.getItem(this.key) } catch { }
      if (!t) { const r = await fetch(this.o.data); if (!r.ok) throw 0; t = await r.text() }
      Object.assign(this.d, JSON.parse(t))
    }
    catch { this.d.categories = [{ id: uid(), name: 'Place', color: '#1f6f8b' }]; this.save() }
    const M = this.o.maps, ims = await Promise.all(M.map(m => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = m.path })));
    const bad = ims.findIndex(i => !i);
    if (!M.length || bad >= 0) return this.err('Map image not found: ' + (M[bad]?.path || 'no "maps" given'));
    const w = ims[0].naturalWidth, h = ims[0].naturalHeight;
    if (ims.some(i => i.naturalWidth !== w || i.naturalHeight !== h)) return this.err('All map images must have the same dimensions.');
    this.iw = w || 1000; this.ih = h || this.iw * (this.d.height / this.d.width || .7);
    const img = this.q('.m-img'); img.style.width = this.iw + 'px'; img.style.height = this.ih + 'px'; img.src = M[0].path;
    this.d.height = Math.round(this.hk); this.fit(); this.bind(); this.mapBtns(); this.buildFilter(); this.syncPins();
    document.getElementById("m-title").innerHTML = this.d.name
  }
  mapBtns() {
    const M = this.o.maps; this.root.classList.toggle('multi', M.length > 1);
    this.q('.m-maps').innerHTML = M.length > 1 ? M.map((m, i) => `<button data-a="map" data-i="${i}" title="${esc(m.name)}" aria-label="${esc(m.name)}" class="m-btn${i === this.mi ? ' cur' : ''}"><img src="${esc(m.path)}" alt=""></button>`).join('') : '';
  }
  buildFilter() {
    const f = this.q('.m-filter'), C = this.d.categories, n = C.filter(c => !this.hidden.has(c.id)).length;
    f.innerHTML = `<label class="all"><input type="checkbox" data-all${n === C.length ? ' checked' : ''}> All categories</label>` + C.map(c => `<label><input type="checkbox" data-cat="${c.id}"${this.hidden.has(c.id) ? '' : ' checked'}><span class="chip" style="background:${esc(c.color)}"></span>${esc(c.name)}</label>`).join('') + `<label class="m-areas"><input type="checkbox" data-areas${this.allAreas ? ' checked' : ''}> Show all areas</label>`;
    f.querySelector('[data-all]').indeterminate = n > 0 && n < C.length;
    this.q('[data-a=filter]').classList.toggle('pri', n < C.length || this.allAreas);
  }
  fit() {
    const s = this.q('.m-stage'), z = Math.min(s.clientWidth / this.d.width, s.clientHeight / this.hk) * .9;
    this.zfit = z; this.v = { x: this.d.width / 2, y: this.hk / 2, z, r: 0 }
  }
  /* Min zoom = whole map (at the current rotation) fits the viewport, with extra breathing room. Depends on map size, viewport size and rotation. */
  minZoom() {
    this.size(); if (!this.W || !this.H) return this.zfit * .3;
    const w = this.d.width, h = this.hk, a = this.v.r * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
    return Math.min(this.W / (w * c + h * s), this.H / (w * s + h * c)) * .5
  }
  clamp(z) { return Math.min(this.zfit * 400, Math.max(this.minZoom(), z)) }

  p2s(x, y) { const { x: cx, y: cy, z, r } = this.v, a = r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = (x - cx) * z, dy = (y - cy) * z; return [this.W / 2 + dx * c - dy * s, this.H / 2 + dx * s + dy * c] }
  s2p(sx, sy) { const { x: cx, y: cy, z, r } = this.v, a = -r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = sx - this.W / 2, dy = sy - this.H / 2; return [cx + (dx * c - dy * s) / z, cy + (dx * s + dy * c) / z] }
  pin(m, sx, sy) {
    const { z, r } = this.v, a = r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = sx - this.W / 2, dy = sy - this.H / 2;
    this.v.x = m[0] - (dx * c + dy * s) / z; this.v.y = m[1] - (-dx * s + dy * c) / z
  }
  zoomBy(f) { this.v.z = this.clamp(this.v.z * f); this.render() }
  pt(e) { const b = this.root.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top } }
  anchor() { this.anc = [...this.ptr.values()].map(p => this.s2p(p.x, p.y)) }
  gesture() {
    const ps = [...this.ptr.values()]; if (!ps.length) return;
    if (ps.length > 1) {
      const [A, B] = ps, [a, b] = this.anc;
      this.v.r = (Math.atan2(B.y - A.y, B.x - A.x) - Math.atan2(b[1] - a[1], b[0] - a[0])) * 180 / Math.PI;
      this.v.z = this.clamp(Math.hypot(B.x - A.x, B.y - A.y) / Math.hypot(b[0] - a[0], b[1] - a[1]))
    }
    this.pin(this.anc[0], ps[0].x, ps[0].y);
  }
  bind() {
    this.bindVerts();
    const s = this.q('.m-stage');
    s.addEventListener('pointermove', e => { this.mp = this.pt(e); this.coords() });
    s.addEventListener('pointerleave', () => { this.mp = null; this.coords() });
    s.addEventListener('pointerdown', e => { if (e.button) return; this.size(); this.ptr.set(e.pointerId, this.pt(e)); if (this.ptr.size === 1) this.moved = 0; this.anchor() });
    addEventListener('pointermove', e => {
      const o = this.ptr.get(e.pointerId); if (!o) return; const p = this.pt(e);
      this.moved += Math.abs(p.x - o.x) + Math.abs(p.y - o.y); this.ptr.set(e.pointerId, p);
      if (this.moved > 4 || this.ptr.size > 1) { this.gesture(); this.render() }
    });
    const up = e => {
      const p = this.ptr.get(e.pointerId); if (!p) return; this.ptr.delete(e.pointerId); this.anchor();
      if (e.type === 'pointerup' && this.moved < 5 && !this.ptr.size) this.tap(e, p)
    };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    s.addEventListener('wheel', e => {
      e.preventDefault(); this.size(); const p = this.pt(e), m = this.s2p(p.x, p.y), dy = e.deltaY || e.deltaX;
      if (e.shiftKey || e.altKey) { this.v.r += dy * .2; this.v.z = this.clamp(this.v.z) } else this.v.z = this.clamp(this.v.z * Math.exp(-dy * .0015));
      this.pin(m, p.x, p.y); this.render()
    }, { passive: false });
  }
  tap(e, p) {
    if (this.verts && this.sel) { this.size(); const m = this.s2p(p.x, p.y).map(n => +n.toFixed(3)); (this.sel.area ||= []).push(m); this.syncArea(); this.render(); return }
    const pin = e.target.closest('.pin');
    if (pin && !this.placing) this.select(pin.dataset.id);
    else if (this.placing) {
      const m = this.s2p(p.x, p.y).map(n => +n.toFixed(3));
      this.q('.m-new-pin-instr').classList.add("hidden");
      this.draft = { id: uid(), name: '', category: this.d.categories[0]?.id, x: m[0], y: m[1], desc: '', area: [] };
      this.placing = false; this.sel = this.draft; this.root.classList.add('open'); this.syncPins(); this.renderDet(); this.updateUI()
    }
    else if (this.sel && !this.draft) { this.sel = null; this.renderDet(); this.render() }
  }
  select(id, fly) {
    const l = this.d.locations.find(l => l.id === id); if (!l) return;
    if (this.verts && this.sel !== l) this.vend(false);
    this.sel = l; this.root.classList.add('open');
    if (fly) { this.size(); this.v.x = l.x; this.v.y = l.y; this.v.z = this.clamp(Math.max(this.v.z, this.zfit * 4)) }
    this.renderDet(); this.render();
  }

  coords() {
    const el = this.q('.m-coords'); if (!el) return;
    if (!this.mp || !this.iw) { el.textContent = ''; return }
    const [x, y] = this.s2p(this.mp.x, this.mp.y), u = this.U, f = v => (v * u.k).toFixed(2);
    el.textContent = `X ${f(x)}, Y ${f(y)}`
  }
  size() { const s = this.q('.m-stage'); this.W = s.clientWidth; this.H = s.clientHeight }
  syncPins() {
    const p = this.q('.m-pins'); if (!p) return; p.innerHTML = ''; this.pins = {};
    this.L.forEach(l => {
      const c = this.cat(l.category), ic = l.icon || c?.icon;
      const e = tpl(`<div class="pin" data-id="${l.id}"><span class="dot" style="background:${esc(c?.color || '#666')}">${ic ? `<img src="${esc(ic)}" alt="">` : ''}</span><span class="lbl">${esc(l.name)}</span></div>`);
      p.append(e); this.pins[l.id] = e
    });
    this.render();
  }
  render() {
    if (!this.iw) return; this.size();
    const { z, r } = this.v, k = z * this.d.width / this.iw, [ox, oy] = this.p2s(0, 0);
    this.q('[data-a=north]').hidden = Math.abs(((r % 360) + 540) % 360 - 180) < .05;
    this.q('.m-img').style.transform = `translate(${ox}px,${oy}px) rotate(${r}deg) scale(${k})`;
    const L = this.L, pts = L.map(l => this.p2s(l.x, l.y)), box = [], placed = [], showLbl = z > this.zfit * .6;
    L.forEach((l, i) => {
      const e = this.pins[l.id]; if (!e) return; const [x, y] = pts[i];
      e.style.transform = `translate(${x}px,${y}px)`; e.style.display = !(l !== this.draft && this.hidden.has(l.category)) && x > -60 && y > -30 && x < this.W + 60 && y < this.H + 30 ? '' : 'none';
      e.classList.toggle('sel', l === this.sel); if (e.style.display === '') box.push([x - 11, y - 11, 22, 22, i])
    });
    [...L.keys()].sort((a, b) => (L[b] === this.sel) - (L[a] === this.sel)).forEach(i => {
      const l = L[i], e = this.pins[l.id]; if (!e || e.style.display) return; const [x, y] = pts[i], R = [x + 14, y - 9, l.name.length * 6.6 + 10, 18];
      const hit = l !== this.sel && (!showLbl || [...box.filter(b => b[4] !== i), ...placed].some(b => ov(R, b)));
      e.classList.toggle('nolbl', hit); if (!hit) placed.push(R)
    });
    const ed = this.mode === 'edit', vc = this.cat(this.sel?.category)?.color || '#1f6f8b';
    const shape = (l, top) => {
      const a = l.area || [], col = esc(this.cat(l.category)?.color || '#1f6f8b');
      if (a.length < 2 || (a.length < 3 && !(top && ed))) return '';
      const pts = a.map(p => this.p2s(p[0], p[1]).join(',')).join(' ');
      return a.length > 2
        ? `<polygon points="${pts}" fill="${col}" fill-opacity="${top ? .25 : .15}" stroke="${col}" stroke-width="${top ? 2 : 1.5}" />`
        : `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="6 4" />`
    };
    let g = '';
    if (this.allAreas) L.forEach(l => { if (l !== this.sel && (l === this.draft || !this.hidden.has(l.category))) g += shape(l, false) });
    if (this.sel) g += shape(this.sel, true);
    this.q('.m-area').innerHTML = g;
    const Vh = this.q('.m-verts'), vs = ed && this.sel ? this.sel.area || [] : [];
    while (Vh.children.length < vs.length) Vh.append(tpl('<div class="vtx"></div>'));
    while (Vh.children.length > vs.length) Vh.lastChild.remove();
    [...Vh.children].forEach((e, i) => { const [x, y] = this.p2s(vs[i][0], vs[i][1]); e.dataset.i = i; e.style.transform = `translate(${x}px,${y}px)`; e.style.borderColor = vc });
    this.coords();
    const u = this.U, v = 120 * u.k / z, p = 10 ** Math.floor(Math.log10(v)), n = [5, 2, 1].map(m => m * p).find(m => m <= v) || p;
    const sc = this.q('.m-scale'); sc.firstChild.style.width = n * z / u.k + 'px'; sc.lastChild.textContent = `${+n.toPrecision(3)} ${u.l}`;
  }

  renderDet() {
    const d = this.q('.m-det'), l = this.sel; if (!l) { d.innerHTML = ''; return }
    const ed = this.mode === 'edit', u = this.U, cv = v => +(v * u.k).toFixed(3), c = this.cat(l.category);
    if (!ed) { d.innerHTML = `<h2>${esc(l.name)}</h2><p class="m-det-cat"><span class="chip" style="background:${esc(c?.color || '#677')}"></span>${esc(c?.name || '')} &middot; [${cv(l.x)}, ${cv(l.y)}]</p><div class="m-doc"></div>`; this.doc(); this.render(); }
    else d.innerHTML = `<h2>${this.draft ? 'New location' : 'Edit location'}</h2>
   <label>Name<input class="m-input" type="text" data-f="name" value="${esc(l.name)}"></label>
   <label>Category<select class="m-input" data-f="category">${this.d.categories.map(k => `<option value="${k.id}"${k.id === l.category ? ' selected' : ''}>${esc(k.name)}</option>`).join('')}</select></label>
   <div class="row"><label>X (${u.l})<input class="m-input" data-f="x" type="number" step="any" value="${cv(l.x)}"></label><label>Y (${u.l})<input class="m-input" data-f="y" type="number" step="any" value="${cv(l.y)}"></label></div>
   <label>Icon path<input type="text" class="m-input" data-f="icon" value="${esc(l.icon || '')}"></label>
   <label>Description<textarea class="m-input" data-f="desc" rows="3">${esc(l.desc || '')}</textarea></label>
   <label>Description file (txt, html, md or [[Note]])<input type="text" class="m-input" data-f="desc-path" value="${esc(l['desc-path'] || '')}"></label>
   <div class="m-area-field"><label>Area (one "x, y" point per line)<textarea class="m-input" data-f="area" rows="3">${esc((l.area || []).map(p => p.map(cv).join(', ')).join('\n'))}</textarea></label><button type="button" data-a="vert" class="m-btn">${iconPlus} Add vertices</button></div>
   <div class="row m-det-actions">${this.draft ? '<button data-a="save" class="m-btn pri">Save</button><button data-a="cancelnew" class="m-btn">Cancel</button>' : '<button data-a="del" class="m-btn bad">Delete location</button>'}</div>`;
  }
  async doc() {
    const el = this.q('.m-doc'), l = this.sel; if (!el || !l) return;
    const h = l.desc ? `<p class="txt">${esc(l.desc)}</p>` : ''; el.innerHTML = h;
    if (!l['desc-path']) return;
    const t = this.tok = Symbol(), x = await this.fetchDoc(l['desc-path']);
    if (this.tok === t) el.innerHTML = h + (h ? '<hr>' : '') + x;
  }
  /* Vault URL for a vault-relative path. */
  vurl(path) { const ob = this.d.obsidian.replace(/\/$/, ''); return (ob ? ob + '/' : '') + path.split('/').map(encodeURIComponent).join('/') }
  /* Index of the vault's files (vault-relative paths). Source: option `vaultIndex` (JSON array of paths) or, failing that, the server's directory listing. null when unavailable. */
  vault() {
    return this._vault ||= (async () => {
      const ob = this.d.obsidian.replace(/\/$/, ''); let a = null;
      try {
        if (this.o.vaultIndex) { const r = await fetch(this.o.vaultIndex); if (r.ok) a = (await r.json()).map(String) }
        else if (ob) a = await this.crawl(new URL(ob + '/', document.baseURI).href, '', 0)
      } catch { }
      return this._ix = a && a.length ? a : null
    })()
  }
  async crawl(dir, pre, depth) {
    try {
      const r = await fetch(dir); if (!r.ok || !/html/i.test(r.headers.get('content-type') || '')) return [];
      const D = new DOMParser().parseFromString(await r.text(), 'text/html'), out = [];
      await Promise.all([...D.querySelectorAll('a[href]')].map(async a => {
        let u; try { u = new URL(a.getAttribute('href'), dir) } catch { return }
        u.search = ''; u.hash = '';
        if (!u.href.startsWith(dir) || u.href === dir) return;
        const rel = decodeURIComponent(u.href.slice(dir.length));
        if (rel.startsWith('.') || rel.includes('..')) return;
        if (rel.endsWith('/')) { if (depth < 10) out.push(...await this.crawl(u.href, pre + rel, depth + 1)) } else out.push(pre + rel)
      }));
      return out
    } catch { return [] }
  }
  /* Obsidian-style wikilink resolution: `link` may be a bare name, a partial path or a vault path, matched case-insensitively anywhere in the vault. `from` = vault path of the note holding the link. */
  find(link, from = '') {
    const I = this._ix; if (!I) return null;
    const dir = from.split('/').slice(0, -1); let t = link.trim().replace(/\\/g, '/');
    const rel = /^\.\.?\//.test(t);
    if (rel) { const q = [...dir]; t.split('/').forEach(x => { if (x === '..') q.pop(); else if (x && x !== '.') q.push(x) }); t = q.join('/') }
    t = t.replace(/^\/+/, '').toLowerCase();
    const M = I.filter(f => { const l = f.toLowerCase(); return l === t || l === t + '.md' || (!rel && (l.endsWith('/' + t) || l.endsWith('/' + t + '.md'))) });
    const ex = f => { const l = f.toLowerCase(); return l === t || l === t + '.md' ? 0 : 1 },
      near = f => { const d = f.toLowerCase().split('/').slice(0, -1); let n = 0; while (n < d.length && n < dir.length && d[n] === dir[n].toLowerCase()) n++; return n };
    return M.sort((a, b) => ex(a) - ex(b) || near(b) - near(a) || a.split('/').length - b.split('/').length || a.localeCompare(b))[0] || null
  }
  /* Candidate vault paths for a wikilink, best first. Without an index we can only guess: the note's own folder, then the vault root. */
  async cands(link, from) {
    await this.vault();
    if (this._ix) { const f = this.find(link, from); return f ? [f] : [] }
    const nm = /\.\w+$/.test(link) ? link : link + '.md', dir = from.split('/').slice(0, -1).join('/');
    return [...new Set([dir ? dir + '/' + nm : null, nm].filter(Boolean))]
  }
  async fetchDoc(p, from = '') {
    await this.vault();
    const m = p.match(/^!?\[\[([^\]|#^]+)/), ob = this.d.obsidian.replace(/\/$/, '');
    let cs = [p];
    if (m) cs = await this.cands(m[1].trim(), from);
    else if (ob && p.startsWith(ob + '/')) from = p.slice(ob.length + 1);
    for (const c of cs) {
      try {
        const r = await fetch(m ? this.vurl(c) : c); if (!r.ok) continue;
        const t = await r.text(), x = c.split('.').pop().toLowerCase(), src = m ? c : from;
        return x === 'md' ? this.md(t, src) : x === 'html' || x === 'htm' ? this.clean(t) : `<pre>${esc(t)}</pre>`
      } catch { }
    }
    return `<p class="bad">Could not load ${esc(m ? m[1].trim() : p)}</p>`
  }
  clean(t) {
    const D = new DOMParser().parseFromString(t, 'text/html');
    D.querySelectorAll('script,iframe,object,embed,style,link').forEach(n => n.remove());
    D.querySelectorAll('*').forEach(n => [...n.attributes].forEach(a => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) n.removeAttribute(a.name) }));
    return D.body.innerHTML
  }
  md(t, from = '') {
    const un = x => x.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'),
      inl = x => esc(x)
        .replace(/!\[\[([^\]|]+)(?:\|(\d+))?\]\]/g, (_, f, w) => { f = un(f).trim(); return `<img src="${esc(this.vurl(this.find(f, from) || f))}"${w ? ` width="${w}"` : ''}>` })
        .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, f, a) => `<a href="#" data-note="${f}" data-from="${esc(from)}">${a || f}</a>`)
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">')
        .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
        .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`(.+?)`/g, '<code>$1</code>');
    let o = '', list = false;
    t.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n').forEach(L => {
      const li = L.match(/^\s*[-*] (.*)/), h = L.match(/^(#{1,4}) (.*)/);
      if (list && !li) { o += '</ul>'; list = false }
      if (li) { if (!list) { o += '<ul>'; list = true } o += `<li>${inl(li[1])}</li>` }
      else if (h) o += `<h${h[1].length + 2}>${inl(h[2])}</h${h[1].length + 2}>`;
      else if (/^---+$/.test(L.trim())) o += '<hr>';
      else if (L.trim()) o += `<p>${inl(L)}</p>`
    });
    return o + (list ? '</ul>' : '');
  }

  /* ---- area vertices ---- */
  syncArea() {
    const t = this.q('[data-f=area]'); if (!t || !this.sel) return;
    const k = this.U.k; t.value = (this.sel.area || []).map(p => p.map(n => +(n * k).toFixed(3)).join(', ')).join('\n')
  }
  /* Leave vertex-adding mode; ok=false restores the area as it was when the mode started. */
  vend(ok) {
    if (!this.verts) return;
    if (!ok && this.sel) this.sel.area = this.vbak;
    this.verts = false; this.vbak = null;
    if (this.sel && !this.draft) this.save();
    if (ok) this.root.classList.add('open');
    this.syncArea(); this.updateUI(); this.render()
  }
  bindVerts() {
    const V = this.q('.m-verts'), done = () => { if (this.vdrag == null) return; this.vdrag = null; if (!this.verts && this.sel && !this.draft) this.save() };
    V.addEventListener('pointerdown', e => {
      const d = e.target.closest('.vtx'); if (!d || e.button || !this.sel) return;
      e.stopPropagation(); e.preventDefault(); d.setPointerCapture(e.pointerId); this.vdrag = +d.dataset.i; this.size()
    });
    V.addEventListener('pointermove', e => {
      if (this.vdrag == null || !this.sel) return; const p = this.pt(e);
      this.sel.area[this.vdrag] = this.s2p(p.x, p.y).map(n => +n.toFixed(3)); this.render(); this.syncArea()
    });
    V.addEventListener('pointerup', done); V.addEventListener('pointercancel', done);
    V.addEventListener('dblclick', e => {
      const d = e.target.closest('.vtx'); if (!d || !this.sel) return;
      this.sel.area.splice(+d.dataset.i, 1); if (!this.verts && !this.draft) this.save(); this.syncArea(); this.render()
    });
  }

  openSettings() {
    const d = this.d, u = this.U, dl = this.q('.m-dialog'), cv = v => +(v * u.k).toFixed(3);
    dl.innerHTML = `<div class="m-dialog-head"><h2 class="m-heading-1">Map settings</h2><button commandfor="mapa-dialog" command="close" data-a="close" class="m-btn m-btn-square m-dialog-close">${iconClose}</button></div><div class="m-dialog-body"><section class="m-content-section"><h3 class="m-heading-2">General</h3><label>Name<input type="text" class="m-input" data-s="name" value="${esc(d.name)}"></label>
   <div class="row"><label>Width (${u.l})<input class="m-input" data-s="width" type="number" step="any" min="0" value="${cv(d.width)}"></label><label>Height (${u.l})<input class="m-input" data-s="height" type="number" step="any" min="0" value="${cv(this.hk)}"></label></div>
   <label>Obsidian vault folder<input type="text" class="m-input" data-s="obsidian" value="${esc(d.obsidian)}"></label></section><section class="m-content-section"><h3 class="m-heading-2">Categories</h3><ul class="m-categories-edit p-0">
   ${d.categories.map(c => `<li class="row" data-c="${c.id}"><input type="color" class="m-input" data-k="color" title="Color" value="${esc(c.color)}"><input type="text" class="m-input" data-k="name" placeholder="Name" title="Name" value="${esc(c.name)}"><input type="text" class="m-input" data-k="icon" title="Icon path" placeholder="Icon path" value="${esc(c.icon || '')}"><button data-a="delcat" class="m-btn m-btn-square" title="Delete category" aria-label="Delete category">${iconClose}</button></li>`).join('')}</ul>
   <div class="row"><button data-a="addcat" class="m-btn">${iconPlus} Add category</button></div></section><section class="m-content-section"><h3 class="m-heading-2">Data export</h3><p>Changes are saved to localStorage. Download data in order to commit and safely backup your edits. Saved edits take precedence over data files, so clear localStorage to see file changes.</p><button data-a="export" class="m-btn">${iconDownload} Download data</button></section></div>`;
    if (!dl.open) dl.showModal();
  }
}
if (typeof module !== 'undefined') module.exports = Mapa;
