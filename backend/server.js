const express=require('express')
const mysql=require('mysql2')
const cors=require('cors')
const app=express()
app.use(cors())
app.use(express.json())
const db=mysql.createConnection({host:'localhost',user:'root',password:'',database:'sale',port:3306})

app.get('/',(req,res)=>{
    return res.json('from backend')
})
app.get('/orders',(req,res)=>{
    const sql='select * from orders'
    db.query(sql,(err,data)=>{
        if(err) return res.status(500).json({error:err.message})
        return res.json(data)
    })
})
app.post('/orders',(req,res)=>{
    const customerName=String(req.body?.customerName||'').trim()
    const items=Array.isArray(req.body?.items)?req.body.items:[]

    if(!customerName){
        return res.status(400).json({error:'Customer name is required'})
    }
    if(items.length===0){
        return res.status(400).json({error:'Order items are required'})
    }

    const name=customerName.slice(0,50)
    const email=String(req.body?.customerEmail||req.body?.email||'').trim().slice(0,100)
    const rawAddress=String(req.body?.deliveryAddress||req.body?.address||'').trim()
    const address=(rawAddress||(req.body?.orderType==='Pickup'?'Pickup at restaurant':'')).slice(0,100)
    const itemsSummary=items
        .map((item)=>`${String(item.title||'').trim()} x${Math.max(1,Number.parseInt(item.qty,10)||1)}`)
        .join(', ')
        .slice(0,30)
    const price=Math.round(Number(req.body?.total??req.body?.price)||0)

    db.query(
        'INSERT INTO orders (name, email, address, items, price) VALUES (?, ?, ?, ?, ?)',
        [name,email,address,itemsSummary,price],
        (err)=>{
            if(err) return res.status(500).json({error:err.message})
            return res.status(201).json({
                message:'Order saved to database',
                order:{name,email,address,items:itemsSummary,price}
            })
        }
    )
})
app.post('/login',(req,res)=>{
    const userName=String(req.body?.user_name||req.body?.username||'').trim()
    const password=String(req.body?.password||'')

    if(!userName||!password){
        return res.status(400).json({error:'Username and password are required'})
    }

    db.query(
        'SELECT user_name FROM users WHERE user_name = ? AND password = ? LIMIT 1',
        [userName,password],
        (err,rows)=>{
            if(err) return res.status(500).json({error:err.message})
            if(!rows||rows.length===0){
                return res.status(401).json({error:'Invalid username or password'})
            }
            return res.json({
                message:'Login successful',
                user:{user_name:rows[0].user_name}
            })
        }
    )
})
app.post('/register',(req,res)=>{
    const userName=String(req.body?.user_name||req.body?.username||'').trim()
    const password=String(req.body?.password||'')

    if(!userName||!password){
        return res.status(400).json({error:'Username and password are required'})
    }
    if(userName.length>30){
        return res.status(400).json({error:'Username must be 30 characters or fewer'})
    }
    if(password.length>10){
        return res.status(400).json({error:'Password must be 10 characters or fewer'})
    }

    db.query(
        'SELECT user_name FROM users WHERE user_name = ? LIMIT 1',
        [userName],
        (err,rows)=>{
            if(err) return res.status(500).json({error:err.message})
            if(rows&&rows.length>0){
                return res.status(409).json({error:'Username already exists'})
            }

            db.query(
                'INSERT INTO users (user_name, password) VALUES (?, ?)',
                [userName,password],
                (err)=>{
                    if(err) return res.status(500).json({error:err.message})
                    return res.status(201).json({
                        message:'Account created successfully',
                        user:{user_name:userName}
                    })
                }
            )
        }
    )
})
app.get('/users',(req,res)=>{
    db.query('SELECT user_name FROM users',(err,rows)=>{
        if(err) return res.status(500).json({error:err.message})
        return res.json(rows||[])
    })
})
const PORT=process.env.PORT||8081
app.listen(PORT,()=>{
    console.log('listening')
})