// LADS - Local Artisan Discovery System
// Only HTML, CSS and JavaScript are used

// admin login (typed in the USER login box)
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

// products of every category: [name, photo number, price]
const PRODUCTS = {
  Pottery: [
    ["Blue Glazed Pot", 38108950, 850],
    ["Hand-painted Floral Plate", 17343135, 600],
    ["Turquoise Bowl Set", 28271468, 900],
    ["Handmade Mug Set", 13575096, 700],
    ["Colourful Ceramic Vases", 4611612, 1300]
  ],
  Woodwork: [
    ["Painted Wooden Block Set", 6693300, 450],
    ["Wooden Toy Cars", 10831693, 550],
    ["Carved Wooden Horse", 36076202, 1800],
    ["Carved Wooden Vase", 37248118, 1200],
    ["Carved Flower Panel", 4611340, 2400]
  ],
  Textiles: [
    ["Kanchipuram Silk Saree", 10317113, 6500],
    ["Printed Fabric Rolls", 36516572, 900],
    ["Patterned Handmade Shawls", 17609847, 2200],
    ["Elephant Embroidered Textile", 37975931, 1800],
    ["Jaipur Block Print Textile", 4566670, 1500]
  ],
  Jewellery: [
    ["Colourful Bangle Set", 10164658, 650],
    ["Gemstone Stackable Rings", 29967978, 1800],
    ["Diamond and Gemstone Ring", 33343064, 9500],
    ["Rose Gemstone Earrings", 12486667, 2400],
    ["Gold and Pearl Necklaces", 12231889, 7800]
  ],
  Painting: [
    ["Madhubani Fish Painting", 34961656, 2500],
    ["Folk Art Couple on Red", 37223288, 3200],
    ["Folk Art Animals Painting", 10653309, 2800],
    ["Hand-painted Art Plates", 36817155, 1500],
    ["Lotus Watercolour", 37607316, 1900]
  ],
  Metalwork: [
    ["Brass Diya", 6176512, 350],
    ["Brass Oil Lamp", 34899896, 1200],
    ["Engraved Brass Teapot", 31094854, 1800],
    ["Carved Brass Lantern", 36168883, 2200],
    ["Copper Coffee Pot and Cup", 20122594, 1500]
  ]
};

// web address of a photo
function photo(number) {
  return "https://images.pexels.com/photos/" + number + "/pexels-photo-" + number + ".jpeg?auto=compress&cs=tinysrgb&w=600";
}

// the artisans we start with (5 for every category, 2 are waiting for approval)
const START = [
  { name: "Meera Kumhar", craft: "Pottery", location: "Jaipur", bio: "Third generation potter making blue pottery.", skills: "Blue pottery, Hand painting", status: "verified" },
  { name: "Gopal Prajapati", craft: "Pottery", location: "Khurja", bio: "Runs a family workshop making glazed tableware.", skills: "Glazed ceramics, Tableware", status: "verified" },
  { name: "Devika Nair", craft: "Pottery", location: "Pondicherry", bio: "Studio potter making modern stoneware.", skills: "Wheel throwing, Stoneware", status: "verified" },
  { name: "Thoibi Devi", craft: "Pottery", location: "Imphal", bio: "Makes hand coiled pottery from Manipur.", skills: "Hand coiled pottery", status: "verified" },
  { name: "Harish Kumbhar", craft: "Pottery", location: "Bhuj", bio: "Kutch potter making terracotta pots and decor.", skills: "Terracotta, Water pots", status: "verified" },

  { name: "Ramesh Sharma", craft: "Woodwork", location: "Saharanpur", bio: "Master carver making furniture and carved panels.", skills: "Wood carving, Furniture", status: "verified" },
  { name: "Basavaraj Gowda", craft: "Woodwork", location: "Channapatna", bio: "Makes lacquered wooden toys on a lathe.", skills: "Lathe turning, Toys", status: "verified" },
  { name: "Kavitha Reddy", craft: "Woodwork", location: "Nirmal", bio: "Makes wooden toys and decor with gold painting.", skills: "Toy making, Painting on wood", status: "verified" },
  { name: "Bilal Mir", craft: "Woodwork", location: "Srinagar", bio: "Walnut wood carver from Kashmir.", skills: "Walnut carving, Boxes", status: "verified" },
  { name: "Dinesh Suthar", craft: "Woodwork", location: "Jodhpur", bio: "Carpenter making carved Rajasthani furniture.", skills: "Furniture, Carved panels", status: "verified" },

  { name: "Lakshmi Devi", craft: "Textiles", location: "Varanasi", bio: "Handloom weaver working with pure silk.", skills: "Handloom weaving, Silk", status: "verified" },
  { name: "Venkatesh Goud", craft: "Textiles", location: "Pochampally", bio: "Weaves ikat sarees and fabrics by hand.", skills: "Ikat weaving, Sarees", status: "verified" },
  { name: "Zainab Begum", craft: "Textiles", location: "Lucknow", bio: "Chikankari embroiderer working on soft cotton.", skills: "Chikankari, Embroidery", status: "verified" },
  { name: "Kishore Khatri", craft: "Textiles", location: "Bhuj", bio: "Bandhani craftsman making tie and dye fabric.", skills: "Bandhani, Tie dye", status: "verified" },
  { name: "Anjali Chhipa", craft: "Textiles", location: "Sanganer", bio: "Block printer using natural dyes.", skills: "Block printing, Natural dyes", status: "verified" },

  { name: "Arjun Das", craft: "Jewellery", location: "Hyderabad", bio: "Pearl specialist making necklaces and sets.", skills: "Pearl stringing, Silversmith", status: "verified" },
  { name: "Priyanka Soni", craft: "Jewellery", location: "Jaipur", bio: "Kundan and meenakari jeweller.", skills: "Kundan, Meenakari", status: "verified" },
  { name: "Subhashree Mohanty", craft: "Jewellery", location: "Cuttack", bio: "Silver filigree artist making fine jewellery.", skills: "Silver filigree, Wirework", status: "verified" },
  { name: "Rahul Sen", craft: "Jewellery", location: "Kolkata", bio: "Makes light silver jewellery and bangles.", skills: "Silver jewellery, Bangles", status: "verified" },
  { name: "Thomas Mathew", craft: "Jewellery", location: "Thrissur", bio: "Kerala goldsmith known for temple jewellery.", skills: "Temple jewellery, Gold work", status: "verified" },

  { name: "Sunita Jha", craft: "Painting", location: "Patna", bio: "Madhubani artist painting on paper and cloth.", skills: "Madhubani, Fabric painting", status: "verified" },
  { name: "Bibhuti Maharana", craft: "Painting", location: "Puri", bio: "Pattachitra painter from Raghurajpur.", skills: "Pattachitra, Natural colours", status: "verified" },
  { name: "Sushila Wayeda", craft: "Painting", location: "Palghar", bio: "Warli artist painting village life.", skills: "Warli, Wall art", status: "verified" },
  { name: "Hemant Joshi", craft: "Painting", location: "Nathdwara", bio: "Pichwai painter making large cloth paintings.", skills: "Pichwai, Gold work", status: "verified" },
  { name: "Meenakshi Iyer", craft: "Painting", location: "Thanjavur", bio: "Tanjore painter using gold foil on wood.", skills: "Tanjore painting, Gold foil", status: "verified" },

  { name: "Shabana Qureshi", craft: "Metalwork", location: "Moradabad", bio: "Brass artisan making bowls, trays and lamps.", skills: "Brass casting, Engraving", status: "verified" },
  { name: "Mohammed Farooq", craft: "Metalwork", location: "Bidar", bio: "Bidriware craftsman inlaying silver.", skills: "Engraving, Metal inlay", status: "verified" },
  { name: "Rajan Sthapathy", craft: "Metalwork", location: "Swamimalai", bio: "Bronze sculptor using the lost wax method.", skills: "Bronze casting, Sculpture", status: "verified" },
  { name: "Budhram Baghel", craft: "Metalwork", location: "Jagdalpur", bio: "Dokra artist making metal figurines.", skills: "Dokra casting, Copper work", status: "verified" },
  { name: "Nitin Gupta", craft: "Metalwork", location: "Jaipur", bio: "Brass and bronze worker making idols and diyas.", skills: "Idols, Diyas", status: "verified" },

  { name: "Imran Ali", craft: "Metalwork", location: "Moradabad", bio: "Young brass craftsman making lamps.", skills: "Brass casting, Lamps", status: "pending" },
  { name: "Pallavi Deshmukh", craft: "Painting", location: "Pune", bio: "Warli and folk artist painting on canvas.", skills: "Warli, Folk art", status: "pending" }
];

// turns the START list into full artisans
function makeArtisans() {
  let list = [];
  for (let i = 0; i < START.length; i++) {
    let a = START[i];
    let items = PRODUCTS[a.craft];
    let k = i % 5;
    let products = [];
    for (let j = 0; j < 3; j++) {
      let item = items[(k + j) % 5];
      products.push({ name: item[0], price: item[2], image: photo(item[1]) });
    }
    let count = 0;
    let total = 0;
    if (a.status === "verified") {
      count = 4 + i % 5;
      total = count * 4 + i % 3;
    }
    list.push({
      id: i,
      name: a.name,
      craft: a.craft,
      location: a.location,
      bio: a.bio,
      skills: a.skills,
      email: a.name.split(" ")[0].toLowerCase() + "@example.com",
      password: "artisan123",
      phone: "98765000" + (10 + i),
      status: a.status,
      ratingTotal: total,
      ratingCount: count,
      products: products,
      inquiries: []
    });
  }
  return list;
}

// ---------- saved data (localStorage) ----------
let artisans = JSON.parse(localStorage.getItem("lads_artisans"));
if (artisans === null) {
  artisans = makeArtisans();
}
let users = JSON.parse(localStorage.getItem("lads_users"));
if (users === null) {
  users = {};
}
let session = JSON.parse(localStorage.getItem("lads_session"));
if (session !== null && session.role === "user" && users[session.id] === undefined) {
  session = null;
}

let currentPage = "home";
let currentProfile = 0;
let backPage = "discover";

function save() {
  localStorage.setItem("lads_artisans", JSON.stringify(artisans));
  localStorage.setItem("lads_users", JSON.stringify(users));
  localStorage.setItem("lads_session", JSON.stringify(session));
}

function get(id) {
  return document.getElementById(id);
}

function isRole(role) {
  return session !== null && session.role === role;
}

// ---------- pages and menu ----------
const PAGES = ["home", "discover", "profile", "favorites", "login", "register-user", "register-artisan", "dashboard", "admin"];

function showPage(name) {
  if (name === "favorites" && !isRole("user")) {
    goLogin("Please login as a user first.");
    return;
  }
  if (name === "dashboard" && !isRole("artisan")) {
    goLogin("Please login as an artisan first.");
    return;
  }
  if (name === "admin" && !isRole("admin")) {
    goLogin("Please login first.");
    return;
  }

  for (let i = 0; i < PAGES.length; i++) {
    get("page-" + PAGES[i]).style.display = "none";
  }
  get("page-" + name).style.display = "block";
  currentPage = name;

  if (name === "discover") {
    fillLocations();
    showArtisans();
  }
  if (name === "profile") {
    showProfile();
  }
  if (name === "favorites") {
    showFavorites();
  }
  if (name === "login") {
    get("loginMessage").innerHTML = "";
  }
  if (name === "dashboard") {
    showDashboard();
  }
  if (name === "admin") {
    showAdmin();
  }
  updateMenu();
  window.scrollTo(0, 0);
}

function goLogin(message) {
  showPage("login");
  get("loginMessage").innerHTML = message;
}

function show(id, yes) {
  if (yes) {
    get(id).style.display = "inline-block";
  } else {
    get(id).style.display = "none";
  }
}

function updateMenu() {
  show("navFavorites", isRole("user"));
  show("navDashboard", isRole("artisan"));
  show("navAdmin", isRole("admin"));
  show("navLogin", session === null);
  show("navLogout", session !== null);

  let who = "";
  if (isRole("user")) {
    who = "Hello, " + users[session.id].name;
  }
  if (isRole("artisan")) {
    who = "Hello, " + artisans[session.id].name;
  }
  if (isRole("admin")) {
    who = "Hello, Admin";
  }
  get("whoAmI").innerHTML = who;
}

// ---------- discover ----------
function browse(category) {
  get("search").value = "";
  get("category").value = category;
  get("location").value = "All";
  showPage("discover");
}

// fills the location list with the towns of verified artisans
function fillLocations() {
  let chosen = get("location").value;
  let places = [];
  for (let i = 0; i < artisans.length; i++) {
    if (artisans[i].status === "verified" && !places.includes(artisans[i].location)) {
      places.push(artisans[i].location);
    }
  }
  places.sort();

  let html = '<option value="All">All locations</option>';
  for (let i = 0; i < places.length; i++) {
    html += '<option value="' + places[i] + '">' + places[i] + '</option>';
  }
  get("location").innerHTML = html;

  get("location").value = chosen;
  if (get("location").value === "") {
    get("location").value = "All";
  }
}

function ratingText(a) {
  if (a.ratingCount === 0) {
    return "No ratings yet";
  }
  return "Rating: " + (a.ratingTotal / a.ratingCount).toFixed(1) + " / 5 (" + a.ratingCount + " ratings)";
}

function card(a) {
  let heartText = "Add to favorites";
  if (isRole("user") && users[session.id].favorites.includes(a.id)) {
    heartText = "Remove from favorites";
  }
  return '<div class="card">' +
    '<img src="' + a.products[0].image + '" alt="' + a.products[0].name + '">' +
    '<h3>' + a.name + '</h3>' +
    '<p>' + a.craft + ' | ' + a.location + '</p>' +
    '<p>' + ratingText(a) + '</p>' +
    '<button onclick="viewProfile(' + a.id + ')">View profile</button>' +
    '<button class="light" onclick="toggleFavorite(' + a.id + ')">' + heartText + '</button>' +
    '</div>';
}

function showArtisans() {
  let search = get("search").value.trim().toLowerCase();
  let category = get("category").value;
  let place = get("location").value;
  let html = "";
  let count = 0;

  for (let i = 0; i < artisans.length; i++) {
    let a = artisans[i];
    let text = a.name + " " + a.craft + " " + a.location + " " + a.skills + " " +
      a.products[0].name + " " + a.products[1].name + " " + a.products[2].name;
    text = text.toLowerCase();

    let ok = true;
    if (a.status !== "verified") {
      ok = false;
    }
    if (category !== "All" && a.craft !== category) {
      ok = false;
    }
    if (place !== "All" && a.location !== place) {
      ok = false;
    }
    if (!text.includes(search)) {
      ok = false;
    }

    if (ok) {
      html += card(a);
      count++;
    }
  }

  if (count === 0) {
    html = "<p>No artisans found.</p>";
  }
  get("artisanList").innerHTML = html;
  get("count").innerHTML = count + " artisans found";
}

// ---------- favorites ----------
function toggleFavorite(id) {
  if (!isRole("user")) {
    goLogin("Please login as a user to save favorites.");
    return;
  }
  let user = users[session.id];
  let position = user.favorites.indexOf(id);
  if (position === -1) {
    user.favorites.push(id);
  } else {
    user.favorites.splice(position, 1);
  }
  save();

  if (currentPage === "discover") {
    showArtisans();
  }
  if (currentPage === "favorites") {
    showFavorites();
  }
  if (currentPage === "profile") {
    showProfile();
  }
}

function showFavorites() {
  let user = users[session.id];
  let html = "";
  for (let i = 0; i < user.favorites.length; i++) {
    let a = artisans[user.favorites[i]];
    if (a.status === "verified") {
      html += card(a);
    }
  }
  if (html === "") {
    html = "<p>You have no favorites yet.</p>";
  }
  get("favoriteList").innerHTML = html;
}

// ---------- profile ----------
function viewProfile(id) {
  if (currentPage === "discover" || currentPage === "favorites") {
    backPage = currentPage;
  }
  currentProfile = id;
  showPage("profile");
}

function goBack() {
  showPage(backPage);
}

function productsHtml(a) {
  let html = '<div class="products">';
  for (let i = 0; i < a.products.length; i++) {
    let p = a.products[i];
    html += '<div class="card">' +
      '<img src="' + p.image + '" alt="' + p.name + '">' +
      '<h4>' + p.name + '</h4>' +
      '<p>Rs. ' + p.price + '</p>' +
      '</div>';
  }
  return html + '</div>';
}

function showProfile() {
  let a = artisans[currentProfile];
  let html = '<button class="light" onclick="goBack()">Back</button>';
  html += '<h2>' + a.name + '</h2>';
  html += '<p>' + a.craft + ' | ' + a.location + '</p>';
  html += '<p>' + ratingText(a) + '</p>';
  html += '<p>' + a.bio + '</p>';
  html += '<p><b>Skills:</b> ' + a.skills + '</p>';
  html += '<p><b>Phone:</b> ' + a.phone + ' | <b>Email:</b> ' + a.email + '</p>';
  html += '<h3>Products</h3>';
  html += productsHtml(a);

  if (isRole("user")) {
    let user = users[session.id];
    let heartText = "Add to favorites";
    if (user.favorites.includes(a.id)) {
      heartText = "Remove from favorites";
    }
    html += '<p><button onclick="toggleFavorite(' + a.id + ')">' + heartText + '</button></p>';

    // rating
    let mine = user.ratings[a.id];
    html += '<h3>Rate this artisan</h3>';
    if (mine !== undefined) {
      html += '<p>Your rating: ' + mine + ' (you can change it)</p>';
    }
    html += '<select id="stars">';
    for (let s = 5; s >= 1; s--) {
      let selected = "";
      if (mine === s) {
        selected = " selected";
      }
      html += '<option value="' + s + '"' + selected + '>' + s + ' star</option>';
    }
    html += '</select>';
    html += '<button onclick="rateArtisan()">Save rating</button>';

    // inquiry
    html += '<h3>Send an inquiry</h3>';
    html += '<form class="box" onsubmit="return sendInquiry()">';
    html += '<label for="inquiryText">Message</label>';
    html += '<textarea id="inquiryText" rows="4" minlength="10" required></textarea>';
    html += '<button type="submit">Send inquiry</button>';
    html += '</form>';
  } else {
    html += '<p>Please <button class="light" onclick="goLogin(\'Please login as a user to rate or send an inquiry.\')">login as a user</button> to save favorites, rate or send an inquiry.</p>';
  }

  get("profileBox").innerHTML = html;
}

function rateArtisan() {
  let user = users[session.id];
  let a = artisans[currentProfile];
  let stars = Number(get("stars").value);
  let old = user.ratings[a.id];

  if (old === undefined) {
    a.ratingTotal = a.ratingTotal + stars;
    a.ratingCount = a.ratingCount + 1;
  } else {
    a.ratingTotal = a.ratingTotal - old + stars;
  }
  user.ratings[a.id] = stars;
  save();
  showProfile();
  alert("Thank you! You rated " + a.name + " " + stars + " stars.");
}

function sendInquiry() {
  let user = users[session.id];
  let a = artisans[currentProfile];
  let message = get("inquiryText").value.trim();

  if (message.length < 10) {
    alert("Please write at least 10 characters.");
    return false;
  }
  a.inquiries.push({ name: user.name, email: user.email, message: message });
  save();
  get("inquiryText").value = "";
  alert("Your inquiry was sent to " + a.name + ".");
  return false;
}

// ---------- register, login, logout ----------
function registerUser() {
  let name = get("userName").value.trim();
  let email = get("userEmail").value.trim().toLowerCase();
  let pass = get("userPass").value;

  if (users[email] !== undefined) {
    get("userRegMessage").innerHTML = "This email is already registered.";
    return false;
  }
  users[email] = { name: name, email: email, password: pass, favorites: [], ratings: {} };
  session = { role: "user", id: email };
  save();
  get("userForm").reset();
  get("userRegMessage").innerHTML = "";
  showPage("discover");
  return false;
}

function loginUser() {
  let id = get("userLoginId").value.trim().toLowerCase();
  let pass = get("userLoginPass").value;

  // the admin also logs in here
  if (id === ADMIN_USER && pass === ADMIN_PASS) {
    session = { role: "admin", id: "admin" };
    save();
    get("userLoginPass").value = "";
    showPage("admin");
    return false;
  }

  if (users[id] === undefined || users[id].password !== pass) {
    get("userLoginMessage").innerHTML = "Wrong email or password.";
    return false;
  }
  session = { role: "user", id: id };
  save();
  get("userLoginPass").value = "";
  get("userLoginMessage").innerHTML = "";
  showPage("discover");
  return false;
}

function loginArtisan() {
  let email = get("artLoginEmail").value.trim().toLowerCase();
  let pass = get("artLoginPass").value;

  for (let i = 0; i < artisans.length; i++) {
    if (artisans[i].email === email && artisans[i].password === pass) {
      session = { role: "artisan", id: artisans[i].id };
      save();
      get("artLoginPass").value = "";
      get("artLoginMessage").innerHTML = "";
      showPage("dashboard");
      return false;
    }
  }
  get("artLoginMessage").innerHTML = "Wrong email or password.";
  return false;
}

function registerArtisan() {
  let email = get("artEmail").value.trim().toLowerCase();
  for (let i = 0; i < artisans.length; i++) {
    if (artisans[i].email === email) {
      get("artRegMessage").innerHTML = "This email is already registered.";
      return false;
    }
  }

  let craft = get("artCraft").value;
  let products = [];
  for (let i = 0; i < 3; i++) {
    products.push({
      name: get("prodName" + i).value.trim(),
      price: Number(get("prodPrice" + i).value),
      image: photo(PRODUCTS[craft][i][1])
    });
  }

  let newArtisan = {
    id: artisans.length,
    name: get("artName").value.trim(),
    craft: craft,
    location: get("artLocation").value.trim(),
    bio: get("artBio").value.trim(),
    skills: get("artSkills").value.trim(),
    email: email,
    password: get("artPass").value,
    phone: get("artPhone").value.trim(),
    status: "pending",
    ratingTotal: 0,
    ratingCount: 0,
    products: products,
    inquiries: []
  };
  artisans.push(newArtisan);
  session = { role: "artisan", id: newArtisan.id };
  save();
  get("artForm").reset();
  get("artRegMessage").innerHTML = "";
  showPage("dashboard");
  return false;
}

function logout() {
  session = null;
  save();
  showPage("home");
}

// ---------- artisan dashboard ----------
function showDashboard() {
  let a = artisans[session.id];
  let html = '<h2>My Dashboard</h2>';

  if (a.status === "verified") {
    html += '<p><b>Status: Verified.</b> Your profile is visible to everyone.</p>';
  } else if (a.status === "pending") {
    html += '<p><b>Status: Pending.</b> Your application is waiting for the admin.</p>';
  } else {
    html += '<p><b>Status: Revoked.</b> The admin did not approve your profile, so it is hidden.</p>';
  }

  html += '<h3>' + a.name + '</h3>';
  html += '<p>' + a.craft + ' | ' + a.location + '</p>';
  html += '<p>' + ratingText(a) + '</p>';
  html += '<p>' + a.bio + '</p>';
  html += '<p><b>Skills:</b> ' + a.skills + '</p>';
  html += '<p><b>Phone:</b> ' + a.phone + ' | <b>Email:</b> ' + a.email + '</p>';
  html += '<h3>My products</h3>';
  html += productsHtml(a);

  html += '<h3>Inquiries received (' + a.inquiries.length + ')</h3>';
  for (let i = 0; i < a.inquiries.length; i++) {
    let q = a.inquiries[i];
    html += '<div class="box"><b>' + q.name + '</b> (' + q.email + ')<p>' + q.message + '</p></div>';
  }
  get("dashboardBox").innerHTML = html;
}

// ---------- admin ----------
function setStatus(id, status) {
  artisans[id].status = status;
  save();
  showAdmin();
}

function actions(a) {
  if (a.status === "pending") {
    return '<button onclick="setStatus(' + a.id + ', \'verified\')">Accept</button>' +
      '<button class="light" onclick="setStatus(' + a.id + ', \'revoked\')">Reject</button>';
  }
  if (a.status === "verified") {
    return '<button class="light" onclick="setStatus(' + a.id + ', \'revoked\')">Revoke</button>';
  }
  return '<button onclick="setStatus(' + a.id + ', \'verified\')">Accept again</button>';
}

function showAdmin() {
  let pending = 0;
  let rows = "";
  for (let i = 0; i < artisans.length; i++) {
    let a = artisans[i];
    if (a.status === "pending") {
      pending++;
    }
    rows += '<tr><td>' + a.name + '</td><td>' + a.craft + '</td><td>' + a.location + '</td><td>' + a.status + '</td><td>' + actions(a) + '</td></tr>';
  }

  let html = '<h2>Admin Panel</h2>';
  html += '<p>Total artisans: ' + artisans.length + ' | Pending applications: ' + pending + '</p>';
  html += '<table><tr><th>Name</th><th>Category</th><th>Location</th><th>Status</th><th>Action</th></tr>' + rows + '</table>';
  html += '<button class="light" onclick="resetData()">Reset all data</button>';
  get("adminBox").innerHTML = html;
}

function resetData() {
  if (confirm("This deletes all saved users, ratings and approvals. Continue?")) {
    localStorage.removeItem("lads_artisans");
    localStorage.removeItem("lads_users");
    localStorage.removeItem("lads_session");
    location.reload();
  }
}

// start
save();
showPage("home");
