function calculateTotal() {
    let price = Number(document.getElementById("product").value);
    let qty = Number(document.getElementById("quantity").value);
    let total = price * qty;
    document.getElementById("result").textContent = "Total: UGX " + total.toLocaleString();

    let msg = document.getElementById("deliveryMsg");
    if (total >= 20,000) {
        msg.textContent = "Great! You qualify for FREE delivery in Mpigi.";
    }else if (total >= 10,000) {
        msg.textContent = "You qualify for discounted delivery - at only UGX 1,000.";
    }else {
        msg.textContent = "Delivery is UGX 2,000. Purchase more to get free delivery.";
    }
}
function showAnswer(id) {
    let answer = document.getElementById(id);
    if (answer.classList.contains("hidden")) {
        answer.classList.remove("hidden");
    }else {
        answer.classList.add("hidden");
    }
}
