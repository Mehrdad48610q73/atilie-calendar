function todayUTC(){
  const n=new Date();
  return new Date(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate(),12));
}
const today=toJalali(todayUTC());
let view={y:today.y,m:today.m};
const $=id=>document.getElementById(id);
const fmtG=d=>d.toLocaleDateString('en-US',
  {timeZone:'UTC',month:'short',year:'numeric'});

function render(){
  const {first,days}=monthInfo(view.y,view.m);
  $('title').textContent=J_MONTHS[view.m-1]+' '+faNum(view.y);
  const last=new Date(first.getTime()+(days-1)*DAY_MS);
  $('sub').textContent=fmtG(first)+' – '+fmtG(last);
  let h='';
  J_DAYS.forEach((n,i)=>{
    h+=`<div class="h${i===6?' fri':''}">${n[0]}</div>`;
  });
  const offset=(first.getUTCDay()+1)%7; // شنبه = ستون اول
  for(let i=0;i<offset;i++) h+='<div></div>';
  for(let d=1;d<=days;d++){
    const g=new Date(first.getTime()+(d-1)*DAY_MS);
    const col=(offset+d-1)%7;
    const isToday=view.y===today.y&&view.m===today.m&&d===today.d;
    h+=`<div class="c${col===6?' fri':''}${isToday?' today':''}">
      ${faNum(d)}<small>${g.getUTCDate()}</small></div>`;
  }
  $('grid').innerHTML=h;
}
function move(delta){
  view.m+=delta;
  if(view.m>12){view.m=1;view.y++;}
  if(view.m<1){view.m=12;view.y--;}
  render();
}
$('next').onclick=()=>move(1);
$('prev').onclick=()=>move(-1);
$('todayBtn').onclick=()=>{view={y:today.y,m:today.m};render();};
render();
