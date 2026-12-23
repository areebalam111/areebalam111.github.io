const paths = {
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 right:'M3 12h18m-7-7 7 7-7 7',
 up:'M5 19 19 5M6 5h13v13',
 pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 mail:'M2 5h20v14H2zM2 6l10 7 10-7',
 chart:'M3 21V12h4v9zM10 21V7h4v14zM17 21V3h4v18z',
 trend:'M2 18l7-7 4 4 9-10m-7 0h7v7',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
 cup:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 6 5 6m11-6h4q0 6-5 6M12 15v5m-5 1h10'
};
function render(id,items){
 const list=document.getElementById(id);
 if(!items.length) list.innerHTML='<div class="row">No articles yet<p>My first article on investment research and risk will appear here.</p></div>';
 for(const item of items){
  const row=document.createElement(item.url?'a':'div');
  row.className='row';
  if(item.url){row.href=item.url;if(/^https?:\/\//i.test(item.url)){row.target='_blank';row.rel='noopener'}}
  if(item.image){
   row.classList.add('insight-card');
   const media=document.createElement('div');media.className='insight-media';
   const img=document.createElement('img');img.src=item.image;img.alt=item.imageAlt||'';img.loading='lazy';
   const credit=document.createElement('span');credit.textContent=item.imageCredit||'';media.append(img,credit);row.append(media);
  }
  for(const field of ['label','title','description']){
   const el=document.createElement({label:'small',title:'h3',description:'p'}[field]);
   el.textContent=item[field];row.append(el);
  }
  if(item.url)row.insertAdjacentHTML('beforeend','<i data-icon="up"></i>');
  if (item.files?.length) {
   const files = document.createElement('div');
   files.className = 'project-files';
   for (const file of item.files) {
    const link = document.createElement('a');
    link.href = file.url;
    link.textContent = file.label + ' ↗';
    link.target = '_blank';
    link.rel = 'noopener';
    files.append(link);
   }
   row.append(files);
  }
  if (item.previews?.length) {
   const gallery = document.createElement('div');
   gallery.className = 'project-gallery';
   for (const preview of item.previews) {
    const link = document.createElement('a');
    link.href = preview.url;
    link.target = '_blank';
    link.rel = 'noopener';
    const image = document.createElement('img');
    image.src = preview.url;
    image.alt = preview.label;
    image.loading = 'lazy';
    const caption = document.createElement('span');
    caption.textContent = preview.label + ' ↗';
    link.append(image, caption);
    gallery.append(link);
   }
   row.append(gallery);
  }
  list.append(row);
 }
}
render('work',projects);
render('posts',insights);
document.querySelectorAll('i').forEach(el=>el.innerHTML='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[el.dataset.icon]+'"/></svg>');
function route(){
 const hash=['#projects','#insights','#contact'].includes(location.hash)?location.hash:'#home';
 document.querySelectorAll('section').forEach(s=>s.hidden='#'+s.id!==hash);
 document.querySelectorAll('nav a').forEach(a=>a.hash===hash?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=hash==='#home'?'Areeb Alam | Investment Research & Credit Risk':document.querySelector('nav [aria-current]').textContent+' | Areeb Alam';
 document.body.classList.toggle("inner",hash!=="#home");
 const target=["#experience","#credentials","#degrees"].includes(location.hash) && document.querySelector(location.hash);
 if(target)target.scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
