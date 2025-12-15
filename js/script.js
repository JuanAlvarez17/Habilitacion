document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// Función de inicialización
function initApp() {

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

// Manejo de login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Validar
    if (username && password) {
        // Guardar información del usuario
        const userInitial = username.charAt(0).toUpperCase();
        document.getElementById('userAvatar').textContent = userInitial;
        document.getElementById('userName').textContent = username;

        // Animar transición
        const loginPage = document.getElementById('loginPage');
        const dashboardPage = document.getElementById('dashboardPage');
        
        loginPage.style.opacity = '0';
        loginPage.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            loginPage.style.display = 'none';
            dashboardPage.classList.add('active');
            dashboardPage.style.opacity = '0';
            
            setTimeout(() => {
                dashboardPage.style.opacity = '1';
            }, 50);
        }, 300);
    } else {
        alert('Por favor, complete todos los campos');
    }
}

// Mostrar página específica del menú
function showPage(pageId) {
    // Ocultar menú principal
    const mainMenu = document.getElementById('mainMenu');
    mainMenu.style.display = 'none';
    
    // Ocultar todas las páginas
    const contentPages = document.querySelectorAll('.content-page');
    contentPages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar la página seleccionada
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        
        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Volver al menú principal
function showMainMenu() {
    // Ocultar todas las páginas de contenido
    const contentPages = document.querySelectorAll('.content-page');
    contentPages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar menú principal con animación
    const mainMenu = document.getElementById('mainMenu');
    mainMenu.style.display = 'block';
    mainMenu.style.opacity = '0';
    
    setTimeout(() => {
        mainMenu.style.opacity = '1';
    }, 50);    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function logout() {
    
    if (confirm('¿Estás seguro que deseas cerrar sesión?')) {
        const dashboardPage = document.getElementById('dashboardPage');
        const loginPage = document.getElementById('loginPage');
        
        dashboardPage.style.opacity = '0';
        
        setTimeout(() => {
            dashboardPage.classList.remove('active');
            loginPage.style.display = 'flex';
            loginPage.style.opacity = '0';
            
            setTimeout(() => {
                loginPage.style.opacity = '1';
                loginPage.style.transform = 'scale(1)';
            }, 50);
            
            document.getElementById('loginForm').reset();
            showMainMenu();
        }, 300);
    }
}

//Transiciones
document.addEventListener('DOMContentLoaded', function() {
    // Estilos de elementos
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    const mainMenu = document.getElementById('mainMenu');
    
    if (loginPage) {
        loginPage.style.transition = 'all 0.3s ease';
    }
    
    if (dashboardPage) {
        dashboardPage.style.transition = 'opacity 0.3s ease';
    }
    
    if (mainMenu) {
        mainMenu.style.transition = 'opacity 0.3s ease';
    }
});