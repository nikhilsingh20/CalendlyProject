import {app} from './app.js'
import { connectDatabse } from './config/database.js'
import { PORT } from './config/env.js'
 export async  function  startServer(){
    await connectDatabse();
    app.listen(PORT,()=>{
    console.log(`server is running on PORT ${PORT}`)
})
 }
 
 startServer().catch((error)=>{

    console.error("SERVER failed to start",error)
    process.exit(1);
 });