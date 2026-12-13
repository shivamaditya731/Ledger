const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const mongoose=require('mongoose');
function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('Server is connected to Database');
    })
    .catch(err=>{
        console.log('Error Connecting',err.message);
        process.exit(1);
    })
}
module.exports=connectToDB;