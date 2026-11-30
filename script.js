const OWNER_WHATSAPP = "917085920589"; // Owner WhatsApp number, India country code + digits only

// Demo catalogue. Replace sample names, prices and photos with the client's actual catalogue.
const products = [
  {id:1,c:"c",n:"Rose Scented Candle",p:600,d:"Soft floral notes for a gentle, romantic mood.",i:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"},
  {id:2,c:"c",n:"Vanilla Glow Candle",p:550,d:"Warm, creamy vanilla for cosy evenings.",i:"https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&w=700&q=85"},
  {id:3,c:"c",n:"Lavender Calm Candle",p:650,d:"A soothing lavender-inspired fragrance.",i:"https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=700&q=85"},
  {id:4,c:"c",n:"Jasmine Bloom Candle",p:620,d:"Fresh, delicate floral fragrance.",i:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"},
  {id:5,c:"f",n:"Rose Pouch Freshener",p:180,d:"A soft floral touch for wardrobes and drawers.",i:"assets/pouch-rose.jpg"},
  {id:6,c:"f",n:"Lavender Pouch Freshener",p:200,d:"Relaxing fragrance for cupboards and small spaces.",i:"assets/pouch-lavender.jpg"},
  {id:7,c:"f",n:"Ocean Breeze Pouch",p:220,d:"A crisp, airy fragrance for everyday freshness.",i:"assets/pouch-ocean.jpg"},
  {id:8,c:"f",n:"Sandalwood Pouch",p:250,d:"A warm, woody scent for a welcoming home.",i:"assets/pouch-sandalwood.jpg"}
];

let bag = [], user = localStorage.aeSession || null, mode = "login";
const $ = id => document.getElementById(id);
const rs = n => "₹" + n.toLocaleString("en-IN");
const users = () => JSON.parse(localStorage.aeUsers || "{}");
const save = u => localStorage.aeUsers = JSON.stringify(u);

function draw() {
  for (const [id, category] of [["candleGrid","c"],["freshGrid","f"]]) {
    const list = products.filter(p => p.c === category);
    $(id).innerHTML = list.map(p => `
      <article class="card">
        <div class="photo"><img src="${p.i}" alt="${p.n}" loading="lazy" onerror="this.onerror=null;this.src='assets/pouch-rose.jpg';"></div>
        <h3>${p.n}</h3><p>${p.d}</p>
        <div class="buy"><b>${rs(p.p)}</b>
          <div class="actions"><button onclick="add(${p.id})">Add to bag</button><button class="buyNow" onclick="buyNow(${p.id})">Buy now</button></div>
        </div>
      </article>`).join("");
  }
}
function add(id) { const x=bag.find(x=>x.id===id); x?x.q++:bag.push({id,q:1}); drawBag(); toast("Added to your bag."); }
function buyNow(id) { bag=[{id,q:1}]; drawBag(); if(!user){auth("login");toast("Sign in to continue your order.");return;} checkoutWhatsApp(); }
function drawBag() {
  $("count").textContent=bag.reduce((s,x)=>s+x.q,0);
  $("items").innerHTML=bag.length?bag.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="line"><span>${p.n}<br>${rs(p.p)} × ${x.q}</span><span>${rs(p.p*x.q)}<br><button onclick="qty(${p.id},-1)">−</button> <button onclick="qty(${p.id},1)">+</button></span></div>`}).join(""):"<p class='hint'>Your bag is empty.</p>";
  $("total").textContent=rs(bag.reduce((s,x)=>s+products.find(p=>p.id===x.id).p*x.q,0));
}
function qty(id,n){const x=bag.find(x=>x.id===id);x.q+=n;if(x.q<1)bag=bag.filter(y=>y.id!==id);drawBag();}
function panel(id){close();$(id).classList.add("open");$("shade").classList.add("open");}
function close(){["drawer","auth","profile","shade"].forEach(id=>$(id).classList.remove("open"));}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200);}
function auth(m){mode=m;$("authTitle").textContent=m==="signup"?"Create your account.":"Welcome back.";$("nameWrap").classList.toggle("hide",m!=="signup");$("addressWrap").classList.toggle("hide",m!=="signup");$("name").required=$("address").required=m==="signup";$("authSubmit").textContent=m==="signup"?"Create account":"Sign in";$("switchText").textContent=m==="signup"?"Already registered?":"New here?";$("switch").textContent=m==="signup"?"Sign in":"Create an account";$("authForm").reset();panel("auth");}
$("authForm").onsubmit=e=>{e.preventDefault();const us=users(),ph=$("phone").value.trim(),pw=$("pass").value;if(mode==="signup"){if(us[ph])return toast("Number already registered.");us[ph]={name:$("name").value.trim(),phone:ph,address:$("address").value.trim(),password:pw};save(us);}else if(!us[ph]||us[ph].password!==pw)return toast("Incorrect mobile number or password.");user=ph;localStorage.aeSession=ph;close();$("account").textContent="My profile";toast(mode==="signup"?"Account created.":"Welcome back.");};
$("switch").onclick=()=>auth(mode==="signup"?"login":"signup");
function profile(){if(!user)return auth("login");const u=users()[user];$("pname").value=u.name;$("pphone").value=u.phone;$("paddress").value=u.address;panel("profile");}
$("profileForm").onsubmit=e=>{e.preventDefault();const us=users(),ph=$("pphone").value.trim();if(ph!==user&&us[ph])return toast("That number is already registered.");const u=us[user];delete us[user];us[ph]={...u,name:$("pname").value.trim(),phone:ph,address:$("paddress").value.trim()};save(us);user=ph;localStorage.aeSession=ph;close();toast("Details saved.");};
$("logout").onclick=()=>{user=null;localStorage.removeItem("aeSession");$("account").textContent="Sign in";close();};
function checkoutWhatsApp(){
  if(!bag.length)return toast("Your bag is empty.");
  if(!user){close();auth("login");return toast("Please sign in first.");}
  const u=users()[user];if(!u||!u.name||!u.phone||!u.address){close();profile();return toast("Please complete your delivery details.");}
  if(OWNER_WHATSAPP.includes("X"))return toast("Add owner's WhatsApp number in script.js first.");
  const lines=bag.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.n} × ${x.q} — ${rs(p.p*x.q)}`}).join("\n");
  const sum=bag.reduce((s,x)=>s+products.find(p=>p.id===x.id).p*x.q,0);
  const msg=`Hi! I want to order from Aromic Essence.\n\n${lines}\n\nSubtotal: ${rs(sum)}\n\nName: ${u.name}\nMobile: ${u.phone}\nDelivery address: ${u.address}\n\nPlease confirm my order. Thank you!`;
  window.open("https://wa.me/"+OWNER_WHATSAPP+"?text="+encodeURIComponent(msg),"_blank");close();
}
$("checkout").onclick=checkoutWhatsApp;
$("account").onclick=()=>user?profile():auth("login");$("cartbtn").onclick=()=>panel("drawer");$("shade").onclick=close;document.querySelectorAll("[data-close]").forEach(b=>b.onclick=close);
draw();drawBag();$("account").textContent=user&&users()[user]?"My profile":"Sign in";
