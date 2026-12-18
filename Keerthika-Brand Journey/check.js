
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const filters=document.querySelectorAll('.filter'), cards=document.querySelectorAll('.workCard');
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;cards.forEach(card=>{card.style.display=(f==='all'||card.dataset.category===f)?'block':'none'})}));
document.getElementById('topBtn').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
// Reading progress indicator
const progress=document.getElementById('scrollProgress');
const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%'};
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
// Soft cursor glow on pointer devices
const glow=document.getElementById('cursorGlow');
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}},{passive:true});
// Subtle 3D tilt on work cards, disabled for touch and reduced-motion users
if(window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.workCard').forEach(card=>{
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(850px) rotateY(${x*4}deg) rotateX(${-y*4}deg) translateY(-4px)`});
  card.addEventListener('pointerleave',()=>{card.style.transform=''});
 });
}

// Creative portfolio category and pack/design filters
const galleryButtons=document.querySelectorAll('.galleryFilter');
const galleryCards=document.querySelectorAll('.galleryCard');
const galleryVariant=document.getElementById('galleryVariant');
const galleryEmpty=document.getElementById('galleryEmpty');
let activeGalleryCategory='all';
function filterGallery(){
 const variant=galleryVariant.value;
 let visible=0;
 galleryCards.forEach(card=>{
  const categoryMatch=activeGalleryCategory==='all'||card.dataset.galleryCategory===activeGalleryCategory;
  const variantMatch=variant==='all'||card.dataset.galleryVariant===variant;
  const show=categoryMatch&&variantMatch;
  card.hidden=!show;
  if(show) visible++;
 });
 galleryEmpty.hidden=visible!==0;
}
// Keep the format selector relevant to the selected category.
// Changing category resets the format to 'All formats', preventing a stale
// pack-size selection (for example 250g) from hiding unrelated design sets.
const allGalleryVariants=[...galleryVariant.options]
 .map(option=>({value:option.value || option.textContent.trim(), label:option.textContent.trim()}))
 .filter(option=>option.value!=='all');
function updateGalleryVariantOptions(category){
 const availableVariants=[...new Set([...galleryCards]
  .filter(card=>category==='all'||card.dataset.galleryCategory===category)
  .map(card=>card.dataset.galleryVariant))];
 galleryVariant.innerHTML='';
 const allOption=document.createElement('option');
 allOption.value='all'; allOption.textContent='All formats';
 galleryVariant.appendChild(allOption);
 allGalleryVariants.filter(option=>availableVariants.includes(option.value))
  .forEach(option=>{
   const item=document.createElement('option');
   item.value=option.value; item.textContent=option.label;
   galleryVariant.appendChild(item);
  });
 galleryVariant.value='all';
}
galleryButtons.forEach(button=>button.addEventListener('click',()=>{
 galleryButtons.forEach(b=>b.classList.remove('active'));
 button.classList.add('active');
 activeGalleryCategory=button.dataset.galleryFilter;
 updateGalleryVariantOptions(activeGalleryCategory);
 filterGallery();
}));
galleryVariant.addEventListener('change',filterGallery);
updateGalleryVariantOptions('all');
filterGallery();
// Full-screen image preview
const lightbox=document.getElementById('creativeLightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxCaption=document.getElementById('lightboxCaption');
function closeLightbox(){lightbox.classList.remove('open');lightboxImage.src='';document.body.style.overflow=''}
document.querySelectorAll('.galleryImage').forEach(button=>button.addEventListener('click',()=>{
 lightboxImage.src=button.dataset.fullImage;
 lightboxImage.alt=button.dataset.imageTitle;
 lightboxCaption.textContent=button.dataset.imageTitle;
 lightbox.classList.add('open');
 document.body.style.overflow='hidden';
}));
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lightbox.classList.contains('open'))closeLightbox()});

