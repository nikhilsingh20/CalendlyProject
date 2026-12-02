import express,{Express} from 'express'

const app:Express=express();
app.get('/health',(_req,res)=>{
res.json({
    status:'okk',
    timestamp:new Date().toISOString()
})
});

export {app}