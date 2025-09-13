// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Initialize SplideJS for certifications slider
document.addEventListener('DOMContentLoaded', function() {
    // Fetch data from JSON file
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            // Populate profile data
            document.getElementById('profile-name').textContent = data.profile.name;
            document.getElementById('profile-title').textContent = data.profile.title;
            document.getElementById('about-text').textContent = data.profile.about;
            document.getElementById('footer-name').textContent = data.profile.name;
            
            // Set current year
            document.getElementById('current-year').textContent = new Date().getFullYear();
            
            // Populate skills
            const skillsContainer = document.getElementById('skills-container');
            data.skills.forEach(skill => {
                const skillItem = document.createElement('div');
                skillItem.className = 'col-md-6 skill-item';
                skillItem.innerHTML = `
                    <div class="skill-name">
                        <span>${skill.name}</span>
                        <span>${skill.percentage}%</span>
                    </div>
                    <div class="skill-bar">
                        <div class="skill-progress" data-width="${skill.percentage}"></div>
                    </div>
                `;
                skillsContainer.appendChild(skillItem);
            });
            
            // Populate projects
            const projectsContainer = document.getElementById('projects-container');
            data.projects.forEach(project => {
                const projectCol = document.createElement('div');
                projectCol.className = 'col-lg-4 col-md-6 mb-4';
                projectCol.setAttribute('data-aos', 'fade-up');
                
                // Create tags HTML
                let tagsHTML = '';
                if (project.tags && project.tags.length > 0) {
                    tagsHTML = '<div class="project-tags">';
                    project.tags.forEach(tag => {
                        tagsHTML += `<span class="project-tag">${tag}</span>`;
                    });
                    tagsHTML += '</div>';
                }
                
                projectCol.innerHTML = `
                    <div class="card h-100">
                        <img src="${project.image}" class="card-img-top" alt="${project.title}">
                        <div class="card-body">
                            <h5 class="card-title">${project.title}</h5>
                            ${tagsHTML}
                            <p class="card-text">${project.description}</p>
                            <div class="d-flex justify-content-between">
                                ${project.demoLink ? `<a href="${project.demoLink}" class="btn btn-primary btn-sm" target="_blank">Live Demo</a>` : ''}
                                ${project.githubLink ? `<a href="${project.githubLink}" class="btn btn-outline-dark btn-sm" target="_blank">GitHub</a>` : ''}
                            </div>
                        </div>
                    </div>
                `;
                projectsContainer.appendChild(projectCol);
            });
            
            // Populate experience
            const experienceContainer = document.getElementById('experience-container');
            data.experience.forEach(exp => {
                const expCol = document.createElement('div');
                expCol.className = 'col-lg-6 mb-4';
                expCol.setAttribute('data-aos', 'fade-up');
                expCol.innerHTML = `
                    <div class="card h-100">
                        <div class="card-body">
                            <h5 class="card-title">${exp.position}</h5>
                            <h6 class="card-subtitle mb-2 text-muted">${exp.company}</h6>
                            <p class="card-text">${exp.duration}</p>
                            <p class="card-text">${exp.description}</p>
                        </div>
                    </div>
                `;
                experienceContainer.appendChild(expCol);
            });
            
            // Populate education
            const educationContainer = document.getElementById('education-container');
            data.education.forEach(edu => {
                const eduCol = document.createElement('div');
                eduCol.className = 'col-lg-6 mb-4';
                eduCol.setAttribute('data-aos', 'fade-up');
                eduCol.innerHTML = `
                    <div class="card h-100">
                        <div class="card-body">
                            <h5 class="card-title">${edu.degree}</h5>
                            <h6 class="card-subtitle mb-2 text-muted">${edu.institution}</h6>
                            <p class="card-text">${edu.duration}</p>
                            <p class="card-text">${edu.description}</p>
                        </div>
                    </div>
                `;
                educationContainer.appendChild(eduCol);
            });
            
            // Populate certifications
            const certificationsContainer = document.getElementById('certifications-container');
            data.certifications.forEach(cert => {
                const certItem = document.createElement('li');
                certItem.className = 'splide__slide';
                certItem.innerHTML = `
                    <div class="card h-100">
                        <img src="${cert.image}" class="card-img-top" alt="${cert.title}">
                        <div class="card-body">
                            <h5 class="card-title">${cert.title}</h5>
                            <p class="card-text">${cert.issuer}</p>
                            <p class="card-text">${cert.date}</p>
                            ${cert.link ? `<a href="${cert.link}" class="btn btn-primary btn-sm" target="_blank">View Certificate</a>` : ''}
                        </div>
                    </div>
                `;
                certificationsContainer.appendChild(certItem);
            });
            
            // Initialize Splide after certifications are loaded
            new Splide('.splide', {
                type: 'loop',
                perPage: 3,
                perMove: 1,
                gap: '20px',
                breakpoints: {
                    992: {
                        perPage: 2
                    },
                    768: {
                        perPage: 1
                    }
                }
            }).mount();
            
            // Populate social icons
            const socialIconsContainer = document.getElementById('social-icons');
            data.socialLinks.forEach(link => {
                const socialIcon = document.createElement('a');
                socialIcon.href = link.url;
                socialIcon.className = `social-icon ${link.name.toLowerCase()}`;
                socialIcon.target = '_blank';
                socialIcon.innerHTML = `<i class="${link.icon}"></i>`;
                socialIconsContainer.appendChild(socialIcon);
            });
            
            // Animate skill bars
            setTimeout(() => {
                document.querySelectorAll('.skill-progress').forEach(progress => {
                    progress.style.width = progress.getAttribute('data-width') + '%';
                });
            }, 500);
        })
        .catch(error => console.error('Error loading data:', error));
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.backgroundColor = 'rgba(106, 17, 203, 0.95)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.backgroundColor = 'rgba(106, 17, 203, 0.9)';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});