const mongoose = require('mongoose')

const connectDB = () => {
    return mongoose.connect(process.env.MONGO_URI).then(function(){
        console.log('db is connected');
    }).catch(function(err){
        console.log(err)
    });
};

module.exports = connectDB