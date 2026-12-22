const lampSide = document.querySelector('.lamp-side');
const lampButton = document.getElementById('lampButton');
const lampStage = document.getElementById('lampStage');
function toggleLamp(){
  const on = lampSide.classList.toggle('on');
  lampButton.innerHTML = on ? '<span>💡</span> Вимкнути лампу' : '<span>💡</span> Увімкнути лампу';
}
lampButton.addEventListener('click', toggleLamp);
lampStage.addEventListener('click', toggleLamp);

document.getElementById('themeToggle').addEventListener('click',()=>{
  document.body.classList.toggle('light');
});

document.getElementById('loginForm').addEventListener('submit',(e)=>{
  e.preventDefault();
  const name = document.getElementById('username').value.trim();
  document.getElementById('success').textContent = `Вітаємо, ${name}! Ти успішно увійшов у систему.`;
});
