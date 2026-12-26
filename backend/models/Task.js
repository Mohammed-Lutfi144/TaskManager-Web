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
    },
    owner: {
                type: Schema.Types.ObjectId,
                ref: 'User',
                required: true
    }

});

export default mongoose.model('Task', TaskSchema);
