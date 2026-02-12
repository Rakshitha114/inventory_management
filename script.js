const API ="https://crudcrud.com/api/0f4c0b101c884a34bfe9e21864962485/inventory";

const form = document.getElementById("inventory-form");
const list = document.getElementById("item-list");


// ================= LOAD EXISTING =================
window.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await axios.get(API);
    res.data.forEach(showItem);

    // If empty, add some default demo items once
    if (res.data.length === 0) {
      addDefaultItems();
    }
  } catch (err) {
    console.log(err);
  }
});


// ================= ADD NEW =================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const item = {
    name: document.getElementById("name").value,
    price: document.getElementById("price").value,
    quantity: document.getElementById("quantity").value
  };

  try {
    const res = await axios.post(API, item);
    showItem(res.data);
    form.reset();
  } catch (err) {
    console.log(err);
  }
});


// ================= SHOW =================
function showItem(item) {
  const li = document.createElement("li");
  li.textContent = `${item.name} | ₹${item.price} | Qty: ${item.quantity}`;

  const actions = document.createElement("div");
  actions.className = "actions";

  // DELETE
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = async () => {
    await axios.delete(`${API}/${item._id}`);
    li.remove();
  };

  // EDIT
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = async () => {
    document.getElementById("name").value = item.name;
    document.getElementById("price").value = item.price;
    document.getElementById("quantity").value = item.quantity;

    await axios.delete(`${API}/${item._id}`);
    li.remove();
  };

  actions.appendChild(editBtn);
  actions.appendChild(delBtn);
  li.appendChild(actions);
  list.appendChild(li);
}


// ================= DEFAULT ITEMS =================
async function addDefaultItems() {
  const demo = [
    { name: "Laptop", price: 55000, quantity: 5 },
    { name: "Mouse", price: 500, quantity: 20 },
    { name: "Keyboard", price: 1500, quantity: 10 },
    { name: "Monitor", price: 12000, quantity: 7 }
  ];

  for (let item of demo) {
    const res = await axios.post(API, item);
    showItem(res.data);
  }
}
