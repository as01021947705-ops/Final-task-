// 1) زر "مرحبًا بك": يعرض رسالة ترحيبية داخل الصفحة
function sayHello() {
  document.getElementById("welcomeMsg").innerHTML =
    '<p class="welcome-text">مرحبًا بك في صفحة البحث عن CSS. نتمنى لك قراءة مفيدة.</p>';
}

// 2) زر تغيير لون خلفية الصفحة (تبديل بين لونين)
function changeColor() {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "rgb(255, 251, 230)" ? "#f3f4f6" : "#fffbe6";
}
