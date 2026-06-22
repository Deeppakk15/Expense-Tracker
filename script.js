const textinput=document.querySelector("#textinput");
const amountinput=document.querySelector("#amountinput");
const addbutton=document.querySelector("#addBtn");
var balance=document.querySelector("#balance");
let totalbalance=0;
let earningbalance=0;
let expensebalance=0;
addbutton.addEventListener('click',function(){
    const text=textinput.value;
    const amount= Number(amountinput.value);
    if(text==="" || amount==="" ){
        alert("Please do not leave text or amount field empty.");
        return;
    }
   totalbalance+=amount;
   balance.textContent=`₹ ${totalbalance}`;
    const transaction = document.createElement("div");
    const texttag=document.createElement("p");
    const amounttag=document.createElement("p");
    const buttoncd =document.createElement("button");
    if(amount > 0){
        earningbalance+=amount;
        buttoncd.textContent = "C";
        buttoncd.style.backgroundColor = "green";
        buttoncd.style.width="20px"
        earning.textContent=`₹ ${earningbalance}`
    }
    else{
        expensebalance+=Math.abs(amount);
        buttoncd.textContent = "D";
        buttoncd.style.backgroundColor = "red";
        buttoncd.style.width="20px"
        expns.textContent=`₹ ${expensebalance}`
    }
    texttag.textContent=text;
    amounttag.textContent=amount;
    transaction.append(texttag,amounttag,buttoncd);
    textinput.value="";
    amountinput.value="";
    transaction.classList.add("trans");
    document.getElementById("center").append(transaction);
    
})