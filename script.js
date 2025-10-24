// ==================== NAVIGATION SCROLL ====================
const navLinks = document.querySelectorAll('.nav-btn[href^="#"]');
const sections = document.querySelectorAll('.section');

// Active le lien de navigation selon la section visible
function setActiveNav() {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Écoute le scroll
window.addEventListener('scroll', setActiveNav);

// Smooth scroll au clic
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== TOGGLE THÈME CLAIR/SOMBRE ====================
const themeToggle = document.getElementById('theme-toggle');
let isDark = localStorage.getItem('darkMode') === 'true';

// Applique le thème sauvegardé au chargement
if (isDark) {
    document.body.classList.add('dark-mode');
    themeToggle.querySelector('.icon').textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    document.body.classList.toggle('dark-mode');
    
    // Change l'icône
    if (isDark) {
        themeToggle.querySelector('.icon').textContent = '☀️';
    } else {
        themeToggle.querySelector('.icon').textContent = '🌙';
    }
    
    // Sauvegarde la préférence
    localStorage.setItem('darkMode', isDark);
});

// ==================== TOGGLE LANGUE FR/EN ====================
const langToggle = document.getElementById('lang-toggle');
let isEnglish = localStorage.getItem('language') === 'en';

// Applique la langue sauvegardée
if (isEnglish) {
    langToggle.querySelector('.icon-text').textContent = 'EN';
    translateToEnglish();
}

langToggle.addEventListener('click', () => {
    isEnglish = !isEnglish;
    langToggle.querySelector('.icon-text').textContent = isEnglish ? 'EN' : 'FR';
    
    // Sauvegarde la préférence
    localStorage.setItem('language', isEnglish ? 'en' : 'fr');
    
    // Change la langue (à implémenter selon tes besoins)
    if (isEnglish) {
        translateToEnglish();
    } else {
        translateToFrench();
    }
});

// Fonction de traduction (exemple basique)
function translateToEnglish() {
    // Tu peux stocker les traductions dans un objet et les appliquer
    document.querySelector('.hero-title').innerHTML = `
        Student in Financial IT Engineering,
        <br>
        <span class="highlight">python developer</span> and 
        <span class="highlight">actuarial modeler</span>
    `;
    document.querySelector('.btn-primary').textContent = 'Contact Me';
    document.querySelector('.btn-secondary').textContent = 'View My Work';
    // Ajoute d'autres traductions...
}

function translateToFrench() {
    document.querySelector('.hero-title').innerHTML = `
        Étudiant en Ingénierie Informatique Financière,
        <br>
        <span class="highlight">python developer</span> et 
        <span class="highlight">modélisateur actuarielle</span>
    `;
    document.querySelector('.btn-primary').textContent = 'Me Contacter';
    document.querySelector('.btn-secondary').textContent = 'Voir Mon Travail';
    // Ajoute d'autres traductions...
}

// ==================== ANIMATION AU SCROLL ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Ajoute la classe fade-in aux éléments à animer
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.skill-category, .project-card, .contact-item, .about-stats'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});
// ==================== ANIMATION TIMELINE AU SCROLL ====================
const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 200);
        }
    });
}, {
    threshold: 0.2
});

timelineItems.forEach(item => {
    timelineObserver.observe(item);
});
// ==================== ANIMATION DES BARRES DE COMPÉTENCES ====================
const skillsSection = document.getElementById('skills');
let skillsAnimated = false;

function animateSkills() {
    if (skillsAnimated) return;
    
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
    
    skillsAnimated = true;
}

// Anime les compétences quand la section est visible
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkills();
        }
    });
}, { threshold: 0.5 });

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// ==================== GESTION DU FORMULAIRE DE CONTACT ====================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Récupère les données du formulaire
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Affiche un message de chargement
        const submitBtn = contactForm.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Envoi en cours...';
        submitBtn.disabled = true;
        
        try {
            // Ici, tu peux envoyer les données à un serveur
            // Exemple avec fetch :
            /*
            const response = await fetch('ton-api-endpoint', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            */
            
            // Simulation d'envoi (à remplacer par ton API)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Message de succès
            submitBtn.textContent = '✓ Message envoyé !';
            submitBtn.style.background = 'var(--accent-color)';
            
            // Réinitialise le formulaire
            contactForm.reset();
            
            // Réinitialise le bouton après 3 secondes
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
            
        } catch (error) {
            console.error('Erreur:', error);
            submitBtn.textContent = '✗ Erreur d\'envoi';
            submitBtn.style.background = '#ff4444';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }
    });
}

// ==================== INDICATEUR DE SCROLL ====================
const scrollIndicator = document.querySelector('.scroll-indicator');

if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// ==================== COMPTEUR POUR LES STATISTIQUES ====================
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    
    updateCounter();
}

// Anime les compteurs quand la section est visible
const aboutSection = document.getElementById('about');
let countersAnimated = false;

const countersObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
            const counters = document.querySelectorAll('.stat-item h3');
            counters.forEach(counter => {
                const target = parseInt(counter.textContent);
                animateCounter(counter, target);
            });
            countersAnimated = true;
        }
    });
}, { threshold: 0.5 });

if (aboutSection) {
    countersObserver.observe(aboutSection);
}

// ==================== EFFET PARALLAXE SUR LES ICÔNES FLOTTANTES ====================
const floatingIcons = document.querySelectorAll('.floating-icon');

window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    floatingIcons.forEach((icon, index) => {
        const speed = (index + 1) * 10;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        icon.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ==================== LOADER PAGE ====================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
// ==================== GESTION DES MODALS DE PROJETS ====================

// Ouvrir un modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Bloquer le scroll de la page
        
        // Réinitialiser la galerie à la première image
        selectImage(modalId, 0);
    }
}

// Fermer un modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Rétablir le scroll
    }
}

// Fermer modal en cliquant en dehors
window.onclick = function(event) {
    if (event.target.classList.contains('project-modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Fermer modal avec la touche Échap
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const activeModal = document.querySelector('.project-modal.active');
        if (activeModal) {
            activeModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

// ==================== GALERIE D'IMAGES ====================

// Stocker l'index actuel pour chaque modal
const currentImageIndex = {
    'modal1': 0,
    'modal2': 0,
    'modal3': 0,
    'modal4': 0
};

// Images pour chaque projet (à adapter selon tes vraies images)
const projectImages = {
    'modal1': [
        'images/project1.jpg',
        'images/project1-screen2.jpg',
        'images/project1-screen3.jpg',
        'images/project1-screen4.jpg'
    ],
    'modal2': [
        'images/project2-screen1.jpg',
        'images/project2-screen2.jpg',
        'images/project2-screen3.jpg',
        'images/project2-screen4.jpg'
    ],
    
};

// Sélectionner une image spécifique
function selectImage(modalId, index) {
    const images = projectImages[modalId];
    const mainImg = document.getElementById('mainImg' + modalId.replace('modal', ''));
    const thumbnails = document.querySelector(`#${modalId} .gallery-thumbnails img`);
    
    if (images && mainImg) {
        // Mise à jour de l'index
        currentImageIndex[modalId] = index;
        
        // Changer l'image principale
        mainImg.src = images[index];
        
        // Mettre à jour les thumbnails actives
        const allThumbnails = document.querySelectorAll(`#${modalId} .gallery-thumbnails img`);
        allThumbnails.forEach((thumb, i) => {
            if (i === index) {
                thumb.classList.add('active');
            } else {
                thumb.classList.remove('active');
            }
        });
    }
}

// Changer d'image (suivant/précédent)
function changeImage(modalId, direction) {
    const images = projectImages[modalId];
    let newIndex = currentImageIndex[modalId] + direction;
    
    // Boucler à la fin/début
    if (newIndex >= images.length) {
        newIndex = 0;
    } else if (newIndex < 0) {
        newIndex = images.length - 1;
    }
    
    selectImage(modalId, newIndex);
}

// Navigation au clavier (flèches gauche/droite)
document.addEventListener('keydown', function(event) {
    const activeModal = document.querySelector('.project-modal.active');
    if (activeModal) {
        const modalId = activeModal.id;
        
        if (event.key === 'ArrowLeft') {
            changeImage(modalId, -1);
        } else if (event.key === 'ArrowRight') {
            changeImage(modalId, 1);
        }
    }
});
// ==================== FILTRAGE DES COMPÉTENCES PAR ONGLETS ====================

const tabButtons = document.querySelectorAll('.tab-btn');
const skillCards = document.querySelectorAll('.skill-card');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        
        // Mettre à jour les onglets actifs
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filtrer les cartes
        skillCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (category === 'all' || cardCategory === category) {
                card.style.display = 'flex';
                setTimeout(() => {
                    card.classList.add('visible');
                }, 50);
            } else {
                card.classList.remove('visible');
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Animation au scroll des cartes de compétences
const skillCardsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
        }
    });
}, {
    threshold: 0.1
});

skillCards.forEach(card => {
    skillCardsObserver.observe(card);
});

// Afficher toutes les cartes par défaut au chargement
window.addEventListener('load', () => {
    skillCards.forEach(card => {
        card.style.display = 'flex';
    });
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c👋 Bienvenue sur mon portfolio !', 'font-size: 20px; color: #5B7CFF; font-weight: bold;');
console.log('%cÀ la recherche de talents en développement Python et modélisation actuarielle ?', 'font-size: 14px; color: #666;');
console.log('%cContactez-moi : votre.email@example.com', 'font-size: 14px; color: #06D6A0; font-weight: bold;');



