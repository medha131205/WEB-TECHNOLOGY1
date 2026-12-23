let cartcount=0;
let totalprice=0;

function addtocart(price){
    cartcount++;
    totalprice +=price;

    document.getElementById("cart-count").innerText=cartcount;
    alert(
        "brownie add to cart!\n"+ "total iteams "+cartcount+"\ntotal price /-"+totalprice
     );
}