const PASSWORDS = {
  bigdata: 'BigData_Ister',
  csoftware: 'CSoftware_Ister',
  ml: 'ML_Ister'
};

function checkAuth(course, loginPath) {
  if (sessionStorage.getItem('auth_' + course) !== 'true') {
    window.location.href = loginPath || '../login.html';
  }
}

function login(course, inputPwd, homePath) {
  if (inputPwd === PASSWORDS[course]) {
    sessionStorage.setItem('auth_' + course, 'true');
    window.location.href = homePath || 'home.html';
  } else {
    const errEl = document.getElementById('login-error');
    if (errEl) {
      errEl.style.display = 'block';
      errEl.textContent = 'Contraseña incorrecta. Intente nuevamente.';
    }
  }
}

function logout(course, loginPath) {
  sessionStorage.removeItem('auth_' + course);
  window.location.href = loginPath || 'login.html';
}
