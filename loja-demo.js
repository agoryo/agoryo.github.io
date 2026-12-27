/* Peças da loja de demonstração, usadas na página inicial e em exemplos/loja-de-roupas */
const PECAS=[
 {foto:'blusa-trico',nome:'Blusa de tricô',det:'Manga ampla, gola alta',preco:159.9,tam:['P','M','G']},
 {foto:'vestido',nome:'Vestido vermelho',det:'Manga três quartos',preco:219.9,tam:['P','M','G','GG']},
 {foto:'sandalia',nome:'Sandália laranja',det:'Salto bloco, tira no tornozelo',preco:189.9,tam:['35','36','37','38']},
 {foto:'camisa-linho',nome:'Camisa de linho',det:'Gola padre, linho cru',preco:179.9,tam:['P','M','G']},
 {foto:'bolsa',nome:'Bolsa caramelo',det:'Alça de mão, com zíper',preco:249.9,tam:['Único']},
 {foto:'calca-jeans',nome:'Calça jeans',det:'Do claro ao escuro',preco:169.9,tam:['38','40','42','44']}
];
const reais=v=>'R$ '+v.toFixed(2).replace('.',',');
function mensagem(itens){
 const l=itens.map(i=>i.p.nome+', tamanho '+i.tam.toLowerCase().replace(/^(p|m|g|gg)$/,x=>x.toUpperCase())+'\n'+reais(i.p.preco));
 const total=itens.length>1?'\n\nTotal: '+reais(itens.reduce((a,i)=>a+i.p.preco,0)):'';
 return 'Oi! Vi no site e quero:\n\n'+l.join('\n\n')+total+'\n\nAinda tem?';
}
