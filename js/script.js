// var x = +prompt("Enter the first number:");
// var y = +prompt("Enter the second number:");

// var sum = Number(x) + Number(y);   
// var multiply = x * y;

// for( var i = sum ; i <= multiply; i++ ) {
//     if( i % 2 == 0 ) {
//         console.log(i);
//     }
// }

// var i = sum;
// do{
//     if( i % 2 ==0 ){
//         console.log(i);
//     }
//     i++
// }while( i <= multiply );

// var i = sum;
// while(i<= multiply){
//         if( i % 2 ==0 ){
//         console.log(i);
//     }
//     i++
// }


// for( var i = multiply ; i >= sum; i++ ) {
//     if( i % 2 == 0 ) {
//         console.log(i);
//     }
// }


// var allproducts =document.querySelectorAll(".products li");
// var content = document.querySelector(".content");
// var show_price = document.querySelector(".show_price");
// var total_price = document.querySelector(".totalprice");


// allproducts.forEach(function(item){
//     item.onclick = function(){
//         var total = item.getAttribute("price");
//         content.innerHTML += item.textContent + " ,";

//     if(content,this.innerHTML != ""){
//         show_price.style.display = "block";
    
//     }
//     }
// })




// show_price.onclick = function(){
//     total_price.innerHTML = "Total Price : " + total + " $";
// }


// var allproducts = document.querySelectorAll(".products li");
// var content = document.querySelector(".content");
// var show_price = document.querySelector(".show_price");
// var total_price = document.querySelector(".totalprice");

// var total = 0;

// allproducts.forEach(function(item){
//     item.onclick = function(){
//         total += +item.getAttribute("price");
        

//         content.innerHTML += item.textContent + " ,";

//         if(content.innerHTML != ""){
//             show_price.style.display = "block";
//         }
//     }
// });

// show_price.onclick = function(){
//     total_price.innerHTML = "Total Price : " + total + " EGP";
// };




// function code1(){
//     xhttp = new XMLHttpRequest();
//     xhttp.onreadystatechange = function() {
//         if(this.readyState ==4 && this.status ==200){
//             content.innerHTML = this.responseText
//         }
// }

//      xhttp.open("Get" , "https://jsonplaceholder.typicode.com/posts" , false)
//      xhttp.send()
// }

   


// code1()



// var content = document.querySelector("#content");

// (function code1(){
//     xhttp = new XMLHttpRequest()
//     xhttp.onreadystatechange = function(){
//         if( this.readyState ==4 && this.status ==200){
//             content.innerHTML = this.responseText
//         }
//     }
//     xhttp.open("Get" , "https://jsonplaceholder.typicode.com/posts" , false)
//     xhttp.send()
// })();


























