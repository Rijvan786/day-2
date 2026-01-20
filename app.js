let express=require("express")
const req = require("express/lib/request")


const app=express()

app.get('/',(req,res)=>{
    res.send("HEllo Mern stack")
})

app.get('/HOme',(req,res)=>{
    res.send("Home page")
})
app.get('/About',(req,res)=>{
    res.send("About")
})
app.listen(3000)
