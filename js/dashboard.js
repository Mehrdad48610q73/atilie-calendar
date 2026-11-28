const faMoney=n=>new Intl.NumberFormat('fa-IR').format(n);

const DASH_SECTIONS=[
['🕒','برنامه‌های امروز','برنامه‌ای برای امروز ثبت نشده است.',null],
['✨','مراسم‌های نزدیک','مراسمی در پیش نیست.',['events','همه مراسم‌ها']],
['🆕','رزروهای جدید','رزرو جدیدی ثبت نشده است.',['booking','ثبت رزرو']],
['💳','پرداخت‌های باقی‌مانده','پرداخت باقی‌مانده‌ای وجود ندارد.',['finance','امور مالی']],
['🛠️','پروژه‌های در حال انجام','پروژهٔ فعالی وجود ندارد.',['projects','مدیریت پروژه‌ها']],
['📦','تحویل‌های نزدیک','تحویل نزدیکی در پیش نیست.',['projects','مدیریت پروژه‌ها']],
['🗓️','مناسبت‌های امروز','داده‌های مناسبت‌ها در قدم‌های بعدی اضافه می‌شود.',['occasions','همه مناسبت‌ها']],
['🌟','تولد شخصیت‌های امروز','داده‌های چهره‌ها در قدم‌های بعدی اضافه می‌شود.',['people','چهره‌ها']]
];

async function renderDashboard(){
  const customers=await dbAll('customers');
  // فعلاً فقط تعداد مشتریان واقعی است. بقیه در قدم‌های بعد
  // (رزرو، مالی، پروژه) به داده‌های واقعی وصل می‌شوند.
  const S={todayCount:0,bookingsMonth:0,upcoming:0,photo:0,video:0,
    formality:0,customers:customers.length,editing:0,ready:0,
    undelivered:0,late:0,deposit:0,due:0};

  byId('heroText').textContent=(S.todayCount||S.upcoming)
    ?`امروز ${faNum(S.todayCount)} برنامه در تقویم دارید و ${faNum(S.upcoming)} مراسم پیش رو در صف اجرا هستند.`
    :'امروز برنامه‌ای در تقویم ندارید. با «رزرو جدید» اولین رزرو را ثبت کنید.';

  const sq=(cls,ic,n,l)=>`<div class="card"><div class="ic ${cls}">${ic}</div>
    <div class="n">${faNum(n)}</div><div class="l">${l}</div></div>`;
  const wd=(cls,ic,icCls,n,l)=>`<div class="wide ${cls}"><div class="ic ${icCls}">${ic}</div>
    <div><div class="n">${faNum(n)}</div><div class="l">${l}</div></div></div>`;
  const money=(ic,icCls,n,l)=>`<div class="wide"><div class="ic ${icCls}">${ic}</div>
    <div><div class="n">${faMoney(n)} <small>تومان</small></div>
    <div class="l">${l}</div></div></div>`;

  byId('dashStats').innerHTML=
    `<div class="grid2">
      ${sq('purple','📅',S.bookingsMonth,'رزروهای این ماه')}
      ${sq('purple','✨',S.upcoming,'مراسم‌های پیش رو')}
      ${sq('teal','📷',S.photo,'جلسات عکاسی')}
      ${sq('blue','🎥',S.video,'فیلم‌برداری پیش رو')}
      ${sq('green','☀️',S.formality,'جلسات فرمالیته')}
      ${sq('purple','👥',S.customers,'تعداد مشتریان')}
    </div>`+
    wd('', '🎞️','blue',S.editing,'در حال تدوین و آماده‌سازی')+
    wd('ok','✅','green',S.ready,'پروژه‌های آمادهٔ تحویل')+
    wd('','📦','gold',S.undelivered,'پروژه‌های تحویل‌نشده')+
    wd('danger','⚠️','red',S.late,'تحویل‌های عقب‌افتاده')+
    money('💵','green',S.deposit,'مجموع بیعانه‌های دریافتی')+
    money('👛','gold',S.due,'مجموع مطالبات باقی‌مانده');

  byId('dashSections').innerHTML=DASH_SECTIONS.map(s=>`
    <div class="sec">
      <div class="sec-head">
        <div class="ic purple">${s[0]}</div>
        <div class="t">${s[1]}</div>
        ${s[3]?`<a data-go="${s[3][0]}">${s[3][1]}</a>`:''}
      </div>
      <div class="sec-empty">${s[2]}</div>
    </div>`).join('');
           }
