const $=id=>document.getElementById(id);
const places=[
 {name:'Bali',country:'Indonesia',img:'bali',note:'Temples & island stays',nights:4,price:38500,plan:'Ubud temple walks, rice terraces and two days on the coast.'},
 {name:'Maldives',country:'Maldives',img:'maldives',note:'Overwater escapes',nights:3,price:54800,plan:'A lagoon-side stay, a guided reef visit and an island afternoon.'},
 {name:'Phuket',country:'Thailand',img:'thailand',note:'Beaches & island hopping',nights:4,price:32900,plan:'Explore Phuket Old Town, island-hop and spend a day at the beach.'},
 {name:'Sri Lanka',country:'Sri Lanka',img:'sri-lanka',note:'Highlands & slow travel',nights:5,price:36500,plan:'Explore hill country, visit a tea estate and unwind on the southern coast.'},
 {name:"Cox’s Bazar",country:"Bangladesh",img:"cox",note:"Sea beach & coastal drives",nights:3,price:11500,plan:"Walk the beach, visit Himchari and follow Marine Drive to Inani."},
 {name:"Sreemangal",country:"Bangladesh",img:"sreemangal",note:"Tea gardens & forest walks",nights:2,price:7800,plan:"Spend a morning among tea gardens, explore Lawachara with a guide and sample local tea.",ground:true},
 {name:"Sajek Valley",country:"Bangladesh",img:"sajek",note:"Hilltop stays & cloud views",nights:2,price:9600,plan:"Stay on the ridge, catch the morning light over the hills and enjoy a guided walk.",ground:true},
 {name:"Sundarbans",country:"Bangladesh",img:"sundarbans",note:"Mangrove creeks & river trips",nights:3,price:14500,plan:"Join a guided boat journey from Mongla through tidal creeks and mangrove landscapes.",ground:true},
 {name:"Pokhara",country:"Nepal",img:"pokhara",note:"Lakeside stays & mountain views",nights:4,price:31000,plan:"Walk the shores of Phewa Lake, take a boat ride and watch the sunrise from Sarangkot."},
 {name:"Singapore",country:"Singapore",img:"singapore",note:"Marina Bay & city gardens",nights:3,price:45500,plan:"Explore the waterfront at Marina Bay, wander the gardens and discover neighbourhood food centres."}
];
const modes=['Flights','Hotels','Packages'], icons=['✈','▦','◇'];
const fee=n=>'৳'+n.toLocaleString('en-BD');
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function ahead(days){let d=new Date();d.setDate(d.getDate()+days);return iso(d)}
let mode='Flights',current=null,bookings=[];
try{bookings=JSON.parse(localStorage.getItem('araboTrips')||'[]')}catch{}
function select(title,id,values){return '<label>'+title+'<select id="'+id+'">'+values.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'}
function tabs(next){mode=next;$('tabs').innerHTML=modes.map((m,i)=>'<button type="button" aria-pressed="'+(m===mode)+'" class="'+(m===mode?'active':'')+'">'+icons[i]+' &nbsp;'+m+'</button>').join('');
 [...$('tabs').children].forEach((el,i)=>el.onclick=()=>tabs(modes[i]));
 const date=(label,id,n)=>'<label>'+label+'<input required id="'+id+'" type="date" min="'+ahead(0)+'" value="'+ahead(n)+'"></label>';
 $('fields').innerHTML=(mode==='Flights'?select('From','origin',['Dhaka','Chattogram','Sylhet']):'')+select(mode==='Flights'?'To':'Destination','place',places.filter(p=>mode!=='Flights'||!p.ground).map(p=>p.name))+date(mode==='Hotels'?'Check-in':'Departure','start',14)+(mode==='Hotels'?date('Check-out','end',17):'')+select('Travellers','people',['1 traveller','2 travellers','3 travellers','4 travellers']);
 document.querySelector('.searchBtn').textContent='Search '+mode.toLowerCase();}
function show(html){$('content').innerHTML=html;if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0}
function card(p){return '<button class="card"><div class="photo"><img src="'+p.img+'.jpg" alt="'+p.name+' travel inspiration"><span class="country">'+p.country+'</span></div><h3>'+p.name+'</h3><small>'+p.note+'</small></button>'}
function renderPlaces(id,items){
 const grid=$(id);
 grid.innerHTML=items.map(card).join('');
 [...grid.children].forEach((button,i)=>button.onclick=()=>destination(items[i]));
}
renderPlaces('domesticCards',places.filter(p=>p.country==='Bangladesh'));
renderPlaces('cards',places.filter(p=>p.country!=='Bangladesh'));

$('footerTrips').onclick=tripList;
document.querySelectorAll('[data-mode]').forEach(button=>button.onclick=()=>{
 tabs(button.dataset.mode);$('searchBox').scrollIntoView();$('place').focus();
});
const photoFiles={'Cox’s Bazar':"Cox's_Bazaar_Sunset_Sep2019.jpg",'Sreemangal':'Sreemangal_tea_garden_2017-08-20.jpg','Sajek Valley':'Sajek_Valley_2_(cropped).jpg','Sundarbans':'Save_the_sundarbans_20.jpg','Pokhara':'Phewa_lake,_Pokhara.jpg','Singapore':'Marina_Bay_Singapore-3499.jpg'};
$('credits').onclick=()=>show('<h2>Photo credits</h2><p>Destination photographs via Wikimedia Commons. Select a location for the photographer and licence.</p>'+Object.entries(photoFiles).map(([name,file])=>'<p><a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file)+'" target="_blank" rel="noopener">'+name+'</a></p>').join('')+'<p>Island collection photography via Unsplash.</p>');
function destination(p){show('<img class="dialogimg" src="'+p.img+'.jpg" alt="'+p.name+'"><h2>'+p.name+'</h2><p>'+p.plan+'</p><div class="row"><h3>'+p.nights+'-night escape</h3><p>Sample package from '+fee(p.price)+' per traveller. Accommodation, breakfast and a guided visit included. Flights booked separately.</p><button class="primary" id="choose">Choose travel dates</button></div>');$('choose').onclick=()=>{$('dialog').close();tabs('Packages');$('place').value=p.name;$('searchBox').scrollIntoView();$('start').focus()}}
$('allDest').onclick=()=>{show('<h2>Explore destinations</h2>'+places.map(p=>'<div class="row"><h3>'+p.name+'</h3><p>'+p.note+'</p><button class="primary">View destination</button></div>').join(''));[...$('content').querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>destination(places[i]))};
$('packages').onclick=()=>{tabs('Packages');$('searchBox').scrollIntoView();$('place').focus()};
$('searchForm').onsubmit=e=>{e.preventDefault();const p=places.find(x=>x.name===$('place').value),start=$('start').value,end=$('end')?.value,people=parseInt($('people').value),origin=$('origin')?.value;
 if(end&&end<=start){$('end').setCustomValidity('Choose a check-out after check-in.');$('end').reportValidity();$('end').oninput=()=>$('end').setCustomValidity('');return}
 const nights=end?(Date.parse(end)-Date.parse(start))/86400000:p.nights;
 const opts=mode==='Flights'?[['Economy saver',Math.round(p.price*.62)*people,'One-way · Cabin baggage included'],['Economy flexible',Math.round(p.price*.78)*people,'One-way · Checked baggage included']]:mode==='Hotels'?[['Garden room',4200*nights*Math.ceil(people/2),'Breakfast included'],['Deluxe suite',6800*nights*Math.ceil(people/2),'Breakfast and transfers included']]:[['Classic escape',p.price*people,p.plan],['Comfort escape',(p.price+9500)*people,p.plan+' Private transfers included.']];
 const context=(origin?origin+' to ':'')+p.name+' · '+start+(end?' to '+end:'')+' · '+people+' traveller'+(people===1?'':'s');
 const basis=mode==='Hotels'?nights+' nights · '+Math.ceil(people/2)+' room(s)':mode==='Packages'?nights+' nights · Flights excluded':'One-way fare';
 show('<h2>'+mode+' in '+p.name+'</h2><p>'+context+'</p><p class="muted">Sample availability · Prices in BDT</p>'+opts.map(o=>'<div class="row"><h3>'+o[0]+'</h3><p>'+o[2]+'</p><p>'+basis+' · <b>'+fee(o[1])+' total</b></p><button class="primary">Review booking</button></div>').join(''));
 [...$('content').querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{current={name:p.name+' · '+opts[i][0],context,total:opts[i][1],basis};review()})};
function review(){show('<h2>Review your trip</h2><div class="row"><h3>'+current.name+'</h3><p>'+current.context+'</p><p>'+current.basis+'</p><b>Total '+fee(current.total)+'</b></div><p class="muted">Demo reservation saved on this device. No payment is taken or ticket issued.</p><button class="primary" id="confirm">Save demo booking</button>');$('confirm').onclick=()=>{const id='AR-'+crypto.randomUUID().slice(0,8).toUpperCase();bookings.unshift({...current,id});let message='Saved on this device.';try{localStorage.setItem('araboTrips',JSON.stringify(bookings))}catch{message='Saved for this session only.'}show('<h2>Trip saved</h2><p>'+message+' Booking reference <b>'+id+'</b></p><button id="openTrips" class="primary">My trips</button>');$('openTrips').onclick=tripList}}
function tripList(){show('<h2>My trips</h2>'+(bookings.length?bookings.map(t=>'<div class="row"><h3>'+t.name+'</h3><p>'+t.context+'</p><p>'+t.id+' · '+fee(t.total)+'</p><small>Demo booking</small></div>').join(''):'<p>Your saved demo bookings will appear here.</p>'))}
$('trips').onclick=tripList;$('close').onclick=()=>$('dialog').close();tabs('Flights');

const offers = [
  ['cox','সমুদ্রের ডাকে','Coastal escape','sea'],
  ['sajek','মেঘের দেশে','Hill country','hill'],
  ['maldives','Into the blue','Lagoon stays','lagoon'],
  ['sundarbans','নদীর পথে','River journeys','hill'],
  ['singapore','City after dark','City breaks','sea'],
  ['sri-lanka','Tea trails','Highland stays','lagoon']
];
const campaigns = [
  ['sreemangal','চায়ের দেশে দুই রাত','A tea-country weekend'],
  ['pokhara','পাহাড়ের ছায়ায়','Lakeside days in Pokhara']
];
function offerPlace(key) { return places.find(place => place.img === key); }
function wirePackages(container) {
  container.querySelectorAll('[data-trip]').forEach(button => {
    button.onclick = () => destination(offerPlace(button.dataset.trip));
  });
}
function offerPage(page) {
  $('offerCards').innerHTML = offers.slice(page*3,page*3+3).map(([key,title,tag,color]) => {
    const p = offerPlace(key);
    return '<button class="offerTile '+color+'" data-trip="'+key+'"><img src="'+key+'.jpg" alt=""><span class="offerCopy"><small>'+p.name+' · '+tag+'</small><strong>'+title+'</strong><span>'+p.nights+' nights from '+fee(p.price)+'</span><u>View details</u></span></button>';
  }).join('');
  wirePackages($('offerCards'));
  [...$('offerPager').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(page===i)));
}
for(let page=0;page<Math.ceil(offers.length/3);page++){
  const dot=document.createElement('button');
  dot.setAttribute('aria-label','Show offer page '+(page+1));
  dot.onclick=()=>offerPage(page);
  $('offerPager').append(dot);
}
offerPage(0);
let campaignIndex=0;
function showCampaign(index) {
  campaignIndex=(index+campaigns.length)%campaigns.length;
  const [key,title,subtitle]=campaigns[campaignIndex];
  const p=offerPlace(key);
  const box=$('campaignBody');
  box.innerHTML='<img src="'+key+'.jpg" alt=""><div class="campaignText"><small>'+subtitle+'</small><h3 lang="bn">'+title+'</h3><p>'+p.name+' · '+p.nights+' nights · '+fee(p.price)+' / person</p></div><button class="primary" data-trip="'+key+'">View package</button>';
  wirePackages(box);
}
$('prevCampaign').onclick=()=>showCampaign(campaignIndex-1);
$('nextCampaign').onclick=()=>showCampaign(campaignIndex+1);
showCampaign(0);
$('hotCards').innerHTML=[['bali','Ubud & the coast'],['thailand','Island-hop from Phuket'],['sundarbans','Cruise the mangrove creeks']].map(([key,title])=>{
  const p=offerPlace(key);
  return '<button class="hotCard" data-trip="'+key+'"><div class="hotPhoto"><img src="'+key+'.jpg" alt=""><b>'+p.nights+' nights</b></div><div class="hotCopy"><small>'+p.name+'</small><h3>'+title+'</h3><span>From <b>'+fee(p.price)+'</b> / person</span></div></button>';
}).join('');
wirePackages($('hotCards'));

const navButton = $('menuBtn');
function closeNavigation() {
  navButton.setAttribute('aria-expanded','false');
  $('mainNav').classList.remove('opened');
}
navButton.onclick = () => {
  const expanded = navButton.getAttribute('aria-expanded') === 'true';
  navButton.setAttribute('aria-expanded', String(!expanded));
  $('mainNav').classList.toggle('opened', !expanded);
};
$('mainNav').addEventListener('click',closeNavigation);
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && navButton.getAttribute('aria-expanded')==='true'){
    closeNavigation();navButton.focus();
  }
});
const heroPlaces=['bali','sajek','maldives'];
let heroIndex=0;
function changeHero(step) {
  heroIndex=(heroIndex+step+heroPlaces.length)%heroPlaces.length;
  const place=offerPlace(heroPlaces[heroIndex]);
  document.querySelector('.heroScene').style.backgroundImage='url('+place.img+'.jpg)';
  $('heroPlace').textContent=place.name===place.country?place.name:place.name+', '+place.country;
}
$('heroPrev').onclick=()=>changeHero(-1);
$('heroNext').onclick=()=>changeHero(1);
$('heroPlace').onclick=()=>destination(offerPlace(heroPlaces[heroIndex]));
