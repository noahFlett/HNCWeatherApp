/*************
 * Author: Noah FLett
 * File: weather.js
 * Version 1.0
 * 
 *************/

//onload event 
window.onload = function(){
    checkStorage();

    //Function to check if a location is stored in the browsers storage 
    function checkStorage(){
        let TextBoxInput = document.getElementById("input-city").value.toLowerCase().trim();
        //Variable for browser storage
        const savedInput = localStorage.getItem("city");
        //if statement to check if there is a city in browser storage
        if (savedInput == null) {
            TextBoxInput = document.getElementById("input-city").value;
         }
         else{
            //Calls function to find coords with city stored in browser
            GeoCoordinates(savedInput)
         }

    }

    document.getElementById("city-btn").addEventListener("click", function(){
        // Clear innerHTML if another city is entered
        document.getElementById("forecast").innerHTML = ""
        document.getElementById("weather-display").innerHTML = ""
        document.getElementById("weather-icon-div").innerHTML = ""
        // get value of search input trimed of spaces and forced to lowercase
        let searchInput = document.getElementById("input-city").value.toLowerCase().trim();
        const savedInput = localStorage.getItem("city");

        // If statement to check that something has been inputed as a form of input validation
        if(searchInput.length < 1){
            alert("Please enter a valid city")
        }
        GeoCoordinates(searchInput);
        setStorage()

    });

    // Function to store the city inputed by the user in the browsers storage
    function setStorage(){
        localStorage.setItem("city", document.getElementById("input-city").value)
    }
    

    //fetch geoapify location
    async function GeoCoordinates(address) {
        //Fetching coords from city inputed by user using an api
        const geoResponse = await fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=bc35c2efe7d2402a9e90572d5cd03ae2`)
        const geoConvert = await geoResponse.json();
        convertCoords(geoConvert)
    }
    // function to get coordiantes from api
    function convertCoords(coords){
        //If statement checking if the api could find the city entered by the user and giving an error message if not as a method of input validation
        if(coords.features.length < 1){
            alert("Invalid city input, please enter a new city")
        }
        // converting coords to variables so they can be used to find forecast
        const longCoord = coords.features[0].geometry.coordinates[0]
        const latCoord = coords.features[0].geometry.coordinates[1]
        //displaying location found by the api
        document.getElementById("weather-display").innerHTML = "Found " + coords.features[0].properties.address_line2
        weatherStack(latCoord,longCoord)
    }

    async function weatherStack(lat,long){
        // Fetching data from weather api
        const weatherInfo = await fetch(`https://api.weatherstack.com/forecast?access_key=f9e36486844491c52ccdc29f0f7ecd96&query=${encodeURIComponent(lat,long)}`)
        const weatherConvert = await weatherInfo.json();
        // Creating IMG element for weather icon
        weatherIcon = document.createElement("img")
        weatherIcon.src = weatherConvert.current.weather_icons[0]
        document.getElementById("weather-icon-div").appendChild(weatherIcon)
        //adding relevant details of weather to website using innerHTML with info pulled from api
        document.getElementById("forecast").innerHTML = "Wind Speed: " + weatherConvert.current.wind_speed + "MPH "
        document.getElementById("forecast").innerHTML +=  "Temperature: " + weatherConvert.current.temperature + "°C "
        document.getElementById("forecast").innerHTML +=  "Feels Like: " + weatherConvert.current.feelslike + "°C "
        document.getElementById("forecast").innerHTML +=  "Precipitation: " + weatherConvert.current.precip + " "


    
    }


}