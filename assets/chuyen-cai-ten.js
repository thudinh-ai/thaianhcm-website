const frames=[...document.querySelectorAll('figure')], sections=[...document.querySelectorAll('section')],bar=document.querySelector('progress');
let last=-1;
function paint(){
const line=innerHeight*(matchMedia('(max-width:800px)').matches?.64:.48);
let index=0;
for(const section of sections)if(section.getBoundingClientRect().top<=line)index=Number(section.dataset.img);
if(last!==index){frames.forEach((f,i)=>{f.classList.toggle('on',i<=index);f.setAttribute('aria-hidden',String(i!==index))});last=index}
bar.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
}
addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);paint()
