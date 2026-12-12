
const carContainer = document.getElementById("carContainer");

// Store all cars
let allCars = [];


// =====================================
// 1. FETCH CARS FROM BACKEND
// =====================================

async function getCars() {

    try {

        const response = await fetch("http://localhost:3000/cars");

        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        const result = await response.json();

        // Extract nested cars
        allCars = extractCars(result.data);

        // Display all cars
        renderCars(allCars);

    }

    catch (error) {

        console.log("Error:", error);

        carContainer.innerHTML = `
            <p class="error-message">
                Unable to connect with server.
            </p>
        `;

    }

}


// =====================================
// 2. EXTRACT NESTED JSON DATA
// =====================================

function extractCars(data) {

    let allCars = [];

    if (Array.isArray(data)) {

        data.forEach((item) => {

            allCars = allCars.concat(extractCars(item));

        });

    }

    else if (data && typeof data === "object") {

        if (data.careName) {

            allCars.push(data);
// console.log(allCars);

        }

        else if (data.data) {

            allCars = allCars.concat(extractCars(data.data));

        }

    }

    return allCars;

}


// =====================================
// 3. RENDER CAR CARDS
// =====================================

function renderCars(cars) {

    carContainer.innerHTML = "";

    if (cars.length === 0) {

        carContainer.innerHTML = `
            <p class="empty-message">
                No cars found!
            </p>
        `;

        return;

    }

    cars.forEach((car) => {

        const card = document.createElement("div");

        card.className = "car-card";

        card.innerHTML = `

            <div class="car-image">
                🚘
            </div>

            <h3 class="car-name">
                ${car.careName}
            </h3>

            <p class="car-model">
                Company: ${car.company}
            </p>

            <p class="car-model">
                Model: ${car.modal}
            </p>

            <p class="car-model">
                Colors: ${(car.colors || []).join(", ")}
            </p>

            <div class="car-bottom">

                <div>

                    <p class="price-label">
                        CAR PRICE
                    </p>

                    <h3 class="car-price">
                        Rs. ${Number(car.price).toLocaleString("en-PK")}
                    </h3>

                </div>

                <span class="car-badge">
                    Available
                </span>

            </div>

        `;

        carContainer.appendChild(card);

    });

}


// =====================================
// 4. APPLY FILTERS
// =====================================

function applyFilters() {

    const minPrice = Number(
        document.getElementById("minPrice").value
    );

    const maxPrice = Number(
        document.getElementById("maxPrice").value
    );

    const company = document.getElementById("companyFilter").value;

    const sorting = document.getElementById("sortPrice").value;


    // Price and Company Filtering

    let filteredCars = allCars.filter((car) => {

        const price = Number(car.price);

        const matchMin = !minPrice || price >= minPrice;

        const matchMax = !maxPrice || price <= maxPrice;

        const matchCompany =
            company === "all" || car.company === company;

        return matchMin && matchMax && matchCompany;

    });


    // =====================================
    // 5. PRICE SORTING
    // =====================================

    if (sorting === "low") {

        filteredCars.sort((a, b) => {

            return Number(a.price) - Number(b.price);

        });

    }

    else if (sorting === "high") {

        filteredCars.sort((a, b) => {

            return Number(b.price) - Number(a.price);

        });

    }


    // Display Filtered Cars

    renderCars(filteredCars);

}


// =====================================
// 6. INITIAL FETCH
// =====================================

getCars();
