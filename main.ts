f=require('fs'),i=f.readdirSync('/input')+'',p='/input/'+i,q='/output/'+i.slice(0,-2)+'out'
f.mkdirSync('/output',{recursive:!0})
f.writeFileSync(q,(f.readFileSync(p)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))