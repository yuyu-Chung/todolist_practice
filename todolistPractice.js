//今日重要發現: 嚴格json格式:  {"":""}   KEY & VALUE都要雙引號， 在設定字串轉物件時，字串仿json格式必須都有雙引號才轉得過去成為Obj  JSON.parse(仿JSON字串)
//物件轉字串: JSON.stringfy(json檔)


const {v4:uuidv4} = require("uuid");

const myuuid = uuidv4();

console.log(myuuid);

const input = "代辦事項1"; 

data = {"title":`${input}`,"id":`${uuidv4()}`};

console.log(data);

//let testString = "I am string to obj";

//let testStringModel = {"phrase":testString};

//TestJSON = JSON.parse(testStringModel);

//console.log(typeof(TestJSON));

//let showdata = JSON.stringify(data);
//console.log(showdata);

//let modifieddata = JSON.parse(showdata);
//console.log(modifieddata);

try{

    let modifieddata = JSON.parse(data);
    console.log(modifieddata);
    console.log(typeof(modifieddata));
}catch(error){

    console.log("資料格式錯誤! 我幫你轉一下");
    let fixeddata = JSON.stringify(data);
    let uouodata = JSON.parse(fixeddata);
    console.log(typeof(uouodata));
    console.log(typeof(fixeddata));

};



