let isseatavailable = prompt("Is there a seat available on the bus? (yes/no)").toLowerCase();
console.log("Seat availability response:", isseatavailable);
if (isseatavailable === "yes") {
    let age = parseInt(prompt("Please enter your age:"));
    console.log("Age entered:", age);
    if (age >= 65) {
        let aadar=prompt("do you have aadar");
        console.log("Aadar response:", aadar);
        if(aadar==="yes"){
            alert("You are eligible for a free bus ride.");
        }
    }
} else {
    alert("No free bus ride available as no seat is available.");
}
