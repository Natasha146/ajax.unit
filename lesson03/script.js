console.log("JavaScript File is Working");

let xhr= new XMLHttpRequest();
xhr.open("GET","data.json");
xhr.onload = function(){
    console.log(xhr.status);
}
xhr.send();

let dogRequest= new XMLHttpRequest();
dogRequest.open(GET, "")
dogRequest.onload = function(){
    console.log(dogRequest.status);
    console.log(dogRequest.responseText);
};
dogRequest.send();