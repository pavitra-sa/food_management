let selectedFood = null;


async function loadFoods(){

    const res = await fetch("http://localhost:5000/foods");
    const foods = await res.json();

    const container = document.getElementById("foodList");

    container.innerHTML = "";

    foods.forEach(food => {

        container.innerHTML += `
        <div class="card">

            <h3>${food.food_name}</h3>
            <p>Price:₹${food.price}</p>
            <p>Category:${food.category}</p>
            <p>Restaurant Name:${food.restaurant_name}</p>
            <p>Delivery Time:${food.delivery_time}</p>

            <button onclick="orderFood('${food.food_name}', ${food.price})">
                Order
            </button>

        </div>
        `;
    });
}


function orderFood(name, price){

    selectedFood = { name, price };

    document.getElementById("foodName").innerText = name;

    document.getElementById("orderForm").style.display = "block";
}

function closeForm(){
    document.getElementById("orderForm").style.display = "none";
}

async function submitOrder(){

    const quantity = document.getElementById("quantity").value;
    const location = document.getElementById("location").value;

    if(!quantity || !location){
        alert("Fill all fields");
        return;
    }

    const user_id = localStorage.getItem("user_id");

    if(!user_id){
        alert("Login first");
        return;
    }

    const total_price = quantity * selectedFood.price;

    const res = await fetch("http://localhost:5000/foods/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            food_name: selectedFood.name,
            quantity,
            total_price,
            location,
            user_id
        })
    });

    const data = await res.json();

    alert(data.message);

    closeForm();
}

window.onload = loadFoods;

function logout(){
    localStorage.clear();
    window.location.href = "login.html";
}
function useinfo(){
  window.location.href="user.html";
}