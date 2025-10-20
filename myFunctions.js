// myFunctions.js - Academic Project
// Use manager object to hold apps in-memory (cleared on reload)
const AppManager = {
  seed: [
    {name:'TutorAI', company:'EduLab', website:'https://tutorai.edu', field:'Education', free:'Free', desc:'منصة تعليمية ذكية تقدم دروسًا مخصصة وتقييمًا آليًا للطلاب.'},
    {name:'FarmEye', company:'AgriSense', website:'https://farmeye.ai', field:'Agriculture', free:'Paid', desc:'نظام مراقبة للمزارع يستخدم الرؤية الحاسوبية والكشف عن الأمراض والمحاصيل.'},
    {name:'BuySmart', company:'CommerceX', website:'https://buysmart.com', field:'E-Commerce', free:'Free', desc:'محرك توصية وتسويق ذكي يساعد المتاجر على زيادة مبيعاتها.'},
    {name:'HealthScan', company:'MediAI', website:'https://healthscan.ai', field:'Healthcare', free:'Paid', desc:'تحليل صور طبية مدعوم بالذكاء الاصطناعي لمساعدة الأطباء في التشخيص.'},
    {name:'SecureVision', company:'SecureTech', website:'https://securevision.io', field:'Security', free:'Paid', desc:'منصة مراقبة ذكية مع كشف الحوادث والتنبيهات الفورية.'},
    {name:'TranslateNow', company:'LinguaTech', website:'https://translatenow.ai', field:'NLP', free:'Free', desc:'خدمة ترجمة فورية متعددة اللغات وتحليل نصوص ذكي.'},
    {name:'TrafficFlow', company:'UrbanMove', website:'https://trafficflow.city', field:'Transportation', free:'Paid', desc:'نظام إدارة حركة ذكي لتحليل الاختناقات وتحسين الإشارات.'}
  ],
  apps: [],
  init: function(){
    // fresh copy of seed
    this.apps = this.seed.map(a => Object.assign({}, a));
    this.handleTemp();
    this.render();
  },
  handleTemp: function(){
    // receive temporary app via sessionStorage (one-page transfer)
  const key = 'temp_app';
    if(sessionStorage.getItem(key)){
      try {
        const obj = JSON.parse(sessionStorage.getItem(key));
        this.apps.push(obj);
      } catch(e){}
      sessionStorage.removeItem(key);
    }
  },
  add: function(app){
    this.apps.push(app);
  },
  render: function(){
    if(!document.getElementById('appsBody')) return;
    const tbody = document.getElementById('appsBody');
    tbody.innerHTML = '';
    this.apps.forEach((a,i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${i+1}</td>
        <td>${a.name}</td>
        <td>${a.company}</td>
        <td>${a.field}</td>
        <td>${a.free}</td>
        <td><button onclick="AppManager.toggleDetails(${i})">تفاصيل</button>
            <div id="det${i}" class="details"><strong>الوصف:</strong> ${a.desc}<br><strong>الموقع:</strong> <a href="${a.website}" target="_blank">${a.website}</a></div>
        </td>`;
      tbody.appendChild(tr);
    });
  },
  toggleDetails: function(i){
    const el = document.getElementById('det'+i);
    if(!el) return;
    el.style.display = el.style.display === 'block' ? 'none' : 'block';
  },
  reset: function(){ this.init(); }
};

// Form handling
document.addEventListener('DOMContentLoaded', function(){
  AppManager.init();
  const form = document.getElementById('addForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const app = {
        name: document.getElementById('name').value.trim(),
        company: document.getElementById('company').value.trim(),
        website: document.getElementById('website').value.trim(),
        field: document.getElementById('field').value,
        free: document.getElementById('isFree').value,
        desc: document.getElementById('desc').value.trim()
      };
      // basic validation
      if(!/^[A-Za-z]+$/.test(app.name)){ alert('اسم التطبيق يجب أن يكون إنجليزياً بدون فراغات'); return; }
      if(!/^[A-Za-z ]+$/.test(app.company)){ alert('اسم الشركة غير صحيح'); return; }
      // send via sessionStorage temporary and go to apps page
  sessionStorage.setItem('temp_app', JSON.stringify(app));
      window.location.href = 'apps.html';
    });
  }
  // expose resetSeed to global scope
  window.resetSeed = function(){ AppManager.reset(); };
});
