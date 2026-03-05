const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8").trim().split("\n");

function isSafe(report) {
  const nums = report.split(" ").map(Number);

  let increasing = true;
  let decreasing = true;

  for (let i = 1; i < nums.length; i++) {
    const diff = nums[i] - nums[i - 1];

    if (diff <= 0 || diff > 3) increasing = false;
    if (diff >= 0 || diff < -3) decreasing = false;
  }

  return increasing || decreasing;
}

let safeCount = 0;

for (const report of input) {
  if (isSafe(report)) safeCount++;
}

console.log(safeCount);