F=require("fs")
F.readdirSync("/input").map(f=>F.writeFileSync(`/output/${f.slice(0,-2)}out`,`${F.readFileSync("/input/"+f)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:"")))