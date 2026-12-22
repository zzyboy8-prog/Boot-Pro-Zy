const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+(+n).toFixed(2);
const fdate=t=>new Date(t).toLocaleString('km-KH');
async function api(url,method='GET',body){
  const opt={method,headers:{}};
  if(method!=='GET'){opt.headers['Content-Type']='application/json';opt.body=JSON.stringify(body||{})}
  const r=await fetch(url,opt);
  const d=await r.json().catch(()=>({}));
  if(r.status===401&&!location.pathname.includes('auth'))location.href='/auth.html';
  if(!r.ok)throw new Error(d.error||'Error');
  return d;
}
function say(t,ok){const m=$('msg');if(!m)return alert(t);m.textContent=t;m.className='msg '+(ok?'ok':'err');setTimeout(()=>m.className='msg',5000)}
function tabs(){
  document.querySelectorAll('.side a[data-p]').forEach(a=>a.onclick=()=>show(a.dataset.p));
}
function show(p){
  document.querySelectorAll('.panel').forEach(e=>e.classList.toggle('show',e.id===p));
  document.querySelectorAll('.side a[data-p]').forEach(a=>a.classList.toggle('active',a.dataset.p===p));
  if(window.onShow)window.onShow(p);
}
async function logout(){await api('/api/logout','POST');location.href='/auth.html'}
function fileToDataURL(f){return new Promise((ok,no)=>{if(!f)return ok(null);
  if(!/^image\/(png|jpeg|webp)$/.test(f.type))return no(new Error('ប្រើតែ PNG/JPG/WEBP'));
  const r=new FileReader();r.onload=()=>{
    const img=new Image();img.onload=()=>{const m=900,s=Math.min(1,m/Math.max(img.width,img.height));
      const c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',0.8))};
    img.onerror=()=>no(new Error('រូបភាពមិនត្រឹមត្រូវ'));img.src=r.result};
  r.onerror=()=>no(new Error('Error'));r.readAsDataURL(f)})}
