const DB_NAME='atilie-calendar';
const DB_VERSION=1;
const STORES=['customers','bookings','sessions','payments',
'deliverables','reminders','settings','occasions','people'];
let _db=null;

function openDB(){
  if(_db) return Promise.resolve(_db);
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded=()=>{
      const db=req.result;
      STORES.forEach(n=>{
        if(!db.objectStoreNames.contains(n)){
          db.createObjectStore(n,{keyPath:'id',autoIncrement:true});
        }
      });
    };
    req.onsuccess=()=>{_db=req.result;resolve(_db);};
    req.onerror=()=>reject(req.error);
  });
}
function dbRun(store,mode,fn){
  return openDB().then(db=>new Promise((resolve,reject)=>{
    const t=db.transaction(store,mode);
    const r=fn(t.objectStore(store));
    t.oncomplete=()=>resolve(r?r.result:undefined);
    t.onerror=()=>reject(t.error);
    t.onabort=()=>reject(t.error);
  }));
}
const dbAll=s=>dbRun(s,'readonly',o=>o.getAll());
const dbGet=(s,id)=>dbRun(s,'readonly',o=>o.get(id));
const dbAdd=(s,rec)=>dbRun(s,'readwrite',o=>o.add(rec));
const dbPut=(s,rec)=>dbRun(s,'readwrite',o=>o.put(rec));
const dbDelete=(s,id)=>dbRun(s,'readwrite',o=>o.delete(id));

// درخواست ذخیرهٔ ماندگار تا مرورگر داده‌ها را خودکار پاک نکند
if(navigator.storage&&navigator.storage.persist){navigator.storage.persist();}
