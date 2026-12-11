typescript
const revenue = 1500000;
const growthRate = 0.15;

if (revenue > 1000000 && growthRate > 0.2) {
    console.log("EXPAND");
} else if (revenue > 1000000 && growthRate <= 0.2) {
    console.log("HOLD");
} else {
    console.log("WAIT");
}