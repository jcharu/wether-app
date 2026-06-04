let inputbox=document.querySelector(".inputbox")
let button=document.querySelector(".btn")
let temp=document.querySelector(".temp")
let city=document.querySelector(".city")
let time1=document.querySelector(".time1")
let time2=document.querySelector(".time2")
let time3=document.querySelector(".time3")
let time4=document.querySelector(".time4")
let main = document.querySelector(".main")
let icon = document.querySelector('.icon')
let sunriseTimestamp;
let sunsetTimestamp;

// Function to convert Unix timestamp to AM/PM format
function convertToAMPM(unixTimestamp) {
    const date = new Date(unixTimestamp * 1000);
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutesStr} ${ampm}`;
  }

let checkwether = async (cityname)=>{
    const api_key = "1b7c55b1fc6fca87e6a846df75767662"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${api_key}`
    const weatherdata= await fetch(url).then(response=>response.json());

    console.log(weatherdata)

    main.innerText = weatherdata.weather[0].main
    time2.innerText = weatherdata.wind.speed
    city.innerText  = weatherdata.name;
    temp.innerText = weatherdata.main.temp;
    time1.innerText = weatherdata.main.humidity
   
    // Example Unix timestamps for sunrise and sunset
sunriseTimestamp = weatherdata.sys.sunrise;
sunsetTimestamp =  weatherdata.sys.sunset;


// Convert and log the sunrise and sunset times
const sunriseTime = convertToAMPM(sunriseTimestamp);
const sunsetTime = convertToAMPM(sunsetTimestamp);

time4.innerText = sunriseTime
time3.innerText = sunsetTime


    if(weatherdata.weather[0].main === 'Haze'){
        icon.src = "./images/drizzle.png"
        console.log(icon)
    }
    if(weatherdata.weather[0].main === 'Clear'){
        icon.src = './images/clear.png'
    }
    if(weatherdata.weather[0].main === 'Clouds'){
        icon.src = './images/clouds.png'
    }
    if(weatherdata.weather[0].main === 'Rain'){
        icon.src = './images/rain.png'
    }
    if(weatherdata.weather[0].main === 'Snow'){
        icon.src = './images/snow.png'
    }
    if(weatherdata.weather[0].main === 'Mist'){
        icon.src = './images/mist.png'
    }
    // if(weatherdata.weather[0].main === 'drizzle'){}
}

checkwether("delhi")

button.addEventListener("click",()=>{
    checkwether(inputbox.value)
})










