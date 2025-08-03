// ✅ تفعيل الوضع الليلي عند تحميل الصفحة
window.onload = function () {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
}

  // عرض التقدم إذا كانت الصفحة تحتوي على قائمة الدروس
  if (typeof checkProgress === "function") {
    checkProgress();
}
};

// ✅ تبديل الوضع الليلي
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark? "dark": "light");
}

// ✅ حفظ تقدم المستخدم في درس معين
function markLessonComplete(lessonId) {
  localStorage.setItem(lessonId, "completed");
  alert("✅ تم حفظ تقدمك في هذا الدرس");
}

// ✅ عرض حالة الدروس في صفحة التقدم
function checkProgress() {
  const lessons = [
    { id: "lesson1", name: "المتغيرات (بايثون)"},
    { id: "lesson2", name: "الجمل الشرطية (بايثون)"},
    { id: "lesson3", name: "الحلقات (بايثون)"},
    { id: "lesson4", name: "الدوال (بايثون)"},
    { id: "lesson1_csharp", name: "المتغيرات (C#)"},
    { id: "lesson2_csharp", name: "الجمل الشرطية (C#)"}
  ];

  const container = document.getElementById("progressList");
  if (!container) return;

  lessons.forEach(lesson => {
    const status = localStorage.getItem(lesson.id);
    const item = document.createElement("li");
    item.textContent = `${lesson.name}: ${status === "completed"? "✅ مكتمل": "❌ غير مكتمل"}`;
    container.appendChild(item);
});
}

// ✅ تفعيل الاختبارات التفاعلية
function setupQuiz(formId, correctAnswer, resultId) {
  const form = document.getElementById(formId);
  const result = document.getElementById(resultId);

  if (!form ||!result) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const answer = form.querySelector('input[name="answer"]:checked');
    if (!answer) {
      result.textContent = "يرجى اختيار إجابة.";
      return;
}
    result.textContent =
      answer.value === correctAnswer
? "✅ إجابة صحيحة!"
: "❌ إجابة خاطئة. حاول مرة أخرى.";
});
}