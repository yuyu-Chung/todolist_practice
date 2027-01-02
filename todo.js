
//以後改檔案以後，在終端機程式碼打下下面，就可以同步更新git
//git add .
//git commit -m "本次修改內容"
//git push

// 查看狀態及歷史版本(在終端機輸入)
//git status
//git log --oneline
const http = require("http");

const {v4:uuidv4} = require("uuid");

let todos = [{

    "item":"弱點管理結果機制面報副座",
    "id":uuidv4(),
}];

const reqListener = (req, res) =>{

    //console.log(req);
    console.log(req.url);
    console.log(req.method);

    const headers = {
   'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Length, X-Requested-With',
   'Access-Control-Allow-Origin': '*',
   'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
  'Content-Type': 'application/json'
};

    let body = "";

    req.on("data", (chunk)=>{

        console.log(chunk);
        body+= chunk;
    });

    req.on("end", ()=>{

        if (req.url ==="/todos" && req.method === "GET"){

            res.writeHead(200, headers);
            res.write(JSON.stringify({
                "status":"success",
                "data":todos,
           }));
            res.end();

        } else if (req.url.startsWith("/todos/") && req.method === "GET"){

            let id = req.url.split("/")[2];

            let todosLength = todos.length;

            for(let i =0; i<todosLength; i++){

                if (todos[i].id === id){

                    res.writeHead(200, headers);
                    res.write(JSON.stringify({
                      "status":"success",
                      "data":todos[i],
                    }));
                    res.end();}
                }
            }       
        else if(req.url ==="/todos" && req.method === "POST"){

           try{

            const body_t = JSON.parse(body);

            if (body_t.item !== undefined){
                let newtodo = {
                    "item":body_t.item,
                    "id":uuidv4(),
                };

                todos.push(newtodo);

                res.writeHead(200, headers);
                res.write(JSON.stringify({
                    "status":"success",
                    "data":todos,
                }));
                res.end();
            }else{
                res.writeHead(400, headers);
                res.write(JSON.stringify({
                    status:"false",
                    message:"屬性錯誤"
                }));
                res.end();
            }

           }catch (error) {

                res.writeHead(400, headers);
                res.write(JSON.stringify({
                    status: "false",
                    message: "JSON 格式錯誤"
                }));
                res.end();}

        }else if(req.url ==="/todos" && req.method ==="DELETE"){
            
            let todosLength = todos.length;

            let deleteIndex = -1;
            
            for (let i=0 ; i<todosLength; i++){

                if (todos[i].item == "回中崙高中做一輩子庶務組長....如果我可以大量兼職做副業....如果學校願意放手讓我做業務自動化...如果學校願意讓我去從事教學...或許我願意考慮...."){

                    deleteIndex = i;
                    break;
                }
            };

            if (deleteIndex!==-1){
                todos.splice(deleteIndex, 1);
                res.writeHead(200, headers);
                res.write(JSON.stringify({
                   "status":"Delete single element",
                    "res data":todos,
                }));
                res.end();            
            }else{
                res.writeHead(400, headers);
                res.write(JSON.stringify({

                "status":"not found target element",
                "message":"沒有找到待刪項目。"
            }));
            res.end();}
            //const deleteIndex = todos.findIndex("回中崙高中做一輩子庶務組長....如果我可以大量兼職做副業....如果學校願意放手讓我做業務自動化...如果學校願意讓我去從事教學...或許我願意考慮....");
            //todos.splice(deleteIndex, 1);
            //console.log(todos);    
            //todos.length = 0;
            //res.writeHead(200, headers);
            //res.write(JSON.stringify(
              //  {"status":"DELETE",
              //    "data":todos,  
              //  }
            //));
            //res.end();



        }else if(req.url.startsWith("/todos/")  &&  req.method==="PATCH"){

            const id = req.url.split("/")[2];
            let patchIndex = -1;
            let todosLength = todos.length;

            for (let i=0; i<todosLength; i++){

                if (todos[i].id === id){

                    patchIndex = i;
                    break;
                    
                };
            }

            const body_t = JSON.parse(body);

            if (patchIndex!==-1){todos[patchIndex].item = body_t.item;};

            res.writeHead(200, headers);
            res.write(JSON.stringify({

                "status": "modified single item",
                "data":todos,
            }));
            res.end();


        }else if (req.method ==="OPTIONS") {
    
            res.writeHead(200, headers);
            res.end();
        }else {
    
            res.writeHead(404, headers);
            res.write(JSON.stringify({

                "status":"false",
                "message":"網路傳輸失敗，路由錯誤。"
            }));
            res.end();
        }});
};

const server = http.createServer(reqListener);

const port = process.env.PORT || 3005;
server.listen(port, "0.0.0.0", ()=>{

    console.log("server is running in 127.0.0.1:3005");
});