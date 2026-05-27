function getNumbers() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    return null;
  }

  return { num1, num2 };
}

function showResult(text, isError) {
  const result = document.getElementById("result");
  result.textContent = text;

  if (isError) {
    result.classList.add("error");
  } else {
    result.classList.remove("error");
  }
}


document.getElementById("addBtn").onclick = function () {
  const nums = getNumbers();
  if (!nums) return showResult("Enter both numbers first", true);

  showResult(`${nums.num1} + ${nums.num2} = ${nums.num1 + nums.num2}`, false);
};

document.getElementById("subBtn").onclick = function () {
  const nums = getNumbers();
  if (!nums) return showResult("Enter both numbers first", true);

  showResult(`${nums.num1} − ${nums.num2} = ${nums.num1 - nums.num2}`, false);
};

document.getElementById("mulBtn").onclick = function () {
  const nums = getNumbers();
  if (!nums) return showResult("Enter both numbers first", true);

  showResult(`${nums.num1} × ${nums.num2} = ${nums.num1 * nums.num2}`, false);
};

document.getElementById("divBtn").onclick = function () {
  const nums = getNumbers();
  if (!nums) return showResult("Enter both numbers first", true);

  if (nums.num2 === 0) {
    return showResult("Cannot divide by zero", true);
  }

  const result = (nums.num1 / nums.num2).toFixed(2);
  showResult(`${nums.num1} ÷ ${nums.num2} = ${result}`, false);
};