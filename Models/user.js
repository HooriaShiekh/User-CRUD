const mongoose = require("mongoose");
const dbUrl= "mongodb+srv://hooriazahoor2007305_db_user:hooriazahoor30@cluster0.bzllvpe.mongodb.net/?appName=Cluster0";
mongoose.connect(dbUrl).then(()=>{
    console.log("MongoDB Connected...");
}
).catch(err => console.log(err));


const userSchema = mongoose.Schema({
    name:String,
email:String,
img:String
})

module.exports =mongoose.model("user",userSchema);