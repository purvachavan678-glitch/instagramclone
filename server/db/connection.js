const mongoose = require('mongoose');
// const db=`mongodb+srv://root:root@cluster0.8rhhl.mongodb.net/insta-clone?retryWrites=true&w=majority&appName=Cluster0mongodb+srv://Aman:Root@mycluster.n2lch.mongodb.net/movie_mern?retryWrites=true&w=majority&appName=MyCluster`
// const db=`mongodb+srv://Aman:Root@mycluster.n2lch.mongodb.net/insta-clone?retryWrites=true&w=majority&appName=MyCluster`
const db=`mongodb+srv://purva:gtx9OzkoTi8eVA1Z@cluster0.uvyouux.mongodb.net/?retryWrites=true`

mongoose.connect(db,{
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(()=>{
    console.log('database connected sucessfully');
}).catch((e)=>{
  console.log(e,'<=error');  
})