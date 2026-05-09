// const express = require('express');
// const app = express();
// const userModel = require("./usermodel")

// app.get("/",(req,res)=>{
//     res.send("Hello world");

// });
// //// create 
// app.get("/create",async(req,res)=>{
// let userCreate = await userModel.create({
//     name:"Hooria",
//     username: "Zahoor",
//     email:"Hz100@gmail.com"
// })
// res.send(userCreate);
// });








// ////update user

// app.get("/updateuser",async(req,res)=>{
// let userupdate = await userModel.findOneAndUpdate({username:"Zahoor"},{username:"ZahoorAhmed"},{new:true})
// res.send(userupdate);
// });

// ///read user

// app.get("/readuser",async(req,res)=>{

// let readUser = await userModel.find()
// res.send(readUser);       
// });  


// //delete user
// app.get("/deleteuser",async(req,res)=>{

// let deleteUser = await userModel.findOneAndDelete({username:"ZahoorAhmed"})
// res.send(deleteUser);       
// });


// app.listen(3000,()=>{
//     console.log("Server is running on port 3000");
// })



// CRUD operation with express and ejs.

const express = require('express');
const app = express();
const path = require("path");
const UserModel = require("./Models/user");
const { name } = require('ejs');
const user = require('./Models/user');

app.set("view engine","ejs")
app.use (express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));



app.get("/",(req,res)=>{
    res.render("index");


});
app.get("/read",async(req,res)=>{
   let users = await user.find()
    res.render("read",{users:users})
    });


app.post("/create",async(req,res)=>{
let usercreated= await UserModel.create({

    name:req.body.name,
    email:req.body.email,
    img:req.body.imageurl
})
res.redirect("/read");
});

app.get("/delete/:id",async(req,res)=>{
    let userdeleted = await UserModel.findByIdAndDelete(req.params.id)
    // alert("User Deleted");
    res.redirect("/read");
});


app.get("/edit/:_id",async(req,res)=>{
let user = await UserModel.findById(req.params._id);
res.render("edit",{user:user});

})
app.post("/update/:_id",async(req,res)=>{
    let userUpdated = await UserModel.findByIdAndUpdate(req.params._id,{
        name:req.body.name,
        email:req.body.email,
        img:req.body.imageurl
    },{new:true})
    res.redirect("/read");

})
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})