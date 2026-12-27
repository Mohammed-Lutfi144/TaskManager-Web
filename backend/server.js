import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Task from './models/Task.js';
import User from './models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const PORT = 5000;
const app = express();
app.use(cors());
app.use(express.json());
const saltRounds = 10;

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
    throw new Error('JWT_SECRET is missing from the backend environment');
}

// authorization middleware
function requireAuth(req , res, next){
    const authHeader = req.get('Authorization') ?? '';
    const match = /^Bearer +(\S+)$/i.exec(authHeader);

    if (!match) {
        return res.status(401).json({ message: 'Bearer token required' });
    }

    const token = authHeader.split(' ')[1];

    try{
        const claims = jwt.verify(match[1], jwtSecret, {
            algorithms: ['HS256'],
            issuer: 'task-manager-api',
            audience: 'task-manager-web'
        });

        if (
            !Number.isFinite(claims.exp) ||
            typeof claims.sub !== 'string' ||
            !mongoose.isObjectIdOrHexString(claims.sub)
        ) {
            return res.status(401).json({ message: 'Invalid token' });
        }

        req.userId = claims.sub;
    }catch {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }

    return next();
}

app.use('/api/tasks',requireAuth);

app.get('/',(req,res)=>{
    res.send('Server is working');
})

//SignUP API
app.post('/api/auth/signup', async (req,res)=>{

    const userInfo = req.body ?? {};

    //Validate dataType userInfo
    if( typeof userInfo.userName !== 'string' || typeof userInfo.password !== 'string'){
        return res.status(400).json({
            error: 'Bad request',
            massage : 'userName and Password should be string'
        });
    }

    // validate empty data
    const validUserName = userInfo.userName.trim();
    const password = userInfo.password;

    if (!validUserName || !password.trim()){
        return res.status(400).json({
            error: 'Bad request',
            massage: 'ERROR : userName and Password are Required'
        })
    }

    
    if (Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(400).json({ message: 'Password must be 72 bytes or fewer' });
    }

    try{
        //hash the password
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        //creating the user
        const savedUser = await User.create({
            userName :validUserName,
            passwordHash: hashedPassword
        });

        return res.status(201).json({
            userId : savedUser._id.toString(),
            userName : savedUser.userName,
            massage : 'User Created'
        });
    } catch(err){
        //Error handler
        // Error of taken username
        if(err.code === 11000){
            return res.status(409).json({
                massage: 'Username is already taken',
            })

        }
        // Error of failed on creating new User
        console.log("Signup failed : ", err.name);
        return res.status(500).json({
            massage: 'Could not create the User',
        })
    }
});
// login API
app.post('/api/auth/login', async (req,res)=>{

    const userInfo = req.body ?? {};

    //Validate dataType userInfo
    if( typeof userInfo.userName !== 'string' || typeof userInfo.password !== 'string'){
        return res.status(400).json({
            error: 'Bad request',
            massage : 'userName and Password should be string'
        });
    }

    // validate empty data
    const validUserName = userInfo.userName.trim();
    const password = userInfo.password;

    if (!validUserName || !password.trim()){
        return res.status(400).json({
            error: 'Bad request',
            massage: 'ERROR : userName and Password are Required'
        })
    }

    if (Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(400).json({ message: 'Password must be 72 bytes or fewer' });
    }

    const authUser = await User.findOne({userName : validUserName});
    
    
    if(!authUser || !(await bcrypt.compare(password, authUser.passwordHash))){
        return res.status(401).json({
            error : 'Bad Request',
            message : 'Invalid username or password',
        })
    }
    
    const userId = authUser._id.toString();

    const token = jwt.sign({}, jwtSecret, {
    algorithm: 'HS256',
    subject: userId,
    expiresIn: '1h',
    issuer: 'task-manager-api',
    audience: 'task-manager-web'
    });

    
    return res.status(200).json({
        userId,
        massage : 'User is authorized',
        token
    })

})

// Display API
app.get('/api/tasks', async (req,res)=>{
    
    const TaskState = req.query.state;
    const TaskSearch = req.query.search;
    const storedTasks = await Task.find({owner : req.userId});
    let result = storedTasks;
    
    
    // if nothing state and search queries
    if(!TaskSearch && !TaskState){
        return res.json(result);
    }

    //if there is a state query
    if(!TaskState){
        result = storedTasks;
    }
    else if(TaskState === 'done'){
        result = storedTasks.filter((t)=> t.state ==='done');
    }
    else if(TaskState === 'pending'){
        result = storedTasks.filter((t) => t.state === 'pending');
    }
    else{
        return res.status(400).json({
            error: 'Bad Query',
            message : 'Query should only be empty or done or pending'
        });
    }

    
    // if there is a search query
    if(!TaskSearch){
        return res.json(result);
    }

    const query = TaskSearch.trim().toLowerCase();
    const filteredList = query === '' 
        ? result
        : result.filter((t) => t.title.toLowerCase().includes(query));

    
    return res.json(filteredList);

});


// Create API
app.post('/api/tasks', async (req,res)=>{

    // store the sent JSON body to a variable
    const body = req.body ?? {};

    // check the validation of the inputs
    
    if( typeof body.title !== 'string' || typeof body.description !== 'string'){
        return res.status(400).json({
            error : 'Bad Request',
            massage : 'Title and description should be written probably',
        })
    }

    const validTitle = body.title.trim();
    const validDescription = body.description.trim();

    if( !validDescription || !validTitle){
        return res.status(400).json({
            error : 'Bad Request',
            message : 'Title and Description are required',
        })
    }

    // create the new task
    const newTask = {
        title : validTitle,
        description : validDescription,
        state : "pending",
        owner : req.userId
    }
    // add the new Task to the tasks entity at the database
    const savedTask = await Task.create(newTask);

    return res.status(201).json({
        task : savedTask,
        task_id : savedTask._id.toString(),
        massage : "Task Created",
    })
});


// Modify API
app.patch('/api/tasks/:id', async (req,res)=>{

    const update = req.body ?? {};
    const taskId = req.params.id;

    //check the format of the id
    if( !mongoose.isObjectIdOrHexString(taskId)){
        return res.status(400).json({
            error: 'Bad Request',
            massage: 'Error : the id is not in a prober format'
        })
    }
    //check if the task is exist
    const updatedTask = await Task.findOne({_id : taskId , owner: req.userId});

    if( !updatedTask ){
        return res.status(404).json({
            error : 'Bad Request',
            message : 'Task dose not exist',
        })
    }


    //validation of inputs
    if(Object.hasOwn(update,'state')){
        if(typeof update.state !== 'string'){
             return res.status(400).json({
                error : 'Bad Request',
                message : 'State should be a string'
             })
        }

        const validState = update.state.trim();

        if(!validState){
                return res.status(400).json({
                    error : 'Bad Request',
                    message : 'State is required'
                })
        }

        if(validState === 'pending' || validState === 'done'){
            updatedTask.state = validState;
        }
        else{
            return res.status(400).json({
                error: 'Bad Request',
                message : 'State should be Done or Pending'
            })
        }
        

    }
    else{
        if(typeof update.title !=='string' || typeof update.description !== 'string'){
            return res.status(400).json({
                error:'Bad request',
                message : 'Title and Description should be written probably'
            })
        }
    
        const validTitle = update.title.trim();
        const validDescription = update.description.trim();
    
        if(!validTitle || !validDescription){
            return res.status(400).json({
                error : 'Bad Request',
                message : 'Title and Description are required',
            })
        }
    
        //update the task
        updatedTask.title = validTitle;
        updatedTask.description = validDescription;
    }

    const savedTask = await updatedTask.save();

    return res.status(200).json({
        task : savedTask,
        message : 'Task updated'
    })
});


// DELETE API
app.delete('/api/tasks/:id', async (req,res)=>{

    const taskId = req.params.id;

    //check id format
    if( !mongoose.isObjectIdOrHexString(taskId)){
        return res.status(400).json({
             error: 'Bad Request',
             massage: 'Error : the id is not in a prober format'
        })
    }

    //find the index and remove of the task
    const deletedTask = await Task.findOneAndDelete({_id : taskId , owner: req.userId});
    // check if it found or not
    if( !deletedTask ){
        return res.status(404).json({
            error: 'Bad Request',
            message : 'Task NOT FOUND'
        })
    }

    // return OK with out and json body
    return res.status(204).end();
});

try{
    await mongoose.connect(process.env.MONGODB_URI);
    app.listen(PORT,()=>{
        console.log(`Server running on http://localhost:${PORT}`);
        console.log('the Database is working');
    });
}catch(error){
    console.error("Database is not working");
}