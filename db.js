const mongoose = require('mongoose');

const connectDB = () => mongoose.connect("mongodb+srv://yashpoojari94_db_user:NMEXbpg7Zm07gt9k@cluster0.lcwgzxq.mongodb.net/?appName=Cluster0") .then(() => {
    console.log("connected");
    
}).catch((err) => {
    console.log(err);
    
});

module.exports = {connectDB}