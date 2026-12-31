{
const $=s=>document.querySelector(s),rows=(id,a,h)=>{$(id+' tbody').innerHTML=a.map(r=>'<tr>'+r.map((c,i)=>i?`<td data-l="${h[i]}"${h.us===i?' class="us"':''}>${c}</td>`:`<th scope="row">${c}</th>`).join('')+'</tr>').join('')};
rows('#spec',[['Outer box','Tough, reusable shell with a sealed lid','$20 to $40'],['Insulation','Aerogel blanket or vacuum panels','$40 to $120'],['Cooling layer','Material that melts near 5 °C','$20 to $50'],['Logger','ESP32 board, DS18B20 waterproof probe, memory card or Bluetooth','$20 to $35'],['Whole box','Fits 0.5 and 1.0 mL vials and insulin pens','$100 to $245']],['','What it is','Parts cost']);
const h=['','FrostLine goal','Standard cold box','Arktek YBC-5','Solar fridge'];h.us=1;
rows('#comp',[['Price','$299','$75 to $140','$2,393','$1,690 to $10,740'],['Time without power','7 days','At least 2 to 4 days, by model','35 days','Runs on sunlight'],['Needs','Nothing','Ice packs','Ice packs','Sun and panels'],['Temperature record','Every hour, built in','Separate device','Not checked','Depends on model'],['WHO listed','Not yet','Many models','Yes','Many models']],h);
rows('#tg',[['2027','2 test boxes','0'],['2028','10','5'],['2029','160','20'],['2030','660','60']],['','Boxes in use','Sites']);
$('#mk').innerHTML=[['2024','$0.86 billion',71],['2029, forecast','$1.21 billion',100]].map((r,i)=>`<div${i?' class="r"':''}><b>${r[1]}</b> ${r[0]}<i style="width:${r[2]}%"></i></div>`).join('');
$('#tm').innerHTML=[['Aaryan','Engineering lead','Designs the box, the insulation, the heat model and the logger.'],['Gopika','Biomedical and data lead','Sets the storage limits and test method, and reads the results.'],['Kayla','Chemistry and global health lead','Chooses the cooling material and leads user research and impact.'],['Ananya','Build, testing and marketing','Builds and tests the box, and writes the competition and sales plans.'],['Sruthi','Build, testing and finance','Builds and tests the box, and writes the costs and fundraising plans.']].map(r=>`<div><span class="face" aria-hidden="true">${r[0][0]}</span><h3>${r[0]}</h3><b>${r[1]}</b><p>${r[2]}</p></div>`).join('');
// The video section stays hidden if video/frostline.mp4 is missing.
const film=$('#film');
film.addEventListener('error',()=>{$('#video').hidden=true;$('[data-jump]').hidden=true;});
film.src='video/frostline.mp4';
const pages=[...document.querySelectorAll('.page')],links=[...document.querySelectorAll('nav a:not(.brand)')];
const show=(first)=>{const id=location.hash.slice(1),video=id==='video',p=pages.find(x=>x.id===id)||pages[0];
 pages.forEach(x=>x.hidden=x!==p);links.forEach(a=>a.hash==='#'+p.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(video)$('#video').scrollIntoView();else if(!first)scrollTo(0,0);};
addEventListener('hashchange',()=>show());show(true);
document.querySelector('[data-jump]').addEventListener('click',e=>{e.preventDefault();$('#video').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
}
