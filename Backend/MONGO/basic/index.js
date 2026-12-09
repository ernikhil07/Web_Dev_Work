const mongoose = require("mongoose");

main()
.then(() =>{
    console.log("Connection Successful");
}) 
.catch((err)=>console.log(err));

async function main()
{
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema= new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});

const User = mongoose.model("User",userSchema);

User.updateOne({name:"bruce"},{age:25}).then((res)=>
{
    console.log(res);
})
.catch((err)=>
{
    console.log(res);
});
// User.insertMany([
//     {name:"nikhil", email:"tony@gmail.com", age:20},
//     {name:"peter", email:"peter@gmail.com", age:20},
//     {name:"bruce", email:"bruce@gmail.com", age:20},
// ]).then(res =>{
//     console.log(res);
// });
//  const user2= new User({
//     name:"Eve",
//     email:"eve@yahoo.in",
//     age:48,
//  });

// user2.save().then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });