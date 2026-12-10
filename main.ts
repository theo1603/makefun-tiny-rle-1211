(r=require('fs')).readdirSync(p='/input/').map(f=>r.writeFileSync(`/output/${f.slice(0,-2)}out`,
`${r.readFileSync(p+f)}`.replace(/\d+\s|(.)\1*/g,(m,c)=>c?m.length+c:'')))