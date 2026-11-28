const params = new URLSearchParams(window.location.search);

// Count this review (runs once each time review.html loads).
let count = 0;
try {
  count = Number(localStorage.getItem("reviewCount")) || 0;
  count += 1;
  localStorage.setItem("reviewCount", String(count));
} catch (error) {
  console.error("localStorage is not available:", error);
}
document.querySelector("#count").textContent = count || "—";

const product = products.find((item) => item.id === params.get("product"));
const rating = Number(params.get("rating")) || 0;
const features = params.getAll("features");
const text = params.get("review");
const user = params.get("username");

const fill = (id, value) => {
  document.querySelector(id).textContent = value;
};

fill("#r-product", product ? product.name : "Unknown product");
fill("#r-rating", rating ? `${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating} of 5)` : "No rating");
fill("#r-date", params.get("installdate") || "Not provided");
fill("#r-features", features.length ? features.join(", ") : "None selected");
fill("#r-text", text && text.trim() ? text : "No written review.");
fill("#r-user", user && user.trim() ? user : "Anonymous");
