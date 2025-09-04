const frmWrp = document.querySelector(".form-wrapper");
const form = document.querySelector(".form");
const searchInput = document.querySelector("#searchInput");
const btnWrp = document.querySelector(".button-wrapper");
const btnSrch = document.querySelector("#searchButton");
const btnClr = document.querySelector("#clearButton");
const imgListWpr = document.querySelector(".imagelist-wrapper");

runEventsListener();

function runEventsListener() {
    form.addEventListener("submit", search);
    btnClr.addEventListener("click",Clear);}

function search(e) {


          e.preventDefault(); 
          searchInput.innerHTML = "";
          const vlue=searchInput.value.trim();
          imgListWpr.innerHTML = "";

    fetch(`https://api.unsplash.com/search/photos?query=${vlue}`,{
        method : "GET",//BİŞEY YÜKLESEYDİK KARŞIYA POST OLURDU
        headers: {
            Authorization : "Client-ID yP0CiM3133Fk5Ui9dqJNoi627BRDvbBa3ox2Lodczl8"
            
        }

    })
    .then(response =>response.json())
    .then(data=>{
       
        /*Array.from(data.results).forEach(image => {
            addImageUI(image.urls.small);
                 
        }); */

         const urls = data.results.map(image => image.urls.small);
         addImageUI(urls);
         
    })
    .catch(err=>{console.log(err)})
 


  
   
}

function addImageUI(images){
     
    images.forEach(image => {
        const dv=document.createElement("div");
        const img=document.createElement("img");
        dv.className="card";
        img.src=image;//img.setattiribute("src",image)de yazılabilir
        img.height='400';
        img.width='400';
         dv.appendChild(img);
        imgListWpr.append(dv);
       
    });
    

}

function Clear(){
  searchInput.value = "";
  if(imgListWpr.children.length==0){
    alert("Zaten temizlendi!")
  }
  else{
    imgListWpr.innerHTML = "";
  }
  
}