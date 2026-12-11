// one line at a time: count, then letter
const f=require('fs'),d=f.readdirSync('/input')[0]
f.mkdirSync('/output',{recursive:!0})
f.writeFileSync('/output/'+d.slice(0,-3)+'.out',f.readFileSync('/input/'+d,'utf8').split('\n').slice(1,-1).map(l=>l.replace(/(.)\1*/g,r=>r.length+r[0])).join('\n')+'\n')
