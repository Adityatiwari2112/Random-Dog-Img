let btn =  document.querySelector("button");
let img = document.querySelector("#result");


btn.addEventListener("click" ,async () => {
    let link= await getimg();
    img.setAttribute("src", link);
   

});

let url =" https://dog.ceo/api/breeds/image/random";
async function getimg() {
    try{
        let res = await axios.get(url);
        return res.data.message;

    }
    catch(err){
        console.log("Error",err);
        return "No img found";
    }
    
}