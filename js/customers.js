let custQuery='';
let editingId=null;
const byId=id=>document.getElementById(id);

function normPhone(s){
  return String(s||'')
    .replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/\D/g,'');
}
function esc(s){
  return String(s||'').replace(/[&<>"']/g,c=>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function toast(msg){
  const t=byId('toast');
  t.textContent=msg;t.hidden=false;
  clearTimeout(toast.h);
  toast.h=setTimeout(()=>{t.hidden=true;},2200);
}
function phoneRow(label,num){
  if(!num) return '';
  return `<div class="ph"><span>${label}: </span><a href="tel:${num}">${faNum(num)}</a></div>`;
}

async function renderCustomers(){
  let list=await dbAll('customers');
  const q=custQuery.trim().toLowerCase();
  const qn=normPhone(q);
  if(q){
    list=list.filter(c=>
      c.name.toLowerCase().includes(q)||
      (qn&&[c.phone,c.bphone,c.phone2].some(p=>p&&p.includes(qn))));
  }
  list.sort((a,b)=>b.createdAt-a.createdAt);
  if(!list.length){
    byId('customerList').innerHTML=
      `<div class="empty"><div class="big">👥</div>
       <p>${q?'نتیجه‌ای پیدا نشد.':'هنوز مشتری ثبت نشده است.'}</p></div>`;
    return;
  }
  byId('customerList').innerHTML=list.map(c=>`
    <div class="cust">
      <div class="cname">${esc(c.name)}</div>
      ${phoneRow('مشتری',c.phone)}
      ${c.booker?`<div class="ph"><span>رزروکننده: </span>${esc(c.booker)}</div>`:''}
      ${phoneRow('شمارهٔ رزروکننده',c.bphone)}
      ${phoneRow('تماس دوم',c.phone2)}
      ${c.notes?`<div class="note">${esc(c.notes)}</div>`:''}
      <div class="acts">
        <a class="chip" href="tel:${c.phone}">📞 تماس</a>
        <a class="chip" href="sms:${c.phone}">✉️ پیامک</a>
        <button class="chip" data-act="copy" data-id="${c.id}">📋 کپی</button>
        <button class="chip" data-act="edit" data-id="${c.id}">✏️ ویرایش</button>
        <button class="chip del" data-act="del" data-id="${c.id}">🗑️</button>
      </div>
    </div>`).join('');
}

function openForm(c){
  editingId=c?c.id:null;
  byId('formTitle').textContent=c?'ویرایش مشتری':'مشتری جدید';
  byId('f_name').value=c?c.name:'';
  byId('f_phone').value=c?c.phone:'';
  byId('f_booker').value=c?c.booker||'':'';
  byId('f_bphone').value=c?c.bphone||'':'';
  byId('f_phone2').value=c?c.phone2||'':'';
  byId('f_notes').value=c?c.notes||'':'';
  byId('formError').textContent='';
  byId('formSheet').hidden=false;
}
function closeForm(){byId('formSheet').hidden=true;}

async function saveCustomer(){
  const err=m=>{byId('formError').textContent=m;};
  const name=byId('f_name').value.trim();
  const phone=normPhone(byId('f_phone').value);
  if(!name) return err('نام مشتری را وارد کنید.');
  if(phone.length<10||phone.length>11) return err('شمارهٔ موبایل مشتری درست نیست.');
  const bphone=normPhone(byId('f_bphone').value);
  const phone2=normPhone(byId('f_phone2').value);
  if(bphone&&bphone.length<10) return err('شمارهٔ رزروکننده درست نیست.');
  if(phone2&&phone2.length<10) return err('شمارهٔ تماس دوم درست نیست.');
  const all=await dbAll('customers');
  const dup=all.find(c=>c.phone===phone&&c.id!==editingId);
  if(dup) return err(`این شماره قبلاً برای «${dup.name}» ثبت شده است.`);
  const rec={
    name,phone,bphone,phone2,
    booker:byId('f_booker').value.trim(),
    notes:byId('f_notes').value.trim()
  };
  if(editingId){
    const old=await dbGet('customers',editingId);
    await dbPut('customers',{...old,...rec,id:editingId});
  }else{
    await dbAdd('customers',{...rec,createdAt:Date.now()});
  }
  closeForm();
  toast('ذخیره شد ✔');
  renderCustomers();
}

byId('addCustomer').onclick=()=>openForm(null);
byId('saveCustomer').onclick=saveCustomer;
byId('cancelForm').onclick=closeForm;
byId('formSheet').onclick=e=>{if(e.target.id==='formSheet')closeForm();};
byId('q').oninput=e=>{custQuery=e.target.value;renderCustomers();};

byId('customerList').onclick=async e=>{
  const b=e.target.closest('[data-act]');
  if(!b) return;
  const id=+b.dataset.id;
  const c=await dbGet('customers',id);
  if(b.dataset.act==='edit') openForm(c);
  if(b.dataset.act==='copy'){
    try{await navigator.clipboard.writeText(c.phone);toast('شماره کپی شد');}
    catch(_){toast('کپی انجام نشد');}
  }
  if(b.dataset.act==='del'){
    if(confirm(`«${c.name}» حذف شود؟ این کار برگشت‌پذیر نیست.`)){
      await dbDelete('customers',id);
      toast('حذف شد');
      renderCustomers();
    }
  }
};
