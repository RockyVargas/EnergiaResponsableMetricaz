// 🔑 Importar la instancia 'auth' (El Modelo)
import { auth } from '../Modelo/firebase-init.js'; 
import { getRecentRecordsFromFirebase } from '../Modelo/firebase-data.js'; // 👈 CAMBIO AQUÍ
// --- FUNCIÓN DE NOTIFICACIÓN PERSONALIZADA ---
export function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    if (!container) return console.error('Contenedor de notificaciones no encontrado.');

    const alertElement = document.createElement('div');
    alertElement.classList.add('custom-alert', `alert-${type}`);
    alertElement.textContent = message;

    container.appendChild(alertElement);

    // 1. Mostrar la alerta con animación
    setTimeout(() => {
        alertElement.classList.add('show');
    }, 10); // Pequeño retraso para la animación

    // 2. Ocultar y eliminar la alerta después de 4 segundos
    setTimeout(() => {
        alertElement.classList.remove('show');
        // Esperar a que termine la animación de salida antes de eliminar del DOM
        alertElement.addEventListener('transitionend', () => {
            alertElement.remove();
        });
    }, 4000);
}

// ----------------------------------------------------------------------
// --- 1. FUNCIÓN DE LOGIN (ALERTAS REEMPLAZADAS) ---
export function loginController(e) {
    e.preventDefault(); 
    
    // Obtener datos de la Vista (HTML)
    const email = document.getElementById('email').value;
    const password = document.getElementById('password-input').value; 
    
    // Llamada al Modelo (Firebase Auth)
    auth.signInWithEmailAndPassword(email, password)
        .then(() => {
            // Éxito
            showNotification('Acceso concedido. ¡Redirigiendo!', 'success');
            
            setTimeout(() => {
                window.location.href = '../Dashboard/dashboard.html'; 
            }, 1000); 
        })
        .catch((error) => {
            console.error(error);
            
            let errorMessage = "Ocurrió un error desconocido. Inténtalo más tarde.";
            
            // 🔑 Lógica para interceptar y simplificar el error
            // Error codes de Firebase comunes:
            switch (error.code) {
                case 'auth/user-not-found': // Usuario no existe
                case 'auth/wrong-password': // Contraseña incorrecta
                case 'auth/invalid-credential': // Credenciales inválidas (nuevo código)
                    // Para seguridad, siempre mostramos el mismo mensaje
                    errorMessage = "Correo o contraseña incorrectos.";
                    break;
                case 'auth/invalid-email':
                    errorMessage = "El formato del correo electrónico es inválido.";
                    break;
                case 'auth/user-disabled':
                    errorMessage = "Tu cuenta ha sido deshabilitada.";
                    break;
                default:
                    // Si es cualquier otro error, mostramos el mensaje por defecto
                    errorMessage = "Error de Acceso. Por favor, verifica tu conexión.";
            }

            // Mostrar la notificación con el mensaje amigable
            showNotification(errorMessage, 'error'); 
        });
}


// ----------------------------------------------------------------------
// --- 2. FUNCIÓN DE REGISTRO (ALERTAS REEMPLAZADAS) ---
export function registerController(e) {
    e.preventDefault(); 
    
    // Obtener datos de la Vista (HTML)
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value; 
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (password !== confirmPassword) {
        // 🔑 REEMPLAZO DE alert()
        return showNotification("Error: Las contraseñas no coinciden.", 'error');
    }

    // Llamada al Modelo (Firebase Auth)
    auth.createUserWithEmailAndPassword(email, password)
        .then(() => {
            // 🔑 REEMPLAZO DE alert()
            showNotification(`Cuenta creada exitosamente. Por favor, inicia sesión.`, 'success');
            
            // Redirigir después de un breve retraso para ver la notificación
            setTimeout(() => {
                window.location.href = 'login.html'; 
            }, 1000);
        })
        .catch((error) => {
            console.error(error);
            // 🔑 REEMPLAZO DE alert()
            showNotification(`Error de Registro: ${error.message}`, 'error'); 
        });
}

// ----------------------------------------------------------------------
// --- 3. FUNCIÓN PARA RESTABLECER CONTRASEÑA (ALERTAS REEMPLAZADAS) ---
export function sendPasswordReset(e) {
    e.preventDefault(); 
    
    // Obtener el correo del input con ID 'email'
    const email = document.getElementById('email').value;
    
    // Llamada al Modelo (Firebase Auth)
    auth.sendPasswordResetEmail(email)
        .then(() => {
            // 🔑 REEMPLAZO DE alert()
            showNotification('¡Enlace enviado! Revisa tu correo electrónico para restablecer tu contraseña. Serás redirigido.', 'info');
            
            // Redirigir al login después de un breve retraso para que el usuario lea el mensaje
            setTimeout(() => {
                window.location.href = 'login.html'; 
            }, 1500); 
            
        })
        .catch((error) => {
            console.error(error);
            // 🔑 REEMPLAZO DE alert()
            showNotification('Ocurrió un error. Por favor, verifica la dirección de correo.', 'error'); 
        });
}

// ----------------------------------------------------------------------
// --- 4. FUNCIÓN VISUAL (togglePassword) ---
export function togglePassword(event) { 
    const toggleIcon = event.currentTarget; 
    const passwordInput = toggleIcon.previousElementSibling;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = 'visibility'; 
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = 'visibility_off'; 
    }
}
