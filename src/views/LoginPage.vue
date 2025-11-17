<template>
  <div class="login-page">
    <div class="login-container">
      <!-- Left Side - Branding -->
      <div class="login-brand">
        <div class="brand-content">
          <div class="logo-circle">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
              <circle cx="7" cy="17" r="2"/>
              <circle cx="17" cy="17" r="2"/>
            </svg>
          </div>
          <h1 class="brand-title">Auto-École</h1>
          <p class="brand-subtitle">Plateforme de gestion complète</p>
          <div class="brand-features">
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span>Gestion des élèves</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span>Cours interactifs</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span>Quiz et examens</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side - Login Form -->
      <div class="login-form-section">
        <div class="login-form-container">
          <h2 class="form-title">Connexion</h2>
          <p class="form-subtitle">Accédez à votre tableau de bord</p>

          <!-- Alert Messages -->
          <transition name="slide-fade">
            <div v-if="error" class="alert alert-error">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span>{{ errMsg }}</span>
              <button @click="error = false" class="alert-close">×</button>
            </div>
          </transition>

          <transition name="slide-fade">
            <div v-if="success" class="alert alert-success">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <span>{{ successMsg }}</span>
            </div>
          </transition>

          <!-- Email/Password Form -->
          <form @submit.prevent="loginWithEmail" class="login-form">
            <div class="form-group">
              <label for="email" class="form-label">Adresse email</label>
              <div class="input-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <input
                  id="email"
                  v-model="email"
                  type="email"
                  placeholder="exemple@email.com"
                  class="form-input"
                  :class="{ 'input-error': emailError }"
                  @blur="validateEmail"
                  required
                />
              </div>
              <span v-if="emailError" class="error-message">{{ emailError }}</span>
            </div>

            <div class="form-group">
              <label for="password" class="form-label">Mot de passe</label>
              <div class="input-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input
                  id="password"
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="••••••••"
                  class="form-input"
                  :class="{ 'input-error': passwordError }"
                  @blur="validatePassword"
                  required
                />
                <button type="button" @click="showPassword = !showPassword" class="password-toggle">
                  <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
              <span v-if="passwordError" class="error-message">{{ passwordError }}</span>
            </div>

            <div class="form-options">
              <label class="checkbox-label">
                <input type="checkbox" v-model="rememberMe" />
                <span>Se souvenir de moi</span>
              </label>
              <a href="#" class="forgot-password" @click.prevent="forgotPassword">Mot de passe oublié ?</a>
            </div>

            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="!loading">Se connecter</span>
              <span v-else class="loading-spinner"></span>
            </button>
          </form>

          <!-- Divider -->
          <div class="divider">
            <span>ou continuer avec</span>
          </div>

          <!-- Google Login -->
          <button type="button" class="btn btn-google" @click="loginWithGoogle" :disabled="loading">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Google</span>
          </button>

          <!-- Register Link -->
          <p class="register-link">
            Pas encore de compte ? <a href="#" @click.prevent="goToRegister">S'inscrire</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  getAuth,
  signOut,
} from "firebase/auth";
import axios from "axios";

export default {
  name: "LoginPage",

  data() {
    return {
      // Form fields
      email: "",
      password: "",
      showPassword: false,
      rememberMe: false,

      // Validation
      emailError: "",
      passwordError: "",

      // State
      loading: false,
      error: false,
      errMsg: "",
      success: false,
      successMsg: "",

      // User
      user: null,

      // Config
      path: "https://autoecole.mojay.pro",
      auth: null
    };
  },

  mounted() {
    this.auth = getAuth();
    this.checkExistingSession();
  },

  methods: {
    // Validation methods
    validateEmail() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!this.email) {
        this.emailError = "L'email est requis";
        return false;
      } else if (!emailRegex.test(this.email)) {
        this.emailError = "Veuillez entrer un email valide";
        return false;
      }
      this.emailError = "";
      return true;
    },

    validatePassword() {
      if (!this.password) {
        this.passwordError = "Le mot de passe est requis";
        return false;
      } else if (this.password.length < 6) {
        this.passwordError = "Le mot de passe doit contenir au moins 6 caractères";
        return false;
      }
      this.passwordError = "";
      return true;
    },

    // Check existing session
    checkExistingSession() {
      if (localStorage.getItem("token")) {
        this.$router.push('/dashboard');
      }
    },

    // Email/Password Login
    async loginWithEmail() {
      // Reset errors
      this.error = false;
      this.success = false;

      // Validate form
      const emailValid = this.validateEmail();
      const passwordValid = this.validatePassword();

      if (!emailValid || !passwordValid) {
        return;
      }

      this.loading = true;

      try {
        // Sign in with Firebase
        const result = await signInWithEmailAndPassword(this.auth, this.email, this.password);
        this.user = result.user;

        // Send user to backend
        await this.sendUser(this.user);

      } catch (err) {
        this.loading = false;
        this.error = true;

        // Handle Firebase errors
        switch (err.code) {
          case 'auth/user-not-found':
            this.errMsg = "Aucun compte trouvé avec cet email";
            break;
          case 'auth/wrong-password':
            this.errMsg = "Mot de passe incorrect";
            break;
          case 'auth/invalid-email':
            this.errMsg = "Email invalide";
            break;
          case 'auth/user-disabled':
            this.errMsg = "Ce compte a été désactivé";
            break;
          case 'auth/too-many-requests':
            this.errMsg = "Trop de tentatives. Veuillez réessayer plus tard";
            break;
          default:
            this.errMsg = "Erreur de connexion. Veuillez réessayer";
        }
      }
    },

    // Google Login
    async loginWithGoogle() {
      this.loading = true;
      this.error = false;
      this.success = false;

      try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(this.auth, provider);
        this.user = result.user;
        await this.sendUser(this.user);
      } catch (err) {
        this.loading = false;
        this.error = true;

        if (err.code === 'auth/popup-closed-by-user') {
          this.errMsg = "Connexion annulée";
        } else if (err.code === 'auth/popup-blocked') {
          this.errMsg = "Popup bloquée. Veuillez autoriser les popups pour ce site";
        } else {
          this.errMsg = "Erreur de connexion avec Google";
        }
      }
    },

    // Send user to backend
    async sendUser(user) {
      try {
        const res = await axios.post(`${this.path}/check/user`, {
          user: user,
        });

        localStorage.setItem("token", res.data.token);
        axios.defaults.headers.common["Authorization"] = localStorage.token;

        // Remember me functionality
        if (this.rememberMe) {
          localStorage.setItem("rememberMe", "true");
          localStorage.setItem("userEmail", this.email);
        }

        this.success = true;
        this.successMsg = "Connexion réussie !";

        setTimeout(() => {
          this.$router.push('/dashboard');
        }, 1000);

      } catch (error) {
        this.loading = false;
        this.error = true;

        if (error.response) {
          if (error.response.status === 401) {
            this.errMsg = error.response.data.message || "Non autorisé";
          } else if (error.response.status === 403) {
            this.errMsg = "Accès refusé. Vous n'avez pas les permissions nécessaires";
          } else {
            this.errMsg = "Erreur serveur. Veuillez réessayer";
          }
        } else {
          this.errMsg = "Erreur de connexion au serveur";
        }
      }
    },

    // Forgot password
    async forgotPassword() {
      if (!this.email) {
        this.error = true;
        this.errMsg = "Veuillez entrer votre email";
        return;
      }

      if (!this.validateEmail()) {
        return;
      }

      try {
        await sendPasswordResetEmail(this.auth, this.email);
        this.success = true;
        this.successMsg = "Email de réinitialisation envoyé !";
      } catch (err) {
        this.error = true;

        switch (err.code) {
          case 'auth/user-not-found':
            this.errMsg = "Aucun compte trouvé avec cet email";
            break;
          default:
            this.errMsg = "Erreur lors de l'envoi de l'email";
        }
      }
    },

    // Navigate to register
    goToRegister() {
      // TODO: Implement registration page
      this.error = true;
      this.errMsg = "Page d'inscription en cours de développement";
    },

    // Logout (kept for compatibility)
    logout() {
      signOut(this.auth)
        .then(() => {
          this.user = null;
          localStorage.removeItem("token");
          localStorage.removeItem("rememberMe");
          localStorage.removeItem("userEmail");
        })
        .catch(() => {
          // Handle error
        });
    },
  },
};
</script>

<style scoped>
/* Modern Login Page Styles */
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.login-container {
  display: flex;
  max-width: 1100px;
  width: 100%;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

/* Left Side - Branding */
.login-brand {
  flex: 1;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 60px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-brand::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  animation: pulse 15s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.brand-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.logo-circle {
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 30px;
  backdrop-filter: blur(10px);
  border: 3px solid rgba(255, 255, 255, 0.3);
}

.logo-circle svg {
  color: white;
  width: 64px;
  height: 64px;
}

.brand-title {
  font-size: 42px;
  font-weight: 700;
  margin: 0 0 10px;
  letter-spacing: -0.5px;
}

.brand-subtitle {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 40px;
  font-weight: 300;
}

.brand-features {
  text-align: left;
  display: inline-block;
}

.feature-item {
  display: flex;
  align-items: center;
  margin: 15px 0;
  font-size: 16px;
  opacity: 0.95;
}

.feature-icon {
  width: 24px;
  height: 24px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  font-weight: bold;
}

/* Right Side - Form */
.login-form-section {
  flex: 1;
  padding: 60px 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-form-container {
  width: 100%;
  max-width: 400px;
}

.form-title {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 8px;
}

.form-subtitle {
  font-size: 15px;
  color: #6b7280;
  margin: 0 0 30px;
}

/* Alerts */
.alert {
  padding: 14px 16px;
  border-radius: 10px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  position: relative;
}

.alert svg {
  flex-shrink: 0;
}

.alert-error {
  background: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.alert-success {
  background: #f0fdf4;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.alert-close {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 24px;
  color: currentColor;
  cursor: pointer;
  opacity: 0.6;
  line-height: 1;
  padding: 0;
  width: 20px;
  height: 20px;
}

.alert-close:hover {
  opacity: 1;
}

/* Form */
.login-form {
  margin-bottom: 25px;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 14px;
  color: #9ca3af;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 12px 12px 12px 45px;
  font-size: 15px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  transition: all 0.3s ease;
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.form-input.input-error {
  border-color: #ef4444;
}

.form-input.input-error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.password-toggle {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: #9ca3af;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}

.password-toggle:hover {
  color: #6b7280;
}

.error-message {
  display: block;
  color: #ef4444;
  font-size: 13px;
  margin-top: 6px;
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  font-size: 14px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #4b5563;
}

.checkbox-label input[type="checkbox"] {
  margin-right: 8px;
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: #10b981;
}

.forgot-password {
  color: #10b981;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.forgot-password:hover {
  color: #059669;
}

/* Buttons */
.btn {
  width: 100%;
  padding: 14px 24px;
  font-size: 15px;
  font-weight: 600;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-family: inherit;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(16, 185, 129, 0.5);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}

.btn-google {
  background: white;
  color: #374151;
  border: 2px solid #e5e7eb;
  margin-top: 12px;
}

.btn-google:hover:not(:disabled) {
  background: #f9fafb;
  border-color: #d1d5db;
}

/* Loading Spinner */
.loading-spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Divider */
.divider {
  text-align: center;
  margin: 25px 0;
  position: relative;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e5e7eb;
}

.divider span {
  background: white;
  padding: 0 15px;
  color: #9ca3af;
  font-size: 13px;
  position: relative;
  z-index: 1;
}

/* Register Link */
.register-link {
  text-align: center;
  margin-top: 25px;
  font-size: 14px;
  color: #6b7280;
}

.register-link a {
  color: #10b981;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}

.register-link a:hover {
  color: #059669;
}

/* Animations */
.slide-fade-enter-active {
  transition: all 0.3s ease;
}

.slide-fade-leave-active {
  transition: all 0.2s ease;
}

.slide-fade-enter-from {
  transform: translateY(-10px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .login-container {
    flex-direction: column;
    max-width: 500px;
  }

  .login-brand {
    padding: 40px 30px;
  }

  .brand-title {
    font-size: 32px;
  }

  .login-form-section {
    padding: 40px 30px;
  }

  .form-title {
    font-size: 26px;
  }
}

@media (max-width: 480px) {
  .login-page {
    padding: 10px;
  }

  .login-brand,
  .login-form-section {
    padding: 30px 20px;
  }
}
</style>
