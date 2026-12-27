const form = document.querySelector('form')

form.addEventListener('submit', function(e){
  e.preventDefault()

  const height = parseFloat(document.querySelector('#height').value)
  const weight = parseFloat(document.querySelector('#weight').value)
  const results = document.querySelector('#results')

  if(height <= 0 || isNaN(height)){
    results.innerHTML = "PLEASE GIVE A VALID HEIGHT";
  }
  else if(weight <= 0 || isNaN(weight)){
    results.innerHTML = "PLEASE GIVE A VALID WEIGHT";
  } else{
    const bmi = (weight / ((height*height)/10000)).toFixed(2)
    //show the result
    results.innerHTML = `Your BMI is ${bmi}`;
  }
});
