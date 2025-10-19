const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button');
    let currentInput = '';

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const value = button.textContent;

        if(button.classList.contains('clear')){
          currentInput = '';
          display.textContent = '0';
          return;
        }

        if(button.classList.contains('equal')){
          try {
            display.textContent = eval(currentInput);
            currentInput = display.textContent;
          } catch {
            display.textContent = 'Error';
            currentInput = '';
          }
          return;
        }

        currentInput += value;
        display.textContent = currentInput;
      });
    });

    // Dark/Light Mode Toggle
    
    const toggleButton = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

// Load saved theme
if(localStorage.getItem('theme') === 'dark'){
  document.body.classList.add('dark-mode');
  themeIcon.src = 'assets/img/sun.png';
}

toggleButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeIcon.src = isDark ? 'assets/img/sun.png' : 'assets/img/moon.png';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
