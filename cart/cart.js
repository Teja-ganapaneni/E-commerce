document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})
function displayCart() {
    let cartContent=document.getElementById("cartContent")
    let totalPrice=document.getElementById("totalPrice")
    let cart=JSON.parse(localStorage.getItem("cart"))

    let totalBill=0;
    if(cart.length==0){
        cartContent.innerHTML="your cart is Empty...Start Shooping";
        totalPrice.innerHTML=""
    }
    else{
        cart.map((v,i)=>{
            console.log(v);
            totalBill+=v.price*99;
        
            let newElement=document.createElement("div");
            newElement.setAttribute("id","ram")
            newElement.innerHTML=`
            <div>
            <img src="${v.thumbnail}"/>
            </div>
            <div>
            <h2>${v.title}</h2>
            <p>Availability:${v.availabilityStatus}</p>
            <p>Category:${v.category}</p>
            <p>Return Policy:${v.returnPolicy}</p>
            <p>shippingInformation:${v.shippingInformation}</p>
            <p>Stock:${v.stock}</p>
            <p>warrantyInformation:${v.warrantyInformation}</p>
            <p>Price: <b>&#8377</b> ${Math.round(v.price*99)}</p>
            </div>
            <div>
            <button id="rmv"onClick="removeItem(${i})">Remove</button>
            
            </div>
            `
            cartContent.append(newElement);
            totalPrice.innerHTML=`<h1>Total Price: &#8377 ${totalBill}</h1>`
        })
    }    
}
function removeItem(index){
    let cart=JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    window.location.reload();

}