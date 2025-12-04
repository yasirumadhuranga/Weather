//http://api.weatherapi.com/v1/current.json?key=4e53726a98cf4c4a9a951741250705&q=Colombo&aqi=no

const tempField = document.querySelector(".temp p");
const locationField = document.querySelector(".time_location p:first-child");
const dateField = document.querySelector(".time_location p:last-child");
const weatherField = document.querySelector(".condition p:last-child");
const searchField = document.querySelector(".search_area");
const form = document.querySelector("form");

form.addEventListener("submit",searchForLocation); 

let target = 'colombo';

const fetchResult = async (targetLocation) => {
    let url = `http://api.weatherapi.com/v1/current.json?key=4e53726a98cf4c4a9a951741250705&q=${targetLocation}&aqi=no`;
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
    let locationName=data.location.name;
    console.log(locationName);
    let localTime=data.location.localtime;
    console.log(localTime);
    let Temp=data.current.temp_c;
    console.log(Temp);
    let Condition=data.current.condition.text;
    console.log(Condition);
    updateDetails(Temp,locationName,localTime,Condition);
}

function updateDetails(Temp,locationName,localTime,Condition){
    let splitDate=localTime.split(" ")[0];
    let splitTime=localTime.split(" ")[1];

    let currentDay=getdayName(new Date(splitDate).getDay());
    tempField.innerHTML=Temp;
    locationField.innerHTML=locationName;
    dateField.innerHTML=`${splitDate} ${currentDay} ${splitTime}`;
    weatherField.innerHTML=Condition;

    
}

//const errorMessage = document.querySelector(".error-message");

function searchForLocation(e) {
    e.preventDefault();
    const userInput = searchField.value.trim();
    if (userInput !== "") {
        //errorMessage.style.display = "none"; // Hide previous message
        fetchResult(userInput);
    }
  }

fetchResult(target);

function getdayName(number){
    switch(number){
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
    }
}
