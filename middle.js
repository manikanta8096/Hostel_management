const express = require("express");
const app = express();
function addNumber(req,res,next){
    const {num1,num2}=req.params;
    req.addition=parseInt(num1)+parseInt(num2);
    next();
}
function subtractNumber(req,res,next){
    const {num1,num2}=req.params;
    req.subtraction=parseInt(num1)-parseInt(num2);
    next();
}
app.get('/test/:num1/:num2',addNumber,subtractNumber,(req,res)=>{
    res.send({
        addition:req.addition,
        subtraction:req.subtraction
    });
});
app.listen(3000,()=>{
    console.log('server is running on http://localhost:3000');
});