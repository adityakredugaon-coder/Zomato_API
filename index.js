const db=require("./db.js");
const exp=require("express");
const app=exp();
app.use(exp.json());
const jwt=require("jsonwebtoken");
const scret_key="adit123"

/////__________REGISTER DILEVARY BOY _________________/////////////////

app.post("/register",(req,res)=>{
    const {email, password, name, phone, vehicle_no, city}=req.body;
    if (!email|| !password || !name || !phone || !vehicle_no  || !city) {
        res.status(400).json({
            Message:"please fill ~~~~~~~~"
        })
    }else{
        const sql="INSERT INTO dilevary_boy(email,password,name,phone,vehicle_no,city) values(?,?,?,?,?,?)";
        db.query(sql,[email, password, name, phone, vehicle_no, city],(error,result)=>{
            res.status(201).json({
                Message:"registation successfully ",
                data:{
                    name:name,
                    email:email,
                    phone:phone,
                    vehicle_no:vehicle_no,
                    city:city
                }
            })
        });
    }
})


/////__________________LOGIN______________________///////////

app.post("/login",(req,res)=>{
    const {email,password}=req.body;
    if (!email||!password) {
        res.json({
            Message:"please fill email  and password"
        })
    }else{
        const sql="SELECT * FROM dilevary_boy WHERE email=? AND password=?";
        db.query(sql,[email,password],(error,result)=>{
            if(error) {
                res.status(500).json({
                    Message:"Database error"
                });
            }else if (result.length===0) {
                res.status(400).json({
                    Message:"invalid email and  password"
                })
            }else{
                const token=jwt.sign({"name":"Aditya kumar"},scret_key,({expiresIn:"1h"}));
                res.status(201).json({
                    Message:"Login successfull",
                    token:token
                })
            }
        })
    }
});

///////_______________Profile______________________________/////////////

app.get("/profile",(req,res)=>{
    const header=req.headers["authorization"];
    const token=header && header.split(" ")[1];
    jwt.verify(token,scret_key,(error,result)=>{
        res.json({
            Message:"Login successfully",
            result:result
        })
    })
})

app.listen(3000,(error)=>{
    console.log("server is running successfully............")
})




