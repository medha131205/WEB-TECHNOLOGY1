```javascript
// ========================================
// 1. setTimeout()
// ========================================

setTimeout(function () {

    document.getElementById("timerMessage").innerHTML =
        "🎉 Special Offer: Get 20% OFF on selected packages!";

}, 3000);


// ========================================
// 2. setInterval()
// ========================================

let offers = [
    "🌴 Goa Package - 20% OFF",
    "🏔 Manali Package - 15% OFF",
    "🏙 Dubai Package - 25% OFF",
    "🗼 Paris Package - 10% OFF"
];

let index = 0;

setInterval(function () {

    document.getElementById("offer").innerHTML =
        offers[index];

    index++;

    if (index == offers.length) {
        index = 0;
    }

}, 4000);


// ========================================
// 3. CALLBACK FUNCTION
// ========================================

function travelTask(task, callback) {

    setTimeout(function () {

        console.log(task + " completed");

        callback();

    }, 1000);
}


function startTravelProcess() {

    travelTask("Checking destination", function () {

        travelTask("Checking package", function () {

            travelTask("Preparing travel details", function () {

                console.log("Travel process completed");

            });

        });

    });
}


// Run callback example

startTravelProcess();


// ========================================
// 4. FETCH API
// ========================================

function loadPackages() {

    let loading =
        document.getElementById("loading");

    let container =
        document.getElementById("packageContainer");


    loading.innerHTML =
        "Loading packages...";

    container.innerHTML = "";


    fetch("ppackages.json")

        .then(function (response) {

            if (!response.ok) {

                throw new Error(
                    "Unable to load packages"
                );

            }

            return response.json();

        })


        .then(function (data) {

            loading.innerHTML =
                "Packages loaded successfully!";

            displayPackages(data);

        })


        .catch(function (error) {

            loading.innerHTML =
                "Error: " + error.message;

        });
}


// ========================================
// 5. DISPLAY JSON DATA
// ========================================

function displayPackages(packages) {

    let container =
        document.getElementById("packageContainer");


    packages.forEach(function (item) {

        let div =
            document.createElement("div");


        div.className = "package";


        div.innerHTML = `

            <img src="${item.image}"
                 alt="${item.destination}">

            <div class="package-content">

                <h3>${item.destination}</h3>

                <p>
                    ${item.duration}
                </p>

                <p class="price">
                    ₹${item.price}
                </p>

                <p>
                    ${item.description}
                </p>

                <button
                    onclick="selectDestination('${item.destination}')">

                    Select Destination

                </button>

            </div>

        `;


        container.appendChild(div);

    });
}


// ========================================
// SELECT DESTINATION
// ========================================

function selectDestination(destination) {

    document.getElementById("destination").value =
        destination;

    savePreferences();

}


// ========================================
// 6. LOCAL STORAGE
// ========================================

function savePreferences() {

    let destination =
        document.getElementById("destination").value;


    let theme =
        document.getElementById("theme").value;


    localStorage.setItem(
        "destination",
        destination
    );


    localStorage.setItem(
        "theme",
        theme
    );


    applyTheme(theme);


    document.getElementById("savedMessage").innerHTML =
        "Preferences saved successfully!";

}


// ========================================
// GET LOCAL STORAGE
// ========================================

function loadPreferences() {

    let destination =
        localStorage.getItem("destination");


    let theme =
        localStorage.getItem("theme");


    if (destination) {

        document.getElementById("destination").value =
            destination;

    }


    if (theme) {

        document.getElementById("theme").value =
            theme;

        applyTheme(theme);

    }

}


// ========================================
// THEME
// ========================================

document.getElementById("theme")
    .addEventListener("change", function () {

        applyTheme(this.value);

    });


function applyTheme(theme) {

    if (theme == "dark") {

        document.body.classList.add(
            "dark-theme"
        );

    } else {

        document.body.classList.remove(
            "dark-theme"
        );

    }

}


// ========================================
// 7. SESSION STORAGE
// ========================================

function createSession() {

    let visitor =
        sessionStorage.getItem("visitor");


    if (!visitor) {

        visitor = "Travel User";

        sessionStorage.setItem(
            "visitor",
            visitor
        );

    }


    document.getElementById("sessionInfo").innerHTML =
        "Welcome, " +
        visitor +
        "! Your current browser session is active.";

}


// ========================================
// SCROLL TO PACKAGES
// ========================================

function goToPackages() {

    document.getElementById("packages")
        .scrollIntoView();

}


// ========================================
// PAGE LOAD
// ========================================

window.onload = function () {

    loadPreferences();

    createSession();

};
```
