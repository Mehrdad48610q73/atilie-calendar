const J_MONTHS=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور',
'مهر','آبان','آذر','دی','بهمن','اسفند'];
const J_DAYS=['شنبه','یک‌شنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه','جمعه'];
const DAY_MS=86400000;
const fmtJ=new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn',
{timeZone:'UTC',year:'numeric',month:'numeric',day:'numeric'});
const faFmt=new Intl.NumberFormat('fa-IR',{useGrouping:false});
function faNum(n){return faFmt.format(n);}

function toJalali(date){
  const p={};
  for(const x of fmtJ.formatToParts(date)) p[x.type]=x.value;
  return {y:+(p.relatedYear||p.year), m:+p.month, d:+p.day};
}
function gregOfJalali(jy,jm,jd){
  let t=Date.UTC(jy+621,2,21,12)+Math.round((jm-1)*30.4+(jd-1))*DAY_MS;
  for(let i=0;i<80;i++){
    const j=toJalali(new Date(t));
    const cmp=(j.y-jy)*372+(j.m-jm)*31+(j.d-jd);
    if(cmp===0) return new Date(t);
    t+=(cmp>0?-1:1)*DAY_MS;
  }
  throw new Error('تبدیل تاریخ ناموفق بود');
}
function monthInfo(jy,jm){
  const first=gregOfJalali(jy,jm,1);
  const next=gregOfJalali(jm===12?jy+1:jy, jm===12?1:jm+1, 1);
  return {first, days:Math.round((next-first)/DAY_MS)};
}
