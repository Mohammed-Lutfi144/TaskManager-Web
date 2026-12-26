import mongoose from "mongoose";

const { Schema } = mongoose;

const TaskSchema = new Schema({
    title: { 
                type:String , 
                required : true,
                trim : true
    } ,
    description : { 
                type:String , 
                required : true,
                trim : true
    } ,
    state : { 
                type:String , 
                enum:['pending','done'],
                default : 'pending'
    }

});

export default mongoose.model('Task', TaskSchema);
