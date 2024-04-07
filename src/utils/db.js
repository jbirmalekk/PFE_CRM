import mongoose from "mongoose";

const connect = async () =>{
    if(mongoose.connections[0].readyState) 
     return ;
    
    try{
        await mongoose.connect(process.env.DB_URI ,{
            useNewUrlParser: true,
            useUndifiedTopology: true,

        });
        console.log("mongo connection successffully");
    }catch (error){
        throw new Error("Error connecting to Mongoose");
    }
}

export default connect;