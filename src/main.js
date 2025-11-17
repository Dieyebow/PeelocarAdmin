import { createApp } from 'vue'
import App from './App.vue'
import 'bootstrap/dist/css/bootstrap.css'
import './assets/css/colors/green.css'

import router from './router'
 
import 'bootstrap/dist/js/bootstrap.bundle.min.js'


import { initializeApp } from "firebase/app";

import { createVuetify } from 'vuetify';

import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';

const firebaseConfig =  {
    apiKey: "AIzaSyCWWzRMEL_M6ih29AVnGP8iB0GWxHzX-t4",
    authDomain: "chatbot-whatsapp-7415a.firebaseapp.com",
    projectId: "chatbot-whatsapp-7415a",
    storageBucket: "chatbot-whatsapp-7415a.appspot.com",
    messagingSenderId: "664729032389",
    appId: "1:664729032389:web:54a08a7bb4d0e77e1c42ac",
  };

  // Initialize Firebase
  initializeApp(firebaseConfig);

 
  const app = createApp(App)
  app.use(router)

  const vuetify = createVuetify({
    components,
    directives,
  });
  
  app.use(vuetify);
   app.mount('#app')
  
/**
 createApp(App).use(router).mount('#app') 
 */
