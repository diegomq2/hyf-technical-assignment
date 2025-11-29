// 1) Inputs
let sleep = 65; // Introduced manually from Oura (health tracking device)
let readiness = 75; // Introduced manually from Oura (health tracking device)
let mood = 50; // This is my mood on the given day
let lunarPhase = "Waxing Moon"; // "New Moon" | "Waxing Moon" | "Full Moon" | "Waning Moon"
let energyPhase = "";

// 2) Cálculo base
let base = (sleep + readiness + mood) / 3;
let tax = 100 - base; // Recovery Tax (RT) tracks my personal recovery cycle
let recommendation = ""; // Based on RT + lunar phase

// 3) Core: Here I set the training phase-progress based on the moon's 29 days cycle
if (tax >= 35) {
  energyPhase = "Recovery";
} else if (tax >= 25) {
  energyPhase = "Stable";
} else {
  energyPhase = "Push-light";
}

// 4. Lunar override: This to ensure I always rest during New Moon (usually there's fatigue on those days)
if (lunarPhase === "New Moon") {
  // New Moon is always a recovery day, even if the numbers look good.
  energyPhase = "Recovery";
}

//5. Switch recomendations: This part shows recommendations based on lunar phase which coincides with my recovery cycle
switch (lunarPhase) {
  case "New Moon":
    recommendation = "RESET phase, prioritize rest regardless of metrics";
    break;
  case "Waxing Moon":
    if (energyPhase === "Push-light")
      recommendation = "⭐ Progression window! here is where I can add weight.";
    //
    else
      recommendation =
        "Hold on, rest: body's ready, numbers are lagging. Trust the process, you're on track.";
    break;
  case "Full Moon":
    recommendation = "Consolidate. express strength, but NO new weight.";
    break;
  case "Waning Moon":
    if (energyPhase === "Push-light")
      recommendation =
        "HOLD: maintain structure, but don't chase intensity or progress. Crash phase active.";
    else {
      recommendation =
        "HOLD: maintain structure through the valley. This is temporary, you're rebuilding.";
    }
    break;
}

// 6) Monitoring loop - This detects unusual straing during progressing window which usually occurs in Waxing Moon
if (lunarPhase === "Waxing Moon" && tax >= 35) {
  for (let day = 1; day <= 3; day++) {
    console.log("monitoring recovery..." + "Day:" + day);
    console.log("Your RT is too high:" + tax);

    if (tax > 35) {
      console.log("Full reset required");
    } else {
      console.log("Recovery Regained, progression can continue");
    }
  }
}

// 7) Output
console.log("Recovery Tax:", tax);
console.log("Energy Phase:", energyPhase);
console.log("Lunar Guidance:", recommendation);
