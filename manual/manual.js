(function(){
var d=document,$=function(i){return d.getElementById(i)},H=d.documentElement;H.classList.add('js');
var feito={};try{feito=JSON.parse(localStorage.getItem('oipix')||'{}')||{}}catch(e){}
function guarda(){try{localStorage.setItem('oipix',JSON.stringify(feito))}catch(e){}}
var url=new URL(location.href),loja=(url.searchParams.get('loja')||'').trim().slice(0,40),inp=$('loja');
function link(){var u=new URL(location.href);u.hash='';u.search='';if(loja)u.searchParams.set('loja',loja);return u.href}
function nome(){
  d.querySelectorAll('.nl').forEach(function(e){e.textContent=loja||(e.tagName=='U'?'nome da loja':'')});
  d.querySelector('.lojaimp b').textContent=loja;
}
inp.value=loja;nome();
inp.addEventListener('input',function(){loja=inp.value.trim();nome();try{history.replaceState(null,'',link()+location.hash)}catch(e){}});
inp.addEventListener('keydown',function(e){if(e.key=='Enter')inp.blur()});
function enviar(){
  var t='Manual de atendimento'+(loja?' da '+loja:' da loja')+': 12 treinos de 5 minutos. Façam o primeiro antes de abrir a loja.';
  if(navigator.share){navigator.share({title:'Do oi ao Pix',text:t,url:link()}).catch(function(){})}
  else window.open('https://wa.me/?text='+encodeURIComponent(t+' '+link()),'_blank','noopener');
}
$('enviar').onclick=$('enviar2').onclick=enviar;
function total(){return Object.keys(feito).length}
function pinta(){
  d.querySelectorAll('.mapa a[data-i]').forEach(function(a){var f=feito[a.dataset.i];a.classList.toggle('ok',f!=null);a.querySelector('em').textContent=f!=null?f+' de 2':''});
  d.querySelectorAll('.rota [data-d]').forEach(function(c){c.classList.toggle('ok',feito[c.dataset.d]!=null)});
  var n=total(),p=0;while(p<12&&feito[p]!=null)p++;
  $('placar').textContent=n==0?'Faça uma por dia, antes de abrir a loja.':n<12?'Você fez '+n+' de 12.':'Você fez as 12.';
  var b=$('comecar');b.href=p<12?'#c'+(p+1):'#fim';b.textContent=p<12?(n?'Continuar no treino ':'Começar o treino ')+(p+1):'Ver o resultado';
  $('ft').textContent=n==12?'Treino completo':'Até aqui';var s=0;for(var k in feito)s+=feito[k];
  $('nota').textContent=n==12?'Você acertou '+s+' de 24. Refaça as que errou daqui a uma semana.':'Você fez '+n+' de 12. Dá para voltar e completar quando quiser.';
}
function botao(t,f){var b=d.createElement('button');b.type='button';b.className='bt';b.textContent=t;b.onclick=f;$('ta').appendChild(b);return b}
function treino(i,k,certas){
  var z=TREINOS[i][k],m=z.c.match(/^\(([^)]+)\)\s*(.*)$/),cena='',fala=z.c;
  if(m){cena=m[1];fala=m[2]}else if(m=z.c.match(/^(.*?)\s*\((.+)\)$/)){fala=m[1];cena='Ela mandou '+m[2].replace(/^e /,'também ')}
  if(/^\d\dh\d\d$/.test(cena))cena='São '+cena+'.';
  $('tn').textContent='Treino '+(i+1)+' de 12';$('tq').textContent='Pergunta '+(k+1)+' de 2';
  $('cena').textContent=cena&&!/[.!?]$/.test(cena)?cena+'.':cena;$('q').textContent=fala;$('ops').innerHTML=$('pq').innerHTML=$('ta').innerHTML='';
  var g=(i*2+k)%3,ord=[0,1,2].map(function(x){return(x+g)%3}),letra={};
  ord.forEach(function(o,p){
    letra[o]='ABC'[p];var b=d.createElement('button');b.type='button';b.className='o';
    var l=d.createElement('b'),s=d.createElement('span');l.textContent='ABC'[p];s.textContent=z.o[o];b.append(l,s);b.dataset.o=o;
    b.onclick=function(){
      var ok=o==z.k;if(ok)certas++;
      $('ops').querySelectorAll('.o').forEach(function(e){e.disabled=true;if(e.dataset.o==z.k)e.classList.add('ok');else if(e==b)e.classList.add('x')});
      var h=d.createElement('h3'),p=d.createElement('p');h.textContent=ok?'Isso, a melhor é a '+letra[z.k]+'.':'Você marcou '+letra[o]+'. A melhor é a '+letra[z.k]+'.';p.textContent=z.w;$('pq').append(h,p);
      if(k==0)botao('Próxima pergunta',function(){treino(i,1,certas);topo()});
      else{feito[i]=certas;guarda();pinta();botao(i<11?'Ir para a situação '+(i+2):'Ver o resultado',function(){location.hash=i<11?'c'+(i+2):'fim'});
        var a=d.createElement('a');a.className='lk';a.href='#mapa';a.textContent='Parar por hoje';$('ta').appendChild(a)}
      $('ta').scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    };$('ops').appendChild(b)});
}
function topo(){scrollTo(0,0)}
function abre(foco){
  var h=location.hash.slice(1)||'capa',m=h.match(/^t(\d+)$/),e;
  if(m&&m[1]>0&&m[1]<13){treino(m[1]-1,0,0);e=$('treino')}else e=$(h);
  if(!e||!e.classList.contains('tela')||h=='treino')e=$('capa');
  d.querySelectorAll('.tela').forEach(function(s){s.classList.toggle('on',s==e)});
  topo();if(foco)e.focus({preventScroll:true});
}
addEventListener('hashchange',function(){abre(true)});pinta();abre(false);
})();
