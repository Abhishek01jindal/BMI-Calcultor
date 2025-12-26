window.onload=()=>{
    const button=document.querySelector('#btn');
    button.addEventListener('click',calculatebmi)
}
function calculatebmi(){
  const height=document.querySelector('#height').value;
  const weight=document.querySelector('#weight').value;
  const result=document.querySelector('#result');
  const container = document.querySelector('.container');

  result.style.color = "black";
   container.style.backgroundColor = "white";
   container.style.boxShadow = "0px 0px 20px 10px grey";

  if(!height || isNaN (height) || height < 0 ){
     result.innerText="Please provide a valid height";
     result.style.color = "red"; // Error color
     container.style.backgroundColor = "lightcoral";
     container.style.boxShadow = "0px 0px 20px 10px lightcoral";
     return;
  }else if(!weight || isNaN (weight) || weight < 0)
  {
   result.innerText="Please provide a valid weight";
   result.style.color = "red"; // Error color
   container.style.backgroundColor = "lightcoral";
   container.style.boxShadow = "0px 0px 20px 10px lightcoral";
   return;
  }
  const bmi=(weight/((height*height)/10000)).toFixed(2);

  if(bmi<18.5){
      result.innerText=`Under weight:${bmi}`;
      result.style.color = "blue";
      container.style.backgroundColor = "lightblue";
      container.style.boxShadow = "0px 0px 20px 10px lightblue";
  }
  else if(bmi>=18.5&&bmi<24.99){
   result.innerText=`Normal:${bmi}`;
   result.style.color = "green";
   container.style.backgroundColor = "lightgreen";
   container.style.boxShadow = "0px 0px 20px 10px lightgreen";
  }
  else if(bmi>=25&&bmi<29.9){
   result.innerText=`Over Weight:${bmi}`;
   result.style.color = "orange";
   container.style.backgroundColor = "peachpuff";
   container.style.boxShadow = "0px 0px 20px 10px peachpuff";
  }
  else if(bmi>=30&&bmi<34.9){
   result.innerText=`obesity(class 1):${bmi}`;
   result.style.color = "darkorange";
   container.style.backgroundColor = "lightsalmon";
   container.style.boxShadow = "0px 0px 20px 10px lightsalmon";
  }
  else if(bmi>=35.5&&bmi<39.9){
   result.innerText=`obesity(class 2):${bmi}`;
   result.style.color = "red";
   container.style.backgroundColor = "tomato";
   container.style.boxShadow = "0px 0px 20px 10px tomato";
  }
  else{
   result.innerText=`Extreme obesity:${bmi}`;
   result.style.color = "darkred"; 
   container.style.backgroundColor = "crimson";
   container.style.boxShadow = "0px 0px 20px 10px crimson";
}
}