//all variable
const body=document.querySelector(".body");
const selects = document.querySelectorAll(".dropdown select");
const convert = document.querySelector("#convert");
const fromImage = document.querySelector("#from-image");
const toImage = document.querySelector("#to-image");
const exchangeIcon=document.querySelector('#exchangeIcon');
const amount = document.querySelector("#amount");
const msg = document.querySelector(".msg");
const currentDate = new Date().toISOString().split("T")[0];


//event listener
document.addEventListener('DOMContentLoaded',setExchangeRate)
convert.addEventListener("click",setExchangeRate);

exchangeIcon.addEventListener("click",clickExchangeIcon)


for(let select of selects)
{
     
    select.addEventListener("change",()=>{
    afterCurrencySelect(select);
  }); 
}



//function
function clickExchangeIcon()
{

  console.log("dsd");

  for(let select of selects)
  {
    let options=select.querySelectorAll("option");


    


    for(let option of options)
    {



      // if(option.getAttribute("selected"))
      // {
      // option.removeAttribute("selected");
      //  } 

     

      
    }

  







  
  }


  let tempSelect=selects[0];
  selects[0]=selects[1];
 
  selects[1]=tempSelect;
  console.log(selects[0]);
  console.log(selects[1]);
  afterCurrencySelect(selects[0]);
  afterCurrencySelect(selects[1]);
  

}
function afterCurrencySelect(select)
{

 
  const selectedCurrency = select.value;
  if (select.getAttribute("name") == "from") {
    fromImage.setAttribute(
      "src",
      "https://flagsapi.com/" + countryList[selectedCurrency] + "/flat/64.png"
    );
  } else if (select.getAttribute("name") == "to") {
    toImage.setAttribute(
      "src",
      "https://flagsapi.com/" + countryList[selectedCurrency] + "/flat/64.png"
    );
  }
}

async function getExchangeRate(fromCurrency, toCurrency) {
  let url=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency.toLowerCase()}.json`
    let response=await fetch(url)
    let data=await response.json()
    let toamount=data[fromCurrency.toLowerCase()] [toCurrency.toLowerCase()];
    return toamount;

}

async function setExchangeRate(event) {
  event.preventDefault();
  let currentAmount = Number(amount.value);
 

  let fromCurrency = selects[0].value;
  let toCurrency = selects[1].value;
  let exchangeRate = await getExchangeRate(fromCurrency, toCurrency);
  msg.innerText = `${currentAmount}${fromCurrency}=${
    exchangeRate * currentAmount
  }${toCurrency}`;
}






//initaial page
for (let currencyCode in countryList)
{  let i=0;

  for (let select of selects) 
 {

    let newOption = document.createElement("option");
    newOption.innerText = currencyCode;
    newOption.value = currencyCode;

    if (currencyCode === "INR" && select.getAttribute("name") === "to") {
       newOption.setAttribute("selected", "true");
    } 
    
    
    else if 
    (
      currencyCode === "USD" &&
      select.getAttribute("name") === "from"
     ) 
  
  
    {
      newOption.setAttribute("selected", "true");
    }


    select.append(newOption); 

  }
}


