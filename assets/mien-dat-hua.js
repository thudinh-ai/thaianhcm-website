const [capA,capB]=document.querySelectorAll('figcaption'),parts=document.querySelectorAll('article section'),bar=document.querySelector('progress'),pic=capB.parentNode;
let last=-1;
function paint(){
const line=innerHeight*(innerWidth<=800?.65:.48);
const phase=parts[2].getBoundingClientRect().top<=line?2:parts[1].getBoundingClientRect().top<=line?1:0;
if(last!==phase){
pic.style.setProperty('--t',[0,43,100][phase]+'%');pic.style.setProperty('--zoom',[1.07,1.035,1][phase]);
capA.classList.toggle('show',phase===0);capB.classList.toggle('show',phase>0);
capB.innerHTML=phase===1?'<small>Hàn Quốc　/　Việt Nam</small><span class="doi">Seoul　·　Sài Gòn</span>':'<small>02　/　Việt Nam</small>Sài Gòn';
last=phase}
bar.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
}
addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);paint()
