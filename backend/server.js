const express=require('express')
const mysql=require('mysql')
const cors=require('cors')
const app=express()
app.use(cors())
app.use(express.json())
const db=mysql.createConnection({host:'localhost',user:'root',password:'',database:'sale',port:3306})

app.get('/',(req,res)=>{
    return res.json('from backend')
})
app.get('/user',(req,res)=>{
    const sql='select * from user'
    db.query(sql,(err,data)=>{
        if(err) return res.json(err)
        return res.json(data)
    })
})
app.post('/order',(req,res)=>{
    const customerName=String(req.body?.customerName||'').trim()
    const items=Array.isArray(req.body?.items)?req.body.items:[]

    if(!customerName){
        return res.status(400).json({error:'Customer name is required'})
    }
    if(items.length===0){
        return res.status(400).json({error:'Order items are required'})
    }

    db.query('SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM user',(err,userRows)=>{
        if(err) return res.status(500).json({error:err.message})
        const userId=userRows[0].nextId
        const truncatedName=customerName.slice(0,25)

        db.query('INSERT INTO user (id, name) VALUES (?, ?)',[userId,truncatedName],(err)=>{
            if(err) return res.status(500).json({error:err.message})

            db.query('SELECT COALESCE(MAX(id), 0) AS maxId FROM product',(err,prodRows)=>{
                if(err) return res.status(500).json({error:err.message})
                const baseId=prodRows[0].maxId
                const values=items.map((item,idx)=>[
                    baseId+idx+1,
                    String(item.title||'').trim().slice(0,25),
                    Math.max(1,Number.parseInt(item.qty,10)||1)
                ])

                db.query('INSERT INTO product (id, name, qty) VALUES ?',[values],(err)=>{
                    if(err) return res.status(500).json({error:err.message})
                    return res.status(201).json({
                        message:'Order saved to database',
                        userId,
                        itemsInserted:values.length
                    })
                })
            })
        })
    })
})
const PORT=process.env.PORT||8081
app.listen(PORT,()=>{
    console.log('listening')
})