let f=require("fs"),{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,g=f.readdirSync(I)[0]
f.writeFileSync(O+"/"+g.slice(0,-2)+"out",(f.readFileSync(I+"/"+g)+"").match(/.+/g).map(r=>[r.split("	")[1].replace(/\d+/g,m=>m.padStart(99,0)),r]).sort(([a],[b])=>(a>b)-(a<b)).map(x=>x[1]+`
`).join``)