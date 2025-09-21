
const PRODUCTS = [
  {id:'car-1', type:'car', name:'Proteksi Mobil Aman', company:'PT Proteksi Jaya', price:2500000, img:'assets/images/car.svg', benefits:['Kecelakaan total','Kehilangan','Bantuan darurat']},
  {id:'car-2', type:'car', name:'Mobil Prima Shield', company:'PT AutoCare Nusantara', price:3200000, img:'assets/images/car.svg', benefits:['Perbaikan bengkel rekanan','Santunan kecelakaan','Penggantian kaca']},
  {id:'car-3', type:'car', name:'Komplit Car Guard', company:'PT SafeDrive', price:4100000, img:'assets/images/car.svg', benefits:['All risk','Towing','Mobil pengganti']},

  {id:'health-1', type:'health', name:'SehatPlus Basic', company:'PT Sehat Sejahtera', price:1200000, img:'assets/images/health.svg', benefits:['Rawat inap','Konsultasi dokter','Uji laboratorium']},
  {id:'health-2', type:'health', name:'SehatPlus Family', company:'PT Sehat Sejahtera', price:2200000, img:'assets/images/health.svg', benefits:['Cakupan keluarga','Rawat inap & jalan','Klaim online']},
  {id:'health-3', type:'health', name:'KritikalCare', company:'PT MedProtec', price:3500000, img:'assets/images/health.svg', benefits:['Penyakit kritis','Manfaat santunan','Rawat inap tinggi']},

  {id:'life-1', type:'life', name:'Jiwa Aman Basic', company:'PT Jiwa Bersama', price:1800000, img:'assets/images/life.svg', benefits:['Nilai pertanggungan dasar','Santunan meninggal','Perpanjangan mudah']},
  {id:'life-2', type:'life', name:'Proteksi Keluarga', company:'PT Jiwa Bersama', price:3000000, img:'assets/images/life.svg', benefits:['Pertanggungan lebih besar','Ahli waris & bantuan','Fleksibel premi']},
  {id:'life-3', type:'life', name:'Legacy Shield', company:'PT Capital Life', price:4500000, img:'assets/images/life.svg', benefits:['Pertanggungan optimal','Rider tambahan','Proteksi warisan']},
];

function fmtRp(n){ return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

function renderIndex(){
  const carEl = document.getElementById('list-car');
  const healthEl = document.getElementById('list-health');
  const lifeEl = document.getElementById('list-life');
  if(!carEl) return;
  carEl.innerHTML=''; healthEl.innerHTML=''; lifeEl.innerHTML='';
  PRODUCTS.forEach(p => {
    const item = document.createElement('div');
    item.className='item card';
    item.innerHTML = `<img src="${p.img}" alt="${p.name}"/>
      <div class="meta">
        <h3>${p.name}</h3>
        <p class="muted">${p.company} • <span class="price">${fmtRp(p.price)}</span></p>
        <p>${p.benefits.slice(0,2).join(' • ')}${p.benefits.length>2? ' • ...':''}</p>
        <p><a class="btn-primary" href="product.html?id=${p.id}">Lihat Detail</a></p>
      </div>`;
    if(p.type==='car') carEl.appendChild(item);
    if(p.type==='health') healthEl.appendChild(item);
    if(p.type==='life') lifeEl.appendChild(item);
  });
}

function renderProductDetail(){
  const el = document.getElementById('product-detail');
  if(!el) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p){ el.innerHTML='<div class="card">Produk tidak ditemukan.</div>'; return; }
  el.innerHTML = `<img src="${p.img}" alt="${p.name}"/>
    <div class="info">
      <h2>${p.name}</h2>
      <p class="muted">${p.company}</p>
      <p class="price">${fmtRp(p.price)}</p>
      <div class="benefits">
        ${p.benefits.map(b=>`<div class="benefit">• ${b}</div>`).join('')}
      </div>
      <p style="margin-top:12px">
        <a class="btn-secondary" href="purchase_${p.type}.html?product=${p.id}">Beli Paket Ini</a>
      </p>
    </div>`;
}

function initAuth(){
  const navAuth = document.getElementById('nav-auth');
  const user = JSON.parse(localStorage.getItem('im_user')||'null');
  if(navAuth){ navAuth.textContent = user? 'Logout ('+user.name+')' : 'Login'; navAuth.href = user? '#' : 'login.html'; }
  if(navAuth){
    navAuth.addEventListener('click', (e)=>{
      if(JSON.parse(localStorage.getItem('im_user')||'null')){
        e.preventDefault();
        if(confirm('Logout akun?')){ localStorage.removeItem('im_user'); location.reload(); }
      }
    });
  }

  const signupForm = document.getElementById('signupForm');
  if(signupForm){
    signupForm.addEventListener('submit',(e)=>{
      e.preventDefault();
      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim().toLowerCase();
      const phone = document.getElementById('signupPhone').value.trim();
      const pw = document.getElementById('signupPassword').value;
      const conf = document.getElementById('signupConfirm').value;
      if(pw.length<8){ alert('Password minimal 8 karakter'); return; }
      if(pw!==conf){ alert('Password konfirmasi tidak cocok'); return; }
      const user = {name,email,phone};
      localStorage.setItem('im_user', JSON.stringify(user));
      alert('Akun berhasil dibuat. Anda otomatis login.');
      location.href='index.html';
    });
  }

  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit',(e)=>{
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const pw = document.getElementById('loginPassword').value;
      // naive: accept any non-empty pw >=8
      if(pw.length<8){ alert('Password minimal 8 karakter'); return; }
      const user = {name: email.split('@')[0], email};
      localStorage.setItem('im_user', JSON.stringify(user));
      alert('Login sukses');
      location.href='index.html';
    });
  }
}

function fillProductSelects(){
  const carSel = document.getElementById('carProduct');
  const healthSel = document.getElementById('healthProduct');
  const lifeSel = document.getElementById('lifeProduct');
  if(carSel) PRODUCTS.filter(p=>p.type==='car').forEach(p=>carSel.insertAdjacentHTML('beforeend', `<option value="${p.id}">${p.name} — ${fmtRp(p.price)}</option>`));
  if(healthSel) PRODUCTS.filter(p=>p.type==='health').forEach(p=>healthSel.insertAdjacentHTML('beforeend', `<option value="${p.id}">${p.name} — ${fmtRp(p.price)}</option>`));
  if(lifeSel) PRODUCTS.filter(p=>p.type==='life').forEach(p=>lifeSel.insertAdjacentHTML('beforeend', `<option value="${p.id}">${p.name} — ${fmtRp(p.price)}</option>`));
}

function initPurchaseCar(){
  const calcBtn = document.getElementById('carCalc');
  const result = document.getElementById('carResult');
  if(!calcBtn) return;

  calcBtn.addEventListener('click', ()=>{
    const year = Number(document.getElementById('carYear').value);
    const value = Number(document.getElementById('carValue').value);
    const age = new Date().getFullYear() - year;

    let premi = 0;
    if(age <= 3){
      premi = 0.025 * value;
    } else if(age > 3 && age <= 5){
      if(value < 200000000){
        premi = 0.04 * value;
      } else {
        premi = 0.03 * value;
      }
    } else {
      premi = 0.05 * value;
    }

    premi = Math.round(premi);
    result.textContent = "Total premi: " + fmtRp(premi);
    sessionStorage.setItem('im_checkout', JSON.stringify({
      type:'car',
      premi,
      value,
      year
    }));
  });

  const form = document.getElementById('purchaseCarForm');
  if(form) form.addEventListener('submit',(e)=>{
    e.preventDefault();
    location.href='checkout.html';
  });
}


function initPurchaseHealth(){
  const calcBtn = document.getElementById('healthCalc');
  const result = document.getElementById('healthResult');
  const form = document.getElementById('purchaseHealthForm');
  if(!calcBtn) return;

  calcBtn.addEventListener('click', ()=>{
    const name = document.getElementById('healthFullName').value.trim();
    const dob = document.getElementById('healthDob').value;
    const job = document.getElementById('healthJob').value.trim();
    const smoke = document.getElementById('healthSmoke').value;
    const hipert = document.getElementById('healthHipertensi').value;
    const diab = document.getElementById('healthDiabetes').value;

    if(!name || !dob || !job || smoke === '' || hipert === '' || diab === ''){
      alert('Semua field wajib diisi.');
      return;
    }

    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const mth = today.getMonth() - birth.getMonth();
    if(mth < 0 || (mth === 0 && today.getDate() < birth.getDate())) age--;

    let m = 0.1;
    if(age <= 20) m = 0.1;
    else if(age <= 35) m = 0.2;
    else if(age <= 50) m = 0.25;
    else m = 0.4;

    const P = 2000000;
    const k1 = Number(smoke);
    const k2 = Number(hipert);
    const k3 = Number(diab);

    let premi = P + (m * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P);
    if (k3 === 1) premi += 0.5 * P;

    result.textContent = 'Total premi: ' + fmtRp(Math.round(premi)) + 
      ' / tahun (usia: ' + age + ' th, m=' + m + ')';

    sessionStorage.setItem('im_checkout', JSON.stringify({
      type:'health',
      premi: Math.round(premi),
      holder:{name,dob,job,age,k1,k2,k3}
    }));
  });

  if(form) form.addEventListener('submit', e=>{
    e.preventDefault();
    location.href='checkout.html';
  });
}

function initPurchaseLife(){
  const calcBtn = document.getElementById('lifeCalc');
  const result = document.getElementById('lifeResult');
  if(!calcBtn) return;

  calcBtn.addEventListener('click', ()=>{
    const prod = PRODUCTS.find(p=>p.id===document.getElementById('lifeProduct').value);
    const name = document.getElementById('lifeFullName').value.trim();
    const dob = document.getElementById('lifeDob').value;
    const sum = Number(document.getElementById('lifeSum').value);

    if(!name || !dob || !sum){
      alert('Semua field wajib diisi!');
      return;
    }

    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const mth = today.getMonth() - birth.getMonth();
    if(mth < 0 || (mth === 0 && today.getDate() < birth.getDate())) age--;

    let m = 0.002; 
    if(age <= 30) m = 0.002;
    else if(age <= 50) m = 0.004;
    else m = 0.01;

    const premi = Math.round(sum * m);

    result.textContent = 'Total premi: ' + fmtRp(premi) + 
      ' / bulan (usia: ' + age + ' th, m=' + (m*100) + '%)';

    sessionStorage.setItem('im_checkout', JSON.stringify({
      type:'life',
      productId: prod.id,
      premi,
      holder:{name, dob, age, sum}
    }));
  });

  const form = document.getElementById('purchaseLifeForm');
  if(form) form.addEventListener('submit',(e)=>{
    e.preventDefault();
    location.href='checkout.html';
  });
}


function initCheckout(){
  const data = JSON.parse(sessionStorage.getItem('im_checkout') || 'null');
  if(!data) return;

  const form = document.getElementById('checkoutForm');
  const detail = document.getElementById('checkoutDetail');

  if(detail){
    detail.textContent = 'Anda akan membeli produk ' + data.type.toUpperCase() + 
      ' dengan premi ' + fmtRp(data.premi);
  }

  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      let orders = JSON.parse(localStorage.getItem('im_orders') || '[]');
      data.time = new Date().toLocaleString();
      orders.push(data);
      localStorage.setItem('im_orders', JSON.stringify(orders));
      alert('Pesanan berhasil disimpan!');
      location.href = 'history.html';
    });
  }
}


function renderHistory(){
  const el = document.getElementById('historyList');
  if(!el) return;

  let orders = JSON.parse(localStorage.getItem('im_orders') || '[]');

  if(orders.length === 0){
    el.innerHTML = '<div class="card muted">Belum ada riwayat pembelian.</div>';
    return;
  }

  el.innerHTML = '';
  orders.forEach(o=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <h4>${o.type.toUpperCase()} Insurance</h4>
      <p>Premi: ${fmtRp(o.premi)}</p>
      <p><small>${o.time}</small></p>
    `;
    el.appendChild(div);
  });
}

function requireLogin() {
  const user = JSON.parse(localStorage.getItem('im_user') || 'null');
  if (!user) {
    alert('Anda harus login terlebih dahulu.');
    location.href = 'login.html';
  }
}


document.addEventListener('DOMContentLoaded', ()=>{
const path = location.pathname.split('/').pop();
if (!['login.html','signup.html'].includes(path)) {
  requireLogin();
}
  renderIndex();
  renderProductDetail();
  initAuth();
  fillProductSelects();
  initPurchaseCar();
  initPurchaseHealth();
  initPurchaseLife();
  initCheckout();
  renderHistory();
});
