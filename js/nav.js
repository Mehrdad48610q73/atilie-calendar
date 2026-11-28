const MENU=[
['dashboard','داشبورد','🏠'],['calendar','تقویم','📅'],
['booking','ثبت رزرو جدید','➕'],['customers','مشتریان','👥'],
['events','مراسم‌ها','🎉'],['projects','پروژه‌ها و تحویل‌ها','📦'],
['finance','امور مالی','💰'],['occasions','مناسبت‌ها و تعطیلات','🗓️'],
['people','چهره‌های ماندگار ایران','🌟'],['history','امروز در تاریخ','📜'],
['reports','گزارش‌ها','📊'],['reminders','یادآوری‌ها','🔔'],
['settings','تنظیمات','⚙️']];

const el=id=>document.getElementById(id);
let current='calendar';

function go(id){
  current=id;
  const item=MENU.find(m=>m[0]===id);
  const isCal=id==='calendar';
  el('page-calendar').hidden=!isCal;
  el('page-other').hidden=isCal;
  if(!isCal){
    el('otherTitle').textContent=item[1];
    el('otherIcon').textContent=item[2];
  }
  el('sheet').hidden=true;
  document.querySelectorAll('#tabs [data-go]').forEach(b=>
    b.classList.toggle('on',b.dataset.go===id));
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
el('moreBtn').onclick=()=>{el('sheet').hidden=false;};
el('sheet').onclick=e=>{if(e.target.id==='sheet')el('sheet').hidden=true;};
go('calendar');
