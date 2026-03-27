function checkDailyLimit() {
    const today = new Date().toDateString(); // e.g., "Mon Mar 27 2026"
    const data = JSON.parse(localStorage.getItem("giftBoxUsage") || "{}");

    if (data.date === today && data.count >= 5) {
        return false; // Limit reached
    }
    return true; // Can play
}

function incrementDailyCount() {
    const today = new Date().toDateString();
    let data = JSON.parse(localStorage.getItem("giftBoxUsage") || "{}");

    if (data.date === today) {
        data.count += 1;
    } else {
        data = { date: today, count: 1 }; // reset for new day
    }

    localStorage.setItem("giftBoxUsage", JSON.stringify(data));
}