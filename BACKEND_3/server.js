const data=new Promise((resolve,reject)=>{
    const a=true;
    if(a){
        resolve("promise resolved");
    }else{
        reject("promise rejected");
    }
});
data.then((message)=>{
    console.log(message);
}).catch((err)=>{
    console.log(err);
})