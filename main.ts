i=require('fs'),[a]=i.readdirSync('/input'),g=i.readFileSync('/input/'+a,'utf8')
i.writeFileSync('/output/'+a.replace(/in$/,'out'),g.replace(/(.)\1*/g,(i,a)=>i.length+a).replace(/.+\n/,''))