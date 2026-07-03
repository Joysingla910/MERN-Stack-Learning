const path = require("path");
// console.log(path.join(__dirname , 'public'));

// //console.log(__dirname + "/public");



const express = require('express');
const app = express();

app.use(express.json());                             //parsers
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname , 'public')));
app.set("view engine" , 'ejs');


app.get("/" , function(req,res){   //route bnana 
    res.render("index");
})

app.get("/profile/:username" , function(req,res){   //route bnana 
    res.send(`welcome , ${req.params.username}`);
})
app.get("/author/:username/:age" , function(req,res){   //route bnana 
    res.send(req.params);
})


app.listen(3000 , function(){
    console.log("its running");
})












































































