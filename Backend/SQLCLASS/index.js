const {faker}=require('@faker-js/faker');
const mysql=require('mysql2');
const express=require("express");
const app = express();
const port= 3000;
const path=require("path");
const methodoverride=require("method-override");

app.use(methodoverride("_method"));
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:'nikhil78'
});
let getRandomUser = ()=>{
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password()
  ];
};

//homepage
app.get( "/" ,(req, res)=> {
  let q=`SELECT count(*)  from  user`;

  try{
connection.query(q,(err,result)=>
{
    if(err) throw err;
    let count= result[0]["count(*)"];
    res.render("home.ejs",{count});
});
} catch(err){
    console.log(err);
    res.send("Some error in DATABASE");

}
});

//show users page
app.get("/user",(req,res)=>
{
  let q= `SELECT * FROM user`;
  try{
connection.query(q,(err,users)=>
{
    if(err) throw err;

    res.render("showuser.ejs",{users});
});
} catch(err){
    console.log(err);
    res.send("Some error in DATABASE");

  }
})

//Edit Route
app.get("/user/:id/edit",(req,res)=>
{
  let{id}=req.params;
  let q= `SELECT * FROM user WHERE id='${id}'`;
   try{
connection.query(q,(err,result)=>
{
    if(err) throw err;
    let user=result[0];
    res.render("edit.ejs",{user});
});
} catch(err){
    console.log(err);
    res.send("Some error in DATABASE");
  }
})

//Update Route
app.patch("/user/:id",(req,res)=>
{
  let{id}=req.params;
  let {password: formPass,username: newUsername}=req.body;
  let q= `SELECT * FROM user WHERE id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      if(err) throw err;
      let user=result[0];
      if(formPass != user.password){
        res.send("wrong Password");
      }
      else{
        let q2= `UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
        connection.query(q2,(err,result)=>
        {
          if(err) throw err;
          res.redirect("/user");
        })
      }
    });
  } catch(err){
    console.log(err);
    res.send("Some error in DATABASE");
  }
})

app.listen(port,()=>
{
  console.log("server is listening to port 3000");
});
