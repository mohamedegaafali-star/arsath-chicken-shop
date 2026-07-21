// Arsath Chicken Shop

console.log("Website Loaded Successfully");

// Welcome Message
window.onload = function () {
    alert("Welcome to Arsath Chicken Shop 🐔");
};

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Scroll To Top Button

let topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "15px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "green";
topButton.style.color = "white";
topButton.style.cursor = "pointer";
topButton.style.display = "none";

window.onscroll = function () {

if(document.body.scrollTop > 300 || document.documentElement.scrollTop >300){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

};

topButton.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Button Animation

let buttons=document.querySelectorAll(".btn");

buttons.forEach(btn=>{

btn.addEventListener("mouseover",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseout",()=>{

btn.style.transform="scale(1)";

});

});
const orderForm = document.getElementById("orderForm");

if (orderForm) {
    orderForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const product = document.getElementById("product").value;
        const qty = document.getElementById("qty").value;

        const message =
`Hello Arsath Chicken Shop!

Name: ${name}
Phone: ${phone}
Product: ${product}
Quantity: ${qty} kg

Please confirm my order.`;

        const url = "https://wa.me/916381400887?text=" + encodeURIComponent(message);

        window.open(url, "_blank");
    });
}
const salesForm = document.getElementById("salesForm");

if (salesForm) {
    salesForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const date = document.getElementById("date").value;
        const customer = document.getElementById("customer").value;
        const product = document.getElementById("product").value;
        const kg = document.getElementById("kg").value;

        const table = document.getElementById("salesTable");

        const row = table.insertRow();

        row.insertCell(0).innerHTML = date;
        row.insertCell(1).innerHTML = customer;
        row.insertCell(2).innerHTML = product;
        row.insertCell(3).innerHTML = kg;

        salesForm.reset();
    });
}
const salesForm = document.getElementById("salesForm");

if (salesForm) {

    let sales = JSON.parse(localStorage.getItem("sales")) || [];

    const table = document.getElementById("salesTable");

    // Load saved sales
    sales.forEach(addRow);

    salesForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const sale = {
            date: document.getElementById("date").value,
            customer: document.getElementById("customer").value,
            product: document.getElementById("product").value,
            kg: document.getElementById("kg").value
        };

        sales.push(sale);

        localStorage.setItem("sales", JSON.stringify(sales));

        addRow(sale);

        salesForm.reset();
    });

    function addRow(sale) {
        const row = table.insertRow();

        row.insertCell(0).textContent = sale.date;
        row.insertCell(1).textContent = sale.customer;
        row.insertCell(2).textContent = sale.product;
        row.insertCell(3).textContent = sale.kg;
    }
}
function updateSummary() {
    const totalCustomers = sales.length;

    let totalKg = 0;
    let totalRevenue = 0;

    sales.forEach(sale => {
        const kg = parseFloat(sale.kg);
        totalKg += kg;

        let price = 230;

        if (sale.product === "Chicken With Skin") {
            price = 260;
        } else if (sale.product === "Boneless Chicken") {
            price = 270;
        }

        totalRevenue += kg * price;
    });

    document.getElementById("totalCustomers").textContent = totalCustomers;
    document.getElementById("totalKg").textContent = totalKg.toFixed(1) + " kg";
    document.getElementById("totalRevenue").textContent = "₹" + totalRevenue.toFixed(2);
}

// Run when page loads
updateSummary();

// Also call this after saving a new sale
updateSummary();
<button class="btn" onclick="printReport()">🖨 Print Sales Report</button>
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const password = document.getElementById("password").value;

        if (password === "arsath123") {
            window.location.href = "admin.html";
        } else {
            document.getElementById("loginMessage").textContent =
                "Incorrect password.";
        }
    });
}