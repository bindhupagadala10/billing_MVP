/* L Kitchen Addiction POS - app.js */

// Global State
let activeTable = 1;
let menuData = null;
const totalTables = 10;

// Hardcoded fallback menu data to ensure POS works out-of-the-box if opened via file:// (CORS restrictions)
const fallbackMenu = {
  "restaurant": {
    "name": "L Kitchen Addiction",
    "address": "3rd floor, Jos Alukkas building, opp. Sampath Vinayaka Temple Road, Facor Layout, Asilmetta, Visakhapatnam, Andhra Pradesh 530003",
    "phone": "077027 20401",
    "tax_percent": 5.0,
    "service_charge_percent": 2.0
  },
  "categories": [
    {
      "name": "Soups",
      "items": [
        {"id": "soup_1_v", "name": "Sweet Corn Soup (Veg)", "price": 140.00},
        {"id": "soup_1_e", "name": "Sweet Corn Soup (Egg)", "price": 150.00},
        {"id": "soup_1_c", "name": "Sweet Corn Soup (Chicken)", "price": 170.00},
        {"id": "soup_2_v", "name": "Hot And Sour Soup (Veg)", "price": 140.00},
        {"id": "soup_2_e", "name": "Hot And Sour Soup (Egg)", "price": 150.00},
        {"id": "soup_2_c", "name": "Hot And Sour Soup (Chicken)", "price": 170.00},
        {"id": "soup_3_v", "name": "Lemon Corriander Soup (Veg)", "price": 150.00},
        {"id": "soup_3_e", "name": "Lemon Corriander Soup (Egg)", "price": 160.00},
        {"id": "soup_3_c", "name": "Lemon Corriander Soup (Chicken)", "price": 180.00},
        {"id": "soup_4_v", "name": "Mancho Soup (Veg)", "price": 140.00},
        {"id": "soup_4_e", "name": "Mancho Soup (Egg)", "price": 150.00},
        {"id": "soup_4_c", "name": "Mancho Soup (Chicken)", "price": 180.00}
      ]
    },
    {
      "name": "Starters",
      "items": [
        {"id": "st_1", "name": "Veg Manchuria", "price": 310.00},
        {"id": "st_2", "name": "Veg Kheema Balls", "price": 325.00},
        {"id": "st_3", "name": "Crispy Veg", "price": 315.00},
        {"id": "st_4", "name": "Chilli Ghobi", "price": 310.00},
        {"id": "st_5", "name": "Paneer Majestic", "price": 320.00},
        {"id": "st_6", "name": "Green Paneer", "price": 330.00},
        {"id": "st_7", "name": "Dragon Mushroom", "price": 320.00},
        {"id": "st_8", "name": "Crispy Corn", "price": 315.00},
        {"id": "st_9", "name": "Chilli Egg", "price": 320.00},
        {"id": "st_10", "name": "Cashew Chicken Pakoda", "price": 365.00},
        {"id": "st_11", "name": "Dragon Chicken", "price": 350.00},
        {"id": "st_12", "name": "Chilli Chicken", "price": 350.00},
        {"id": "st_13", "name": "Chicken Wings", "price": 350.00},
        {"id": "st_14", "name": "Chicken Lollipops", "price": 350.00},
        {"id": "st_15", "name": "Green Chicken", "price": 350.00},
        {"id": "st_16", "name": "Popcorn Chicken", "price": 350.00},
        {"id": "st_17", "name": "Pepper Fish", "price": 420.00},
        {"id": "st_18", "name": "Fish Fingers", "price": 420.00},
        {"id": "st_19", "name": "Chilli Fish", "price": 420.00},
        {"id": "st_20", "name": "Chilli Prawns", "price": 430.00},
        {"id": "st_21", "name": "Crispy Prawns", "price": 430.00}
      ]
    },
    {
      "name": "Chicken Main Course",
      "items": [
        {"id": "mc_ch_1", "name": "Raju Gari Kodi Pulao", "price": 450.00},
        {"id": "mc_ch_2", "name": "Andhra Kodi Pulao", "price": 430.00},
        {"id": "mc_ch_3", "name": "Chicken Dum Biryani", "price": 390.00},
        {"id": "mc_ch_4", "name": "Chicken Fry Pulao", "price": 370.00},
        {"id": "mc_ch_5", "name": "Chicken Fry", "price": 350.00},
        {"id": "mc_ch_6", "name": "Chicken Curry", "price": 375.00},
        {"id": "mc_ch_7", "name": "Ulavacharu Chicken Biryani", "price": 450.00},
        {"id": "mc_ch_8", "name": "Chicken Chettinad", "price": 385.00},
        {"id": "mc_ch_9", "name": "Chicken Ghee Roast", "price": 375.00},
        {"id": "mc_ch_10", "name": "Gongura Chicken", "price": 375.00},
        {"id": "mc_ch_11", "name": "Natukodi Pulusu", "price": 625.00}
      ]
    },
    {
      "name": "Mutton Main Course",
      "items": [
        {"id": "mc_mut_1", "name": "Ka Mutton Biriyani", "price": 500.00},
        {"id": "mc_mut_2", "name": "Mutton Pulao", "price": 500.00},
        {"id": "mc_mut_3", "name": "Mutton Fry Pulao", "price": 455.00},
        {"id": "mc_mut_4", "name": "Mutton Fry", "price": 450.00},
        {"id": "mc_mut_5", "name": "Gongura Mutton", "price": 460.00},
        {"id": "mc_mut_6", "name": "Mutton Curry", "price": 490.00},
        {"id": "mc_mut_7", "name": "Mutton Ghee Roast", "price": 470.00}
      ]
    },
    {
      "name": "Prawn & Crab Main Course",
      "items": [
        {"id": "mc_pc_1", "name": "Prawn Fry Pulao", "price": 440.00},
        {"id": "mc_pc_2", "name": "Prawn Fry / Iguru", "price": 430.00},
        {"id": "mc_pc_3", "name": "Gongura Prawn", "price": 450.00},
        {"id": "mc_pc_4", "name": "Bhimvaram Royyala Pulao", "price": 450.00},
        {"id": "mc_pc_5", "name": "Schezwan Sea Food Fried Rice / Noodles", "price": 420.00},
        {"id": "mc_pc_6", "name": "Crab Fry", "price": 470.00},
        {"id": "mc_pc_7", "name": "King Crab Fry", "price": 600.00}
      ]
    },
    {
      "name": "Fish Main Course",
      "items": [
        {"id": "mc_f_1", "name": "Konam Fish Fry (2 pcs)", "price": 600.00},
        {"id": "mc_f_2", "name": "Pomfret Fish Fry (1 fish)", "price": 580.00},
        {"id": "mc_f_3", "name": "Cheruvu Chepa Fry", "price": 425.00},
        {"id": "mc_f_4", "name": "Nellore Chepala Pulusu", "price": 460.00},
        {"id": "mc_f_5", "name": "Guntur Chepala Pulusu", "price": 420.00},
        {"id": "mc_f_6", "name": "Vanjaram Fry", "price": 700.00}
      ]
    },
    {
      "name": "Veg & Egg Rice & Curries",
      "items": [
        {"id": "ve_1", "name": "Vegetable Pulao", "price": 320.00},
        {"id": "ve_2", "name": "Coconut Rice", "price": 300.00},
        {"id": "ve_3", "name": "Paneer Biryani", "price": 360.00},
        {"id": "ve_4", "name": "Veg Fried Rice", "price": 240.00},
        {"id": "ve_5", "name": "Mushroom Capsicum Fried Rice", "price": 260.00},
        {"id": "ve_6", "name": "Egg Fried Rice", "price": 280.00},
        {"id": "ve_7", "name": "Egg Noodles", "price": 280.00},
        {"id": "ve_8", "name": "Plain Pulao Rice", "price": 255.00},
        {"id": "ve_9", "name": "Special Curd Rice", "price": 195.00},
        {"id": "ve_10", "name": "White Rice", "price": 160.00},
        {"id": "ve_11", "name": "Aloo Fry", "price": 300.00},
        {"id": "ve_12", "name": "Aloo Kurma", "price": 300.00},
        {"id": "ve_13", "name": "Paneer Curry", "price": 335.00},
        {"id": "ve_14", "name": "Paneer Butter Masala", "price": 335.00},
        {"id": "ve_15", "name": "Kadai Mushroom", "price": 325.00},
        {"id": "ve_16", "name": "Mixed Vegetable Curry", "price": 375.00},
        {"id": "ve_17", "name": "Guthhuvankay Curry", "price": 325.00},
        {"id": "ve_18", "name": "Egg Pulusu", "price": 300.00},
        {"id": "ve_19", "name": "Egg Ulli Iguru", "price": 300.00},
        {"id": "ve_20", "name": "Masala Egg Slices (3 eggs)", "price": 220.00}
      ]
    },
    {
      "name": "Pre Order Menu",
      "items": [
        {"id": "po_1", "name": "Chitti Garelu (10 nos)", "price": 250.00},
        {"id": "po_2", "name": "Ragi Sangati (2 nos)", "price": 250.00},
        {"id": "po_3", "name": "Thalakaya Koora", "price": 625.00}
      ]
    },
    {
      "name": "Extras & Beverages",
      "items": [
        {"id": "ex_1", "name": "Phulka (1 no)", "price": 40.00},
        {"id": "ex_2", "name": "Curd or Raita", "price": 40.00},
        {"id": "bev_1", "name": "Thumbs Up", "price": 45.00},
        {"id": "bev_2", "name": "Coke", "price": 45.00},
        {"id": "bev_3", "name": "Sprite", "price": 45.00},
        {"id": "bev_4", "name": "Soft Drink", "price": 45.00},
        {"id": "bev_5", "name": "Fresh Lime Soda", "price": 85.00},
        {"id": "bev_6", "name": "Virgin Mojito", "price": 135.00},
        {"id": "bev_7", "name": "Blue Curacao", "price": 135.00}
      ]
    },
    {
      "name": "Desserts & Ice Creams",
      "items": [
        {"id": "ds_1", "name": "Vanilla", "price": 100.00},
        {"id": "ds_2", "name": "Oreo Ice Cream", "price": 110.00},
        {"id": "ds_3", "name": "Nutella Ice Cream", "price": 140.00},
        {"id": "ds_4", "name": "Kit Kat Ice Cream", "price": 150.00},
        {"id": "ds_5", "name": "Blueberry Ice Cream", "price": 170.00},
        {"id": "ds_6", "name": "Biscoff Ice Cream", "price": 185.00},
        {"id": "ds_7", "name": "Ferrero Rocher Ice Cream", "price": 200.00},
        {"id": "ds_8", "name": "Mango Ice Cream", "price": 200.00},
        {"id": "ds_9", "name": "Chocolava", "price": 85.00},
        {"id": "ds_10", "name": "Chocolava with Vanilla", "price": 150.00},
        {"id": "ds_11", "name": "Nutella Brownie", "price": 110.00}
      ]
    }
  ]
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  loadMenuData();
});

// Load menu.json with fallback
async function loadMenuData() {
  try {
    const response = await fetch("menu.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    menuData = await response.json();
    console.log("Menu loaded successfully from menu.json");
  } catch (error) {
    console.warn("Failed to fetch menu.json (possibly CORS on local file://). Loading fallback menu configuration.", error);
    menuData = fallbackMenu;
  }
  
  initializeUI();
}

// Get Table Session Storage Key
function getTableKey(tableNum) {
  return `kitchen_table_${tableNum}`;
}

// Retrieve table state from sessionStorage
function getTableState(tableNum) {
  const data = sessionStorage.getItem(getTableKey(tableNum));
  if (data) {
    return JSON.parse(data);
  }
  return {
    cart: [],
    printed: false,
    revision: 0
  };
}

// Save table state to sessionStorage
function saveTableState(tableNum, state) {
  sessionStorage.setItem(getTableKey(tableNum), JSON.stringify(state));
  updateTableSelectorBadges();
}

// Initialize UI Elements
function initializeUI() {
  renderTableSelector();
  renderCategories();
  
  // Select first category by default
  if (menuData.categories && menuData.categories.length > 0) {
    selectCategory(menuData.categories[0].name);
  }
  
  // Set initial table
  switchTable(1);
  
  // Bind Static Controls
  document.getElementById("search-input").addEventListener("input", handleSearch);
  document.getElementById("btn-clear-table").addEventListener("click", clearActiveTable);
  document.getElementById("btn-print-bill").addEventListener("click", triggerPrint);
  document.getElementById("btn-settle-close").addEventListener("click", settleAndCloseActiveTable);
}

// Render Table Selection Bar
function renderTableSelector() {
  const container = document.getElementById("table-selector-container");
  container.innerHTML = "";
  
  for (let i = 1; i <= totalTables; i++) {
    const state = getTableState(i);
    const hasItems = state.cart.length > 0;
    
    const btn = document.createElement("button");
    btn.id = `table-btn-${i}`;
    btn.className = `table-btn flex-1 min-w-[70px] md:min-w-[90px] py-2.5 px-3 rounded-xl border border-gray-200 text-sm font-medium flex flex-col items-center justify-center gap-0.5 relative transition-all duration-200`;
    
    // Add classes based on state
    if (i === activeTable) {
      btn.classList.add("active");
    }
    if (hasItems) {
      btn.classList.add("occupied");
    }
    
    // Build inner HTML with badge if occupied
    let statusText = hasItems ? "Occupied" : "Vacant";
    let statusColorClass = hasItems ? "text-[#C06030]" : "text-gray-400";
    if (i === activeTable) {
      statusColorClass = "text-white opacity-90";
    }
    
    btn.innerHTML = `
      <span class="text-xs uppercase tracking-wider opacity-85">T-${i}</span>
      <span class="font-bold text-base">Table ${i}</span>
      <span class="text-[9px] font-semibold ${statusColorClass}">${statusText}</span>
    `;
    
    btn.addEventListener("click", () => switchTable(i));
    container.appendChild(btn);
  }
}

// Update badges on all table buttons (without rebuilding DOM to prevent focus loss)
function updateTableSelectorBadges() {
  for (let i = 1; i <= totalTables; i++) {
    const btn = document.getElementById(`table-btn-${i}`);
    if (!btn) continue;
    
    const state = getTableState(i);
    const hasItems = state.cart.length > 0;
    
    // Manage occupied status classes
    if (hasItems) {
      btn.classList.add("occupied");
    } else {
      btn.classList.remove("occupied");
    }
    
    // Handle active state classes (done in switchTable, but good to sync here too)
    if (i === activeTable) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
    
    // Update inner details
    const statusTextNode = btn.querySelector("span:last-child");
    if (statusTextNode) {
      const statusText = hasItems ? "Occupied" : "Vacant";
      let statusColorClass = hasItems ? "text-[#C06030]" : "text-gray-400";
      if (i === activeTable) {
        statusColorClass = "text-white opacity-90";
      }
      statusTextNode.className = `text-[9px] font-semibold ${statusColorClass}`;
      statusTextNode.textContent = statusText;
    }
  }
}

// Switch Active Dining Table
function switchTable(tableNum) {
  // Update styling
  const oldBtn = document.getElementById(`table-btn-${activeTable}`);
  if (oldBtn) oldBtn.classList.remove("active");
  
  activeTable = tableNum;
  
  const newBtn = document.getElementById(`table-btn-${activeTable}`);
  if (newBtn) newBtn.classList.add("active");
  
  updateTableSelectorBadges();
  
  // Render Cart
  renderCart();
  
  // Update Table Header Indicator
  const headerTitle = document.getElementById("active-table-title");
  headerTitle.textContent = `Table ${activeTable}`;
  
  updateBillStatusBadge();
}

// Update active bill details and revision badge
function updateBillStatusBadge() {
  const state = getTableState(activeTable);
  const badgeContainer = document.getElementById("active-table-badge-container");
  const billNoElem = document.getElementById("active-bill-number");
  
  if (state.cart.length === 0) {
    badgeContainer.innerHTML = `<span class="bg-gray-100 text-gray-500 text-xs px-2.5 py-0.5 rounded-full font-semibold">Vacant</span>`;
    billNoElem.textContent = "—";
    return;
  }
  
  const billId = getBillId(state);
  
  let badgeHtml = "";
  if (state.printed) {
    badgeHtml = `<span class="bg-green-100 text-green-800 text-xs px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1">
      <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span> Printed
    </span>`;
  } else {
    badgeHtml = `<span class="bg-amber-100 text-amber-800 text-xs px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1">
      <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Active Order
    </span>`;
  }
  
  badgeContainer.innerHTML = badgeHtml;
  billNoElem.textContent = billId;
}

// Compute active bill ID based on table index and revision index
function getBillId(state) {
  const baseNum = 100 + activeTable;
  return state.revision > 0 ? `#${baseNum}-R${state.revision}` : `#${baseNum}`;
}

// Render Menu Categories Sidebar
function renderCategories() {
  const container = document.getElementById("categories-container");
  container.innerHTML = "";
  
  menuData.categories.forEach(category => {
    const btn = document.createElement("button");
    btn.className = "menu-category-btn w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-between";
    btn.innerHTML = `
      <span>${category.name}</span>
      <span class="text-xs bg-gray-100 text-gray-500 py-0.5 px-2 rounded-full font-normal group-hover:bg-white">${category.items.length}</span>
    `;
    
    // Assign click action
    btn.addEventListener("click", () => {
      // Clear active style on all
      document.querySelectorAll(".menu-category-btn").forEach(el => el.classList.remove("active"));
      btn.classList.add("active");
      selectCategory(category.name);
    });
    
    container.appendChild(btn);
  });
}

// Handle Category Selection
let currentCategoryName = "";
function selectCategory(categoryName) {
  currentCategoryName = categoryName;
  const category = menuData.categories.find(c => c.name === categoryName);
  if (!category) return;
  
  // Highlight the correct category button in sidebar
  document.querySelectorAll(".menu-category-btn").forEach(btn => {
    if (btn.querySelector("span").textContent.trim() === categoryName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  renderMenuItems(category.items);
}

// Render Menu Items Grid
function renderMenuItems(items) {
  const container = document.getElementById("menu-grid-container");
  container.innerHTML = "";
  
  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-item-card p-4 rounded-2xl flex flex-col justify-between h-36 relative select-none cursor-pointer";
    
    // Style tags depending on type
    let itemStyleTag = "";
    if (item.name.toLowerCase().includes("(veg)")) {
      itemStyleTag = `<span class="absolute top-3 right-3 text-[9px] font-bold px-1.5 py-0.5 rounded border border-green-600 text-green-700 bg-green-50">VEG</span>`;
    } else if (item.name.toLowerCase().includes("(egg)")) {
      itemStyleTag = `<span class="absolute top-3 right-3 text-[9px] font-bold px-1.5 py-0.5 rounded border border-yellow-600 text-yellow-700 bg-yellow-50">EGG</span>`;
    } else if (item.name.toLowerCase().includes("(chicken)") || item.name.toLowerCase().includes("mutton") || item.name.toLowerCase().includes("prawn") || item.name.toLowerCase().includes("fish") || item.name.toLowerCase().includes("crab") || item.name.toLowerCase().includes("kodi")) {
      itemStyleTag = `<span class="absolute top-3 right-3 text-[9px] font-bold px-1.5 py-0.5 rounded border border-red-600 text-red-700 bg-red-50">NON-VEG</span>`;
    }
    
    card.innerHTML = `
      ${itemStyleTag}
      <div class="pr-8">
        <h4 class="font-semibold text-sm leading-snug line-clamp-2">${item.name}</h4>
      </div>
      <div class="flex items-center justify-between mt-auto">
        <span class="font-bold text-gray-800 text-base">₹${item.price.toFixed(2)}</span>
        <button class="bg-[#ECEFEF] text-[#3A4B43] hover:bg-[#5A6E65] hover:text-white w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    `;
    
    card.addEventListener("click", () => addToCart(item));
    container.appendChild(card);
  });
}

// Search Functionality
function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim();
  
  if (query === "") {
    // If empty search, restore active category
    if (currentCategoryName) {
      selectCategory(currentCategoryName);
    }
    return;
  }
  
  // De-select category sidebar styling
  document.querySelectorAll(".menu-category-btn").forEach(el => el.classList.remove("active"));
  
  // Search across all items in all categories
  let matches = [];
  menuData.categories.forEach(category => {
    category.items.forEach(item => {
      if (item.name.toLowerCase().includes(query)) {
        matches.push(item);
      }
    });
  });
  
  renderMenuItems(matches);
}

// Add Item to Active Table's Cart
function addToCart(item) {
  const state = getTableState(activeTable);
  
  // If the bill was printed, modifications constitute a new bill revision
  if (state.printed) {
    state.revision += 1;
    state.printed = false;
  }
  
  const existingItemIndex = state.cart.findIndex(i => i.id === item.id);
  if (existingItemIndex > -1) {
    state.cart[existingItemIndex].quantity += 1;
  } else {
    state.cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1
    });
  }
  
  saveTableState(activeTable, state);
  renderCart();
  updateBillStatusBadge();
}

// Increment Item Quantity
function incrementQuantity(itemId) {
  const state = getTableState(activeTable);
  const item = state.cart.find(i => i.id === itemId);
  if (!item) return;
  
  if (state.printed) {
    state.revision += 1;
    state.printed = false;
  }
  
  item.quantity += 1;
  
  saveTableState(activeTable, state);
  renderCart();
  updateBillStatusBadge();
}

// Decrement Item Quantity
function decrementQuantity(itemId) {
  const state = getTableState(activeTable);
  const itemIndex = state.cart.findIndex(i => i.id === itemId);
  if (itemIndex === -1) return;
  
  if (state.printed) {
    state.revision += 1;
    state.printed = false;
  }
  
  if (state.cart[itemIndex].quantity > 1) {
    state.cart[itemIndex].quantity -= 1;
  } else {
    state.cart.splice(itemIndex, 1);
  }
  
  saveTableState(activeTable, state);
  renderCart();
  updateBillStatusBadge();
}

// Remove Item from Cart completely
function removeItem(itemId) {
  const state = getTableState(activeTable);
  const itemIndex = state.cart.findIndex(i => i.id === itemId);
  if (itemIndex === -1) return;
  
  if (state.printed) {
    state.revision += 1;
    state.printed = false;
  }
  
  state.cart.splice(itemIndex, 1);
  
  saveTableState(activeTable, state);
  renderCart();
  updateBillStatusBadge();
}

// Render Active Table Cart
function renderCart() {
  const state = getTableState(activeTable);
  const container = document.getElementById("cart-items-container");
  container.innerHTML = "";
  
  // Calculate total quantities and update active table header badge
  const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById("active-table-item-count");
  if (badge) {
    if (totalQty > 0) {
      badge.textContent = `${totalQty} Item${totalQty > 1 ? 's' : ''}`;
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full py-10 text-center text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 stroke-current mb-2 opacity-60" fill="none" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <p class="text-xs font-semibold">Cart is empty for Table ${activeTable}</p>
        <p class="text-[10px] mt-0.5">Select dishes from the menu grid.</p>
      </div>
    `;
    
    // Disable action buttons
    document.getElementById("btn-print-bill").disabled = true;
    document.getElementById("btn-settle-close").disabled = true;
    document.getElementById("btn-clear-table").disabled = true;
    
    updateTotals(0);
    updateReceiptPreview();
    return;
  }
  
  // Enable action buttons
  document.getElementById("btn-print-bill").disabled = false;
  document.getElementById("btn-settle-close").disabled = false;
  document.getElementById("btn-clear-table").disabled = false;
  
  let subtotal = 0;
  
  state.cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    const row = document.createElement("div");
    row.className = "flex flex-col py-3 border-b border-gray-100 last:border-b-0 gap-2";
    row.innerHTML = `
      <div class="flex justify-between items-start">
        <div class="flex-1 pr-2">
          <h5 class="font-bold text-sm text-gray-800 leading-snug">${item.name}</h5>
          <span class="text-xs text-gray-400 font-medium">₹${item.price.toFixed(2)} each</span>
        </div>
        <div class="text-right whitespace-nowrap">
          <span class="font-extrabold text-sm text-gray-800">₹${itemTotal.toFixed(2)}</span>
        </div>
      </div>
      <div class="flex items-center justify-between">
        <!-- Quantity Adjustment Controls -->
        <div class="flex items-center border border-gray-200 rounded-lg bg-gray-50 p-0.5">
          <button onclick="decrementQuantity('${item.id}')" class="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-200 text-gray-700 font-bold transition-all text-xs select-none">-</button>
          <span class="w-7 text-center text-xs font-bold text-gray-800">${item.quantity}</span>
          <button onclick="incrementQuantity('${item.id}')" class="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-200 text-gray-700 font-bold transition-all text-xs select-none">+</button>
        </div>
        <!-- Trash Remove Button -->
        <button onclick="removeItem('${item.id}')" class="text-red-500 hover:text-red-700 hover:bg-red-50 py-1 px-2 rounded-lg transition-all flex items-center gap-1 text-[11px] font-bold border border-transparent hover:border-red-100" title="Remove item">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Remove</span>
        </button>
      </div>
    `;
    container.appendChild(row);
  });
  
  updateTotals(subtotal);
  updateReceiptPreview();
}

// Calculate and Render Totals
function updateTotals(subtotal) {
  const scPercent = menuData.restaurant.service_charge_percent;
  const taxPercent = menuData.restaurant.tax_percent;
  
  const serviceCharge = (subtotal * scPercent) / 100;
  const tax = (subtotal * taxPercent) / 100;
  const grandTotal = subtotal + serviceCharge + tax;
  
  document.getElementById("calc-subtotal").textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById("calc-service").textContent = `₹${serviceCharge.toFixed(2)} (2%)`;
  document.getElementById("calc-tax").textContent = `₹${tax.toFixed(2)} (5%)`;
  document.getElementById("calc-total").textContent = `₹${grandTotal.toFixed(2)}`;
}

// Update On-Screen Live Receipt Preview Container
function updateReceiptPreview() {
  const state = getTableState(activeTable);
  const preview = document.getElementById("live-receipt-preview");
  if (!preview) return;
  
  if (state.cart.length === 0) {
    preview.innerHTML = `
      <div class="text-center py-10 text-gray-400 font-mono text-[10px] leading-relaxed">
        [ NO ACTIVE ORDER ]<br><br>
        Select items from the<br>
        menu grid to populate<br>
        the receipt preview
      </div>
    `;
    return;
  }
  
  const timestamp = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  });
  
  preview.innerHTML = generateReceiptHtml(state, timestamp);
}

// Generate unified HTML for both live receipt preview and physical print layout
function generateReceiptHtml(state, timestamp) {
  const restaurantName = menuData.restaurant.name;
  const address = menuData.restaurant.address;
  const phone = menuData.restaurant.phone;
  const taxPercent = menuData.restaurant.tax_percent;
  const scPercent = menuData.restaurant.service_charge_percent;
  const billId = getBillId(state);
  
  let itemsHtml = "";
  let subtotal = 0;
  
  state.cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    itemsHtml += `
      <tr>
        <td colspan="3" style="font-weight: 700; padding-top: 4px;">${item.name}</td>
      </tr>
      <tr style="border-bottom: 1px dotted #E5E5E5;">
        <td style="padding-left: 4px; font-size: 10px; color: #444;">${item.quantity} x ₹${item.price.toFixed(2)}</td>
        <td></td>
        <td class="text-right" style="font-weight: bold;">₹${itemTotal.toFixed(2)}</td>
      </tr>
    `;
  });
  
  const serviceCharge = (subtotal * scPercent) / 100;
  const tax = (subtotal * taxPercent) / 100;
  const grandTotal = subtotal + serviceCharge + tax;
  
  return `
    <div class="receipt-header" style="text-align: center; margin-bottom: 8px;">
      <div class="receipt-title" style="font-size: 13px; font-weight: bold; text-transform: uppercase;">${restaurantName}</div>
      <div class="receipt-details" style="font-size: 9px; color: #333; margin-top: 2px;">
        ${address}<br>
        Phone: ${phone}
      </div>
    </div>
    
    <div class="receipt-divider" style="border-top: 1px dashed #000; margin: 6px 0;"></div>
    
    <table style="width: 100%; font-size: 9px; line-height: 1.4; font-family: monospace;">
      <tr>
        <td><strong>Date:</strong> ${timestamp}</td>
        <td class="text-right"><strong>Bill:</strong> ${billId}</td>
      </tr>
      <tr>
        <td><strong>Table:</strong> Table ${activeTable}</td>
        <td class="text-right"><strong>Type:</strong> ${state.revision > 0 ? 'REVISED' : 'ORIGINAL'}</td>
      </tr>
    </table>
    
    <div class="receipt-divider" style="border-top: 1px dashed #000; margin: 6px 0;"></div>
    
    <table class="receipt-table" style="width: 100%; font-size: 10px; border-collapse: collapse; font-family: monospace;">
      <thead>
        <tr style="border-bottom: 1px dashed #000;">
          <th style="text-align: left; padding: 2px 0; font-size: 9px;">Item</th>
          <th></th>
          <th style="text-align: right; padding: 2px 0; font-size: 9px;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHtml}
      </tbody>
    </table>
    
    <div class="receipt-divider" style="border-top: 1px dashed #000; margin: 6px 0;"></div>
    
    <table class="receipt-summary" style="width: 100%; font-size: 10px; font-family: monospace; line-height: 1.4;">
      <tr>
        <td>Subtotal</td>
        <td class="text-right">₹${subtotal.toFixed(2)}</td>
      </tr>
      <tr>
        <td>Service Charge (2%)</td>
        <td class="text-right">₹${serviceCharge.toFixed(2)}</td>
      </tr>
      <tr>
        <td>GST / Tax (5%)</td>
        <td class="text-right">₹${tax.toFixed(2)}</td>
      </tr>
      <tr class="total-row" style="font-weight: bold; border-top: 1px dashed #000; border-bottom: 1px dashed #000; font-size: 11px;">
        <td style="padding: 3px 0;">GRAND TOTAL</td>
        <td class="text-right" style="padding: 3px 0; font-size: 12px;">₹${grandTotal.toFixed(2)}</td>
      </tr>
    </table>
    
    <div class="receipt-footer" style="text-align: center; margin-top: 12px; font-size: 9px; line-height: 1.3;">
      <p style="margin: 1px 0;">Thank you for dining with us!</p>
      <p style="margin: 1px 0;">Please visit again.</p>
      <p style="font-size: 8px; color: #666; margin-top: 6px;">Powered by BiteBill POS MVP</p>
    </div>
  `;
}

// Clear Active Table
function clearActiveTable() {
  if (confirm(`Are you sure you want to clear the active order and reset Table ${activeTable}?`)) {
    const freshState = {
      cart: [],
      printed: false,
      revision: 0
    };
    saveTableState(activeTable, freshState);
    renderCart();
    updateBillStatusBadge();
  }
}

// Settle and Close Table session
function settleAndCloseActiveTable() {
  const state = getTableState(activeTable);
  if (state.cart.length === 0) return;
  
  if (confirm(`Process payment and settle Table ${activeTable}? This will finalize and archive the bill.`)) {
    // If not printed, print receipt first as part of settlement
    if (!state.printed) {
      triggerPrint(false); // print without re-prompting
    }
    
    // Clear Table Session Storage
    const freshState = {
      cart: [],
      printed: false,
      revision: 0
    };
    saveTableState(activeTable, freshState);
    renderCart();
    updateBillStatusBadge();
    
    alert(`Table ${activeTable} settled successfully. Order session is closed.`);
  }
}

// Populate Thermal Receipt and Trigger System Print Dialog
function triggerPrint(shouldAlert = true) {
  const state = getTableState(activeTable);
  if (state.cart.length === 0) return;
  
  const timestamp = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  });
  
  // Populate the hidden #thermal-receipt container with unified builder HTML
  const receiptContainer = document.getElementById("thermal-receipt");
  if (receiptContainer) {
    receiptContainer.innerHTML = generateReceiptHtml(state, timestamp);
  }
  
  // Set table state to printed
  state.printed = true;
  saveTableState(activeTable, state);
  
  // Update screen view status
  renderCart();
  updateBillStatusBadge();
  
  // Trigger system print dialogue
  setTimeout(() => {
    window.print();
  }, 100);
}

