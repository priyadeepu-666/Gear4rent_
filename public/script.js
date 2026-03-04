// // ========== COMPLETE SCRIPT.JS - FIREBASE ONLY (NO LOCALSTORAGE) ==========

// // Global Firebase Config
// const firebaseConfig = {
//     apiKey: "AIzaSyBQI21VpdbxgC-UqwqN-utrlcl420HxwtE",
//     authDomain: "gear4rent-ae640.firebaseapp.com",
//     projectId: "gear4rent-ae640",
//     storageBucket: "gear4rent-ae640.firebasestorage.app",
//     messagingSenderId: "1044464473480",
//     appId: "1:1044464473480:web:01266c29cc1b4a5046563d"
// };

// // Global Firebase instance
// let db = null;

// // Helper function to show toast (GLOBAL)
// function showToast(message, type = 'success') {
//     const toast = document.getElementById('toast');
//     if (toast) {
//         toast.textContent = message;
//         toast.className = 'toast ' + type;
//         toast.classList.add('show');
//         setTimeout(() => {
//             toast.classList.remove('show');
//         }, 4000);
//     } else {
//         alert(message);
//     }
// }

// // Initialize Firebase globally
// async function initFirebase() {
//     try {
//         const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.13.0/firebase-app-compat.js');
//         const { getFirestore } = await import('https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore-compat.js');
        
//         const app = initializeApp(firebaseConfig);
//         db = getFirestore(app);
//         console.log('✅ Firebase initialized successfully');
//         return true;
//     } catch (error) {
//         console.error('❌ Firebase init failed:', error);
//         showToast('Backend connection failed. Please try again later.', 'error');
//         return false;
//     }
// }

// // ========== HOME PAGE SCRIPT ==========
// document.addEventListener('DOMContentLoaded', function() {
//     // Mobile Menu Toggle
//     const mobileMenuBtn = document.getElementById('mobileMenuBtn');
//     const navMenu = document.getElementById('navMenu');

//     if (mobileMenuBtn) {
//         mobileMenuBtn.addEventListener('click', function() {
//             navMenu.classList.toggle('active');
//         });
//     }

//     if (navMenu) {
//         document.querySelectorAll('.nav-menu a').forEach(link => {
//             link.addEventListener('click', () => {
//                 navMenu.classList.remove('active');
//             });
//         });
//     }

//     // Smooth scrolling for anchor links
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function(e) {
//             e.preventDefault();
//             const target = document.querySelector(this.getAttribute('href'));
//             if (target) {
//                 target.scrollIntoView({
//                     behavior: 'smooth',
//                     block: 'start'
//                 });
//             }
//         });
//     });

//     // HOME PAGE FORM - FIREBASE ONLY
//     const rentalForm = document.getElementById('rentalForm');
//     if (rentalForm) {
//         rentalForm.addEventListener('submit', async function(e) {
//             e.preventDefault();

//             const fullName = document.getElementById('fullName').value.trim();
//             const email = document.getElementById('collegeEmail').value.trim();
//             const phone = document.getElementById('phone').value.trim();
//             const city = document.getElementById('city').value.trim();
//             const laptop = document.getElementById('laptop').value;
//             const submitBtn = document.getElementById('submitBtn');

//             // Validation
//             if (!fullName || !email || !phone || !city || !laptop) {
//                 alert('Please fill in all fields');
//                 return;
//             }
//             if (!email.includes('@') || !email.includes('.')) {
//                 alert('Please enter a valid email address');
//                 return;
//             }
//             if (phone.length < 10) {
//                 alert('Please enter a valid phone number');
//                 return;
//             }

//             // Show loading
//             if (submitBtn) submitBtn.textContent = 'Saving to Firebase...';

//             try {
//                 if (!db) await initFirebase();
                
//                 if (db) {
//                     const { collection, addDoc } = await import('https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore-compat.js');
                    
//                     const rentalRequest = {
//                         id: 'HOME-' + Date.now(),
//                         fullName, email, phone, city, laptop,
//                         source: 'Home Page',
//                         status: 'pending',
//                         submittedAt: new Date().toISOString()
//                     };
                    
//                     await addDoc(collection(db, 'rentalRequests'), rentalRequest);
//                     showToast('✅ Request saved to Firebase! We\'ll contact you soon.', 'success');
//                 }
//             } catch (error) {
//                 console.error('Firebase Error:', error);
//                 showToast('Failed to save request. Please try again.', 'error');
//             }

//             // Reset form & button
//             this.reset();
//             if (submitBtn) submitBtn.textContent = 'Get My Laptop 🚀';
//         });
//     }

//     // Active nav link on scroll
//     window.addEventListener('scroll', function() {
//         const sections = document.querySelectorAll('section');
//         const navLinks = document.querySelectorAll('.nav-menu a:not(.get-started-btn)');
//         let current = '';
        
//         sections.forEach(section => {
//             if (pageYOffset >= section.offsetTop - 200) {
//                 current = section.getAttribute('id');
//             }
//         });

//         navLinks.forEach(link => {
//             link.style.color = (link.getAttribute('href') === `#${current}`) ? '#2563eb' : '#334155';
//         });
//     });

//     // Submit button loading state
//     const submitBtn = document.getElementById('submitBtn');
//     if (submitBtn && rentalForm) {
//         submitBtn.addEventListener('click', function(e) {
//             if (rentalForm.checkValidity()) {
//                 this.innerHTML = 'Processing...';
//                 setTimeout(() => {
//                     this.innerHTML = 'Get My Laptop 🚀';
//                 }, 2000);
//             }
//         });
//     }
// });

// // ========== LOGIN PAGE SCRIPT ==========
// document.addEventListener('DOMContentLoaded', function() {
//     const loginForm = document.getElementById('loginForm');
   
//     if (loginForm) {
//         loginForm.addEventListener('submit', function(e) {
//             e.preventDefault();
           
//             const email = document.getElementById('email').value.trim();
//             const password = document.getElementById('password').value;
//             const submitBtn = document.getElementById('submitBtn');
//             const errorMsg = document.getElementById('errorMsg');
//             const successMsg = document.getElementById('successMsg');
           
//             if (errorMsg) errorMsg.style.display = 'none';
//             if (successMsg) successMsg.style.display = 'none';
           
//             if (!email || !password) {
//                 if (errorMsg) {
//                     errorMsg.textContent = 'Please fill in all fields';
//                     errorMsg.style.display = 'block';
//                 }
//                 return;
//             }
           
//             submitBtn.textContent = 'Logging in...';
//             submitBtn.disabled = true;
           
//             // Simple demo login (replace with Firebase Auth later)
//             setTimeout(() => {
//                 if (email === 'demo@gear4rent.com' && password === '123123') {
//                     if (successMsg) {
//                         successMsg.textContent = 'Login successful! Redirecting...';
//                         successMsg.style.display = 'block';
//                     }
//                     setTimeout(() => window.location.href = 'index.html', 1500);
//                 } else {
//                     if (errorMsg) {
//                         errorMsg.textContent = 'Invalid credentials';
//                         errorMsg.style.display = 'block';
//                     }
//                     submitBtn.textContent = 'Login';
//                     submitBtn.disabled = false;
//                 }
//             }, 1000);
//         });
//     }
// });

// // ========== REGISTER PAGE SCRIPT ==========
// document.addEventListener('DOMContentLoaded', function() {
//     const registerForm = document.getElementById('registerForm');
//     const passwordInput = document.getElementById('password');
//     const strengthBar = document.getElementById('strengthBar');
//     const strengthText = document.getElementById('strengthText');
   
//     if (passwordInput) {
//         passwordInput.addEventListener('input', function() {
//             const password = this.value;
//             let strength = 0;
           
//             if (password.length >= 8) strength++;
//             if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
//             if (password.match(/[0-9]/)) strength++;
//             if (password.match(/[^a-zA-Z0-9]/)) strength++;
           
//             if (strengthBar) {
//                 strengthBar.className = 'strength-bar';
//                 if (password.length === 0) {
//                     strengthBar.style.width = '0%';
//                     if (strengthText) strengthText.textContent = 'Enter password';
//                 } else if (strength <= 1) {
//                     strengthBar.classList.add('weak');
//                     strengthBar.style.width = '25%';
//                     if (strengthText) strengthText.textContent = 'Weak';
//                 } else if (strength <= 2) {
//                     strengthBar.classList.add('medium');
//                     strengthBar.style.width = '50%';
//                     if (strengthText) strengthText.textContent = 'Medium';
//                 } else {
//                     strengthBar.classList.add('strong');
//                     strengthBar.style.width = '100%';
//                     if (strengthText) strengthText.textContent = 'Strong';
//                 }
//             }
//         });
//     }
   
//     if (registerForm) {
//         registerForm.addEventListener('submit', function(e) {
//             e.preventDefault();
           
//             const fullName = document.getElementById('fullName').value.trim();
//             const email = document.getElementById('email').value.trim();
//             const password = document.getElementById('password').value;
//             const confirmPassword = document.getElementById('confirmPassword').value;
//             const registerBtn = document.getElementById('registerBtn');
//             const errorMsg = document.getElementById('errorMsg');
//             const successMsg = document.getElementById('successMsg');
           
//             if (errorMsg) errorMsg.style.display = 'none';
//             if (successMsg) successMsg.style.display = 'none';
           
//             if (!fullName || !email || !password || !confirmPassword) {
//                 if (errorMsg) {
//                     errorMsg.textContent = 'Please fill in all fields';
//                     errorMsg.style.display = 'block';
//                 }
//                 return;
//             }
           
//             if (password !== confirmPassword) {
//                 if (errorMsg) {
//                     errorMsg.textContent = 'Passwords do not match';
//                     errorMsg.style.display = 'block';
//                 }
//                 return;
//             }
           
//             registerBtn.textContent = 'Creating account...';
//             registerBtn.disabled = true;
           
//             // Demo registration - redirect to login
//             setTimeout(() => {
//                 if (successMsg) {
//                     successMsg.textContent = 'Registration successful! Please login.';
//                     successMsg.style.display = 'block';
//                 }
//                 registerForm.reset();
//                 setTimeout(() => window.location.href = 'login.html', 1500);
//                 registerBtn.textContent = 'Register';
//                 registerBtn.disabled = false;
//             }, 1500);
//         });
//     }
// });

// // ========== CONTACT PAGE SCRIPT - FIREBASE ONLY ==========
// document.addEventListener('DOMContentLoaded', async function() {
//     const contactForm = document.getElementById('contactForm');
   
//     if (contactForm) {
//         // Get selected laptop from URL
//         const urlParams = new URLSearchParams(window.location.search);
//         const selectedLaptop = urlParams.get('laptop');
//         const laptopSelect = document.getElementById('laptop');
//         const selectedLaptopDisplay = document.getElementById('selectedLaptopDisplay');
//         const selectedLaptopValue = document.getElementById('selectedLaptopValue');
       
//         if (selectedLaptop && laptopSelect) {
//             for (let option of laptopSelect.options) {
//                 if (option.value.includes(selectedLaptop) || selectedLaptop.includes(option.value)) {
//                     option.selected = true;
//                     break;
//                 }
//             }
           
//             if (selectedLaptopDisplay && selectedLaptopValue) {
//                 selectedLaptopDisplay.style.display = 'flex';
//                 selectedLaptopValue.textContent = selectedLaptop;
//             }
//         }

//         // FAQ Accordion
//         document.querySelectorAll('.faq-item').forEach(item => {
//             const question = item.querySelector('.faq-question');
//             question.addEventListener('click', () => {
//                 document.querySelectorAll('.faq-item').forEach(otherItem => {
//                     if (otherItem !== item && otherItem.classList.contains('active')) {
//                         otherItem.classList.remove('active');
//                     }
//                 });
//                 item.classList.toggle('active');
//             });
//         });

//         // CONTACT FORM - FIREBASE ONLY
//         contactForm.addEventListener('submit', async function(e) {
//             e.preventDefault();
           
//             const fullName = document.getElementById('fullName').value.trim();
//             const email = document.getElementById('email').value.trim();
//             const phone = document.getElementById('phone').value.trim();
//             const city = document.getElementById('city').value.trim();
//             const laptop = document.getElementById('laptop').value;
//             const duration = document.getElementById('rentalDuration').value;
//             const message = document.getElementById('message').value.trim();
//             const terms = document.getElementById('terms').checked;
//             const submitBtn = document.getElementById('submitBtn');
           
//             // Validation
//             if (!fullName || !email || !phone || !city || !laptop || !terms) {
//                 showToast('Please fill all required fields and accept terms', 'error');
//                 return;
//             }
           
//             if (!email.includes('@') || !email.includes('.')) {
//                 showToast('Please enter a valid email address', 'error');
//                 return;
//             }
           
//             if (!/^[6-9]\d{9}$/.test(phone)) {
//                 showToast('Please enter a valid 10-digit Indian phone number', 'error');
//                 return;
//             }
           
//             submitBtn.textContent = 'Saving to Firebase...';
//             submitBtn.disabled = true;
           
//             try {
//                 if (!db) await initFirebase();
                
//                 if (db) {
//                     const { collection, addDoc } = await import('https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore-compat.js');
                    
//                     const rentalRequest = {
//                         id: 'REQ-' + Date.now(),
//                         fullName, email, phone, city, laptop,
//                         duration: duration + ' months',
//                         message: message || 'No additional requirements',
//                         status: 'pending',
//                         submittedAt: new Date().toISOString(),
//                         source: 'Contact Page'
//                     };
                   
//                     await addDoc(collection(db, 'rentalRequests'), rentalRequest);
//                     showToast('✅ Request saved to Firebase! We\'ll contact you within 30 minutes.', 'success');
//                 }
//             } catch (error) {
//                 console.error('Firebase Error:', error);
//                 showToast('Failed to save request. Please try again.', 'error');
//             }
           
//             // Reset form
//             contactForm.reset();
//             if (selectedLaptopDisplay) selectedLaptopDisplay.style.display = 'none';
//             submitBtn.textContent = 'Submit Request 🚀';
//             submitBtn.disabled = false;
//         });
//     }
// });

// // Navigation handlers
// document.addEventListener('DOMContentLoaded', function() {
//     document.querySelector('.get-started-btn')?.addEventListener('click', function(e) {
//         e.preventDefault();
//         window.location.href = 'login.html';
//     });

//     document.querySelectorAll('.rent-btn').forEach(btn => {
//         btn.addEventListener('click', function(e) {
//             e.preventDefault();
//             window.location.href = this.getAttribute('href');
//         });
//     });
// });

// ========== SIMPLE FIREBASE SCRIPT - NO IMPORTS ==========

// 

// ========== COMPLETE UPDATED SCRIPT.JS - FULLY WORKING FIREBASE ==========

// Firebase Config - MOVED TO TOP
const firebaseConfig = {
    apiKey: "AIzaSyBQI21VpdbxgC-UqwqN-utrlcl420HxwtE",
    authDomain: "gear4rent-ae640.firebaseapp.com",
    projectId: "gear4rent-ae640",
    storageBucket: "gear4rent-ae640.firebasestorage.app",
    messagingSenderId: "1044464473480",
    appId: "1:1044464473480:web:01266c29cc1b4a5046563d"
};

// 🔥 INITIALIZE FIREBASE FIRST (BEFORE ANY OTHER CODE)
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Global variables
let firebaseApp = firebase.apps[0];

// Toast function (GLOBAL)
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4000);
    } else {
        alert(message);
    }
}

// SAVE FORM DATA TO FIREBASE (GLOBAL FUNCTION)
async function saveToFirebase(formData, source) {
    try {
        const requestData = {
            id: source + '-' + Date.now(),
            ...formData,
            source: source,
            status: 'pending',
            submittedAt: new Date().toISOString(),
            userId: auth.currentUser ? auth.currentUser.uid : null
        };

        await db.collection('rentalRequests').add(requestData);
        console.log('✅ Data saved:', requestData);
        return true;
    } catch (error) {
        console.error('Save Error:', error);
        showToast('Save failed: ' + error.message, 'error');
        return false;
    }
}

// ========== MAIN SCRIPT - ALL PAGES ==========
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.onclick = () => navMenu.classList.toggle('active');
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => navMenu.classList.remove('active'));
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navigation buttons
    document.querySelector('.get-started-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'login.html';
    });

    document.querySelectorAll('.rent-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = btn.getAttribute('href');
        });
    });

    // FAQ Accordion (Contact page)
    document.querySelectorAll('.faq-item .faq-question').forEach(question => {
        question.onclick = function() {
            const item = this.closest('.faq-item');
            document.querySelectorAll('.faq-item').forEach(other => {
                if (other !== item) other.classList.remove('active');
            });
            item.classList.toggle('active');
        };
    });

    // Active nav on scroll (Home page)
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-menu a:not(.get-started-btn)');
        let current = '';
        
        sections.forEach(section => {
            if (window.pageYOffset >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = (link.getAttribute('href') === `#${current}`) ? '#2563eb' : '#334155';
        });
    });

    // HOME PAGE FORM (rentalForm)
    const rentalForm = document.getElementById('rentalForm');
    if (rentalForm) {
        rentalForm.onsubmit = async function(e) {
            e.preventDefault();
            
            const formData = {
                fullName: document.getElementById('fullName').value.trim(),
                email: document.getElementById('collegeEmail').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                city: document.getElementById('city').value.trim(),
                laptop: document.getElementById('laptop').value
            };

            if (!formData.fullName || !formData.email || !formData.phone || !formData.city || !formData.laptop) {
                alert('Please fill all fields');
                return;
            }
            if (!formData.email.includes('@') || !formData.email.includes('.')) {
                alert('Please enter valid email');
                return;
            }
            if (formData.phone.length < 10) {
                alert('Please enter valid phone number');
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            if (submitBtn) submitBtn.textContent = 'Saving to Firebase...';

            if (await saveToFirebase(formData, 'Home Page')) {
                showToast('✅ Saved to Firebase! We will contact you.');
                rentalForm.reset();
            }

            if (submitBtn) submitBtn.textContent = 'Get My Laptop 🚀';
        };

        const submitBtn = document.getElementById('submitBtn');
        if (submitBtn) {
            submitBtn.addEventListener('click', function() {
                if (rentalForm.checkValidity()) {
                    this.innerHTML = 'Processing...';
                    setTimeout(() => this.innerHTML = 'Get My Laptop 🚀', 2000);
                }
            });
        }
    }

    // CONTACT PAGE FORM (contactForm)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const urlParams = new URLSearchParams(window.location.search);
        const selectedLaptop = urlParams.get('laptop');
        const laptopSelect = document.getElementById('laptop');
        const selectedDisplay = document.getElementById('selectedLaptopDisplay');
        const selectedValue = document.getElementById('selectedLaptopValue');
        
        if (selectedLaptop && laptopSelect) {
            for (let option of laptopSelect.options) {
                if (option.value.includes(selectedLaptop)) {
                    option.selected = true;
                    break;
                }
            }
            if (selectedDisplay && selectedValue) {
                selectedDisplay.style.display = 'flex';
                selectedValue.textContent = selectedLaptop;
            }
        }

        contactForm.onsubmit = async function(e) {
            e.preventDefault();
            
            const formData = {
                fullName: document.getElementById('fullName').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                city: document.getElementById('city').value.trim(),
                laptop: document.getElementById('laptop').value,
                duration: document.getElementById('rentalDuration').value + ' months',
                message: document.getElementById('message').value.trim() || 'No message'
            };

            if (!formData.fullName || !formData.email || !formData.phone || !formData.city || 
                !formData.laptop || !document.getElementById('terms').checked) {
                showToast('Please fill all fields and accept terms', 'error');
                return;
            }
            if (!formData.email.includes('@') || !formData.email.includes('.')) {
                showToast('Please enter valid email', 'error');
                return;
            }
            if (!/^[6-9]\d{9}$/.test(formData.phone)) {
                showToast('Please enter valid 10-digit phone number', 'error');
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            if (submitBtn) submitBtn.textContent = 'Saving to Firebase...';

            if (await saveToFirebase(formData, 'Contact Page')) {
                showToast('✅ Request saved! We will contact you within 30 mins.');
                contactForm.reset();
                if (selectedDisplay) selectedDisplay.style.display = 'none';
            }

            if (submitBtn) submitBtn.textContent = 'Submit Request 🚀';
        };
    }

    // 🔥 REAL FIREBASE LOGIN (UPDATED)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.onsubmit = async function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const submitBtn = document.getElementById('submitBtn');
            const errorMsg = document.getElementById('errorMsg');
            const successMsg = document.getElementById('successMsg');

            if (errorMsg) errorMsg.style.display = 'none';
            if (successMsg) successMsg.style.display = 'none';

            if (!email || !password) {
                if (errorMsg) {
                    errorMsg.textContent = 'Please fill all fields';
                    errorMsg.style.display = 'block';
                }
                return;
            }

            if (submitBtn) {
                submitBtn.textContent = 'Logging in...';
                submitBtn.disabled = true;
            }

            try {
                await auth.signInWithEmailAndPassword(email, password);
                if (successMsg) {
                    successMsg.textContent = 'Login successful! Redirecting...';
                    successMsg.style.display = 'block';
                }
                setTimeout(() => window.location.href = 'index.html', 1500);
            } catch (error) {
                console.error('Login error:', error);
                if (errorMsg) {
                    if (error.code === 'auth/user-not-found') {
                        errorMsg.textContent = 'No account found. Please register first.';
                    } else if (error.code === 'auth/wrong-password') {
                        errorMsg.textContent = 'Incorrect password.';
                    } else {
                        errorMsg.textContent = 'Login failed: ' + error.message;
                    }
                    errorMsg.style.display = 'block';
                }
            }

            if (submitBtn) {
                submitBtn.textContent = 'Login';
                submitBtn.disabled = false;
            }
        };
    }

    // 🔥 REAL FIREBASE REGISTER (UPDATED)
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        const passwordInput = document.getElementById('password');
        const strengthBar = document.getElementById('strengthBar');
        const strengthText = document.getElementById('strengthText');

        if (passwordInput) {
            passwordInput.oninput = function() {
                const password = this.value;
                let strength = 0;
                if (password.length >= 8) strength++;
                if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
                if (password.match(/[0-9]/)) strength++;
                if (password.match(/[^a-zA-Z0-9]/)) strength++;

                if (strengthBar) {
                    strengthBar.className = 'strength-bar';
                    if (password.length === 0) {
                        strengthBar.style.width = '0%';
                        if (strengthText) strengthText.textContent = 'Enter password';
                    } else if (strength <= 1) {
                        strengthBar.classList.add('weak');
                        strengthBar.style.width = '25%';
                        if (strengthText) strengthText.textContent = 'Weak';
                    } else if (strength <= 2) {
                        strengthBar.classList.add('medium');
                        strengthBar.style.width = '50%';
                        if (strengthText) strengthText.textContent = 'Medium';
                    } else {
                        strengthBar.classList.add('strong');
                        strengthBar.style.width = '100%';
                        if (strengthText) strengthText.textContent = 'Strong';
                    }
                }
            };
        }

        registerForm.onsubmit = async function(e) {
            e.preventDefault();
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const registerBtn = document.getElementById('registerBtn');
            const errorMsg = document.getElementById('errorMsg');
            const successMsg = document.getElementById('successMsg');

            if (errorMsg) errorMsg.style.display = 'none';
            if (successMsg) successMsg.style.display = 'none';

            if (!fullName || !email || !password || !confirmPassword) {
                if (errorMsg) {
                    errorMsg.textContent = 'Please fill all fields';
                    errorMsg.style.display = 'block';
                }
                return;
            }

            if (password !== confirmPassword) {
                if (errorMsg) {
                    errorMsg.textContent = 'Passwords do not match';
                    errorMsg.style.display = 'block';
                }
                return;
            }

            if (password.length < 6) {
                if (errorMsg) {
                    errorMsg.textContent = 'Password must be at least 6 characters';
                    errorMsg.style.display = 'block';
                }
                return;
            }

            if (registerBtn) {
                registerBtn.textContent = 'Creating account...';
                registerBtn.disabled = true;
            }

            try {
                const userCredential = await auth.createUserWithEmailAndPassword(email, password);
                await userCredential.user.updateProfile({
                    displayName: fullName
                });
                
                if (successMsg) {
                    successMsg.textContent = 'Account created! Logging in...';
                    successMsg.style.display = 'block';
                }
                
                setTimeout(() => window.location.href = 'index.html', 2000);
                
            } catch (error) {
                console.error('Register error:', error);
                if (errorMsg) {
                    if (error.code === 'auth/email-already-in-use') {
                        errorMsg.textContent = 'Email already registered. Please login.';
                    } else if (error.code === 'auth/weak-password') {
                        errorMsg.textContent = 'Password too weak.';
                    } else {
                        errorMsg.textContent = 'Registration failed: ' + error.message;
                    }
                    errorMsg.style.display = 'block';
                }
            }

            if (registerBtn) {
                registerBtn.textContent = 'Register';
                registerBtn.disabled = false;
            }
        };
    }

    // Prevent form resubmission
    if (window.history.replaceState) {
        window.history.replaceState(null, null, window.location.href);
    }
});


