const MENU=[
['dashboard','داشبورد','🏠'],['calendar','تقویم','📅'],
['booking','ثبت رزرو جدید','➕'],['customers','مشتریان','👥'],
['events','مراسم‌ها','🎉'],['projects','پروژه‌ها و تحویل‌ها','📦'],
['finance','امور مالی','💰'],['occasions','مناسبت‌ها و تعطیلات','🗓️'],
['people','چهره‌های ماندگار ایران','🌟'],['history','امروز در تاریخ','📜'],
['reports','گزارش‌ها','📊'],['reminders','یادآوری‌ها','🔔'],
['settings','تنظیمات','⚙️']];

const el=id=>document.getElementById(id);
const PAGES={dashboard:'page-dashboard',calendar:'page-calendar',
customers:'page-customers'};
const ALL_PAGES=['page-dashboard','page-calendar','page-customers','page-other'];
let current='dashboard';

const faDigits=s=>String(s).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const pad2=n=>String(n).padStart(2,'0');
function todayLabel(){
  const wd=J_DAYS[(todayUTC().getUTCDay()+1)%7];
  return `${wd}، ${faNum(today.d)} ${J_MONTHS[today.m-1]} ${faNum(today.y)}`;
}
function openDrawer(){el('drawerWrap').classList.add('open');}
function closeDrawer(){el('drawerWrap').classList.remove('open');}

function go(id){
  current=id;
  const item=MENU.find(m=>m[0]===id);
  ALL_PAGES.forEach(p=>el(p).hidden=true);
  const pageId=PAGES[id]||'page-other';
  el(pageId).hidden=false;
  if(pageId==='page-other'){
    el('otherTitle').textContent=item[1];
    el('otherIcon').textContent=item[2];
  }
  el('pageTitle').textContent=item[1];
  el('pageSub').textContent='امروز '+todayLabel();
  if(id==='dashboard') renderDashboard();
  if(id==='customers') renderCustomers();
  closeDrawer();
  renderMenu();
  window.scrollTo(0,0);
}
function renderMenu(){
  el('menuList').innerHTML=MENU.map(m=>
    `<button data-go="${m[0]}" class="${m[0]===current?'on':''}">
     <span>${m[2]}</span>${m[1]}</button>`).join('');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-go]');
  if(b) go(b.dataset.go);
});
el('menuBtn').onclick=openDrawer;
el('closeDrawer').onclick=closeDrawer;
el('scrim').onclick=closeDrawer;
el('drawerDate').textContent=
  faDigits(`${today.y}/${pad2(today.m)}/${pad2(today.d)}`);
go('dashboard');
