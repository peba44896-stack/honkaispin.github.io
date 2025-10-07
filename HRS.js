function calculate() {
  let jade = parseInt(document.getElementById("jade").value) || 0;
  let ticket = parseInt(document.getElementById("ticket").value) || 0;
  let currentPity = parseInt(document.getElementById("currentPity").value) || 0;
  let rateStatus = document.getElementById("rateStatus").value;

  
  let rollsFromJade = Math.floor(jade / 160);
  let totalRolls = rollsFromJade + ticket;

  
  let pityLimit = 90;
  let rollsToGuarantee = Math.max(pityLimit - currentPity, 0);

  
  let chance = 0.006; 
  for (let i = currentPity + 1; i <= currentPity + totalRolls; i++) {
    if (i >= 75 && i <= pityLimit) {
      
      chance += 0.06; 
    }
    if (i >= pityLimit) {
      chance = 1.0; 
      break;
    }
  }
  chance = Math.min(chance, 1.0);

  
  let finalChance;
  if (rateStatus === "50") {
    finalChance = chance * 0.5; 
  } else {
    finalChance = chance; 
  }
  document.getElementById("result").innerHTML = `
    ✨ คุณสามารถสุ่มได้ทั้งหมด 
    <span style="color:#e94560">${totalRolls}</span> ครั้ง <br>
    🎯 ตอนนี้คุณอยู่ที่ Pity: 
    <span style="color:#4cd137">${currentPity}</span> / ${pityLimit} <br>
    🕒 เหลืออีก 
    <span style="color:#fbc531">${rollsToGuarantee}</span> ครั้ง ถึงการันตี 5★ <br>
    ⭐ โอกาสออก 5★ ในการสุ่มครั้งถัดไป: 
    <span style="color:#00a8ff">${(chance * 100).toFixed(2)}%</span> <br>
    🎲 โอกาสได้ตัว Limited (ตามสถานะเรท): 
    <span style="color:#9c88ff">${(finalChance * 100).toFixed(2)}%</span>
  `;
}





