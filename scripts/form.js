const select = document.querySelector("#product");

products.forEach((product) => {
  const option = document.createElement("option");
  option.value = product.id;
  option.textContent = product.name;
  select.appendChild(option);
});

// The installation date cannot be in the future.
const today = new Date();
const local = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
document.querySelector("#installdate").max = local.toISOString().split("T")[0];
