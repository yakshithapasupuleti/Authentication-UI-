let isLogin = true;

let products = [
    {id:1, name:"Running Shoes", category:"Shoes", price:2000},
    {id:2, name:"Casual Shirt", category:"Shirts", price:1200},
    {id:3, name:"Smart Watch", category:"Watches", price:3500},
    {id:4, name:"Sports Shoes", category:"Shoes", price:2500}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function toggleForm(){
    isLogin = !isLogin;
    document.getElementById("formTitle").innerText = isLogin ? "Login" : "Register";
    document.getElementById("name").classList.toggle("hidden");
    document.getElementById("confirmPassword").classList.toggle("hidden");
    document.getElementById("toggleText").innerHTML =
        isLogin
        ? `Don't have an account? <span onclick="toggleForm()">Register</span>`
        : `Already have an account? <span onclick="toggleForm()">Login</span>`;
}

function submitForm(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(!email || !password){
        alert("Fill all fields");
        return;
    }

    if(!isLogin){
        if(password.length < 6){
            alert("Password must be 6 characters");
            return;
        }
        if(password !== confirmPassword){
            alert("Passwords do not match");
            return;
        }
        localStorage.setItem("user", JSON.stringify({name,email,password}));
        alert("Registered Successfully!");
        toggleForm();
    }else{
        let user = JSON.parse(localStorage.getItem("user"));
        if(user && user.email === email && user.password === password){
            document.getElementById("authContainer").classList.add("hidden");
            document.getElementById("shopContainer").classList.remove("hidden");
            loadProducts();
            updateCart();
        }else{
            alert("Invalid Credentials");
        }
    }
}

function logout(){
    location.reload();
}

function loadProducts(){
    let list = document.getElementById("productList");
    list.innerHTML = "";
    products.forEach(p=>{
        list.innerHTML += `
            <div class="card">
                <h4>${p.name}</h4>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}

function filterProducts(){
    let search = document.getElementById("search").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;

    let filtered = products.filter(p=>{
        return (category==="all" || p.category===category) &&
               p.name.toLowerCase().includes(search);
    });

    let list = document.getElementById("productList");
    list.innerHTML = "";
    filtered.forEach(p=>{
        list.innerHTML += `
            <div class="card">
                <h4>${p.name}</h4>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(id){
    let item = products.find(p=>p.id===id);
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function updateCart(){
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item,index)=>{
        total += item.price;
        cartItems.innerHTML += `
            <p>${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">X</button></p>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText = cart.length;
}

function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function toggleCart(){
    document.getElementById("cart").classList.toggle("hidden");
}
