// ===== COUNTER ANIMATION FUNCTION =====
function counter(id, target, speed) {
  let count = 0;

  let timer = setInterval(() => {
    count++;
    document.getElementById(id).innerText = count;

    if (count >= target) {
      clearInterval(timer);
    }
  }, speed);
}

// ===== SCHOOL DATA COUNTERS =====
counter("students", 300, 10);   // 300 students
counter("teachers", 10, 200);    // 10 teachers
counter("classes", 11, 150);     // KG to 10 (11 classes)

// ===== WELCOME ALERT =====
window.onload = function () {
  alert("Welcome to Green National Model High School Adilpur");
};