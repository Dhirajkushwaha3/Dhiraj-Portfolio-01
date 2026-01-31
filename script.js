document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.querySelector('main');

   
    const sectionContent = {
        home: `
            <!-- HOME PAGE (Hero Section) -->
            <section id="home" class="py-16 lg:py-24">
                <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <!-- LEFT COLUMN: Profile and Main CTA -->
                    <div class="lg:col-span-6 space-y-8">
                        
                        <!-- Profile Image -->
                        <div class="w-40 h-40 rounded-full border-2 border-red-500 shadow-xl overflow-hidden">
                            
                            <img src="./assets/Ai generated.jpg" alt="Your Professional Photo" class="object-cover w-full h-full">
                        </div>
                        
                       
                        <div class="space-y-1">
                            <h1 class="text-5xl font-extrabold text-blue-900 leading-tight">Dhiraj Kushwaha</h1>
                            <p class="text-2xl font-semibold text-gray-700">Web Developer <span class="text-lg font-normal text-gray-500">(Freelancer)</span></p>
                        </div>
                        
                       
                        <p class="text-xl text-gray-600 max-w-lg italic border-l-4 border-red-500 pl-4">
                            "I transform complex challenges into elegant, high-performing software solutions that drive business results."
                        </p>

                        <!-- Main CTA Button -->
                        <button class="bg-red-600 hover:bg-red-700 text-white text-lg font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300 focus:outline-none focus:ring-4 focus:ring-red-300">
                            Let's Connect & Build
                        </button>

                        <!-- Social/Icon Links (Placeholder) -->
                        <div class="flex space-x-4 pt-4 text-gray-500">
                            <a href="https://www.linkedin.com/in/dhiraj-kushwaha/" aria-label="LinkedIn" class="hover:text-red-600 transition duration-150">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                            </a>
                            <a href="https://www.instagram.com/dhir.xz/" aria-label="Instagram" target="_blank" rel="noopener noreferrer" class="hover:text-red-600 transition duration-150">
                            <svg xmlns="http://www.w3.org/2000/svg"
                         width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"stroke-linecap="round"stroke-linejoin="round" class="lucide lucide-instagram"> <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/> <path d="M16 11.37a4 4 0 1 1-7.87 1.26 4 4 0 0 1 7.87-1.26z"/> <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/> </svg></a>



                            <a href="https://github.com/Dhirajkushwaha3" aria-label="GitHub" class="hover:text-red-600 transition duration-150">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3-1 3-4.5 3-5.5a5.5 5.5 0 0 0-1.5-3.5 1.5 1.5 0 0 0 .1-3.5s-1.4-.5-4.6 2.5a15.4 15.4 0 0 0-5 0c-3.2-3-4.6-2.5-4.6-2.5a1.5 1.5 0 0 0 .1 3.5A5.5 5.5 0 0 0 2 13c0 1 .1 4.5 3 5.5a4.8 4.8 0 0 0-1 3.5v4"/><path d="M12 21.5V17"/><circle cx="12" cy="12" r="10"/></svg>
                            </a>
                           
                            <a href="mailto:dhirajkushwaha.dev@gmail.com" aria-label="Send Email to Dhiraj" class="hover:text-red-600 transition duration-150">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                            </a>
                        </div>
                    </div>

                    <!-- RIGHT COLUMN: Achievement Stats Cards -->
                    <div class="lg:col-span-6 pt-12 lg:pt-0">
                        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-6">

                            <!-- Card 1: Key Skill / Technology Mastery -->
                            <div class="stat-card air-1 col-span-1">
                                <h2 class="text-3xl sm:text-4xl font-extrabold text-pink-700">React/Next</h2>
                                <p class="text-sm font-medium text-gray-600 text-center mt-1">Primary Frontend Stack</p>
                            </div>

                            <!-- Card 2: Projects Completed -->
                            <div class="stat-card air-8 col-span-1">
                                <h2 class="text-3xl sm:text-4xl font-extrabold text-blue-700">5</h2>
                                <p class="text-sm font-medium text-gray-600 text-center mt-1">Projects Completed</p>
                            </div>

                            <!-- Card 3: Years of Experience -->
                            <div class="stat-card air-2-bis col-span-1">
                                <h2 class="text-3xl sm:text-4xl font-extrabold text-purple-700">Fresher</h2>
                                <p class="text-sm font-medium text-gray-600 text-center mt-1">Professional Experience</p>
                            </div>

                            <!-- Card 4: Client Satisfaction -->
                            <div class="stat-card air-2-nic col-span-1">
                                <h2 class="text-3xl sm:text-4xl font-extrabold text-cyan-700">85%</h2>
                                <p class="text-sm font-medium text-gray-600 text-center mt-1">Client Satisfaction</p>
                            </div>

                            <!-- Card 5: GitHub/Open Source Contributions -->
                            <div class="stat-card followers col-span-2 sm:col-span-1">
                                <h2 class="text-3xl sm:text-4xl font-extrabold text-emerald-700">3-4</h2>
                                <p class="text-sm font-medium text-gray-600 text-center mt-1">GitHub Commits</p>
                            </div>

                            <!-- Card 6: Average Project Turnaround Time -->
                            <div class="stat-card rating col-span-2 sm:col-span-1">
                                <h2 class="text-3xl sm:text-4xl font-extrabold text-yellow-700">4-5 Weeks</h2>
                                <p class="text-sm font-medium text-gray-600 text-center mt-1">Avg. Project Duration</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `,
        experience: `
            <!-- EXPERIENCE PAGE (Timeline) -->
            <section id="experience" class="py-16 lg:py-24 border-t border-gray-200">
                <div class="flex flex-col items-center text-center mb-12">
                    <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">My Professional Experience Timeline</h1>
                    <p class="text-xl text-gray-600 max-w-2xl">A snapshot of my professional and educational milestones.</p>
                </div>
                
                <div class="timeline">
                    <!-- Timeline Item 1 -->
                    <div class="timeline-item">
                        <h3 class="text-xl font-bold text-gray-800">2023 — Started B.Tech (CSE)</h3>
                        <p class="text-sm text-gray-500 mb-2">Academic Foundation</p>
                        <p class="text-gray-700"> Began my B.Tech in Computer Science & Engineering, building a strong foundation in programming, mathematics, and core computer science subjects.</p>
                    </div>

                    <!-- Timeline Item 2 -->
                    <div class="timeline-item">
                        <h3 class="text-xl font-bold text-gray-800">Programming & Web Development</h3>
                        <p class="text-sm text-gray-500 mb-2">Skill Building Phase</p>
                        <p class="text-gray-700"> Learned C++, HTML, CSS, and JavaScript. Started building small projects and understanding how real-world web applications are structured.</p>
                    </div>

                    <!-- Timeline Item 3 -->
                    <div class="timeline-item">
                        <h3 class="text-xl font-bold text-gray-800">2024 — Projects & DSA Focus</h3>
                        <p class="text-sm text-gray-500 mb-2">Hands-on Development</p>
                        <p class="text-gray-700">Built multiple frontend and JavaScript-based projects while actively practicing data structures and algorithms to strengthen problem-solving skills.</p>
                    </div>

                    <!-- Timeline Item 4 -->
                    <div class="timeline-item">
                        <h3 class="text-xl font-bold text-gray-800">2025 — Career Preparation</h3>
                        <p class="text-sm text-gray-500 mb-2">Growth & Direction</p>
                        <p class="text-gray-700">Focused on advanced problem solving, full-stack development concepts, and preparing for internships, placements, and competitive exams like GATE.</p>
                    </div>
                </div>
            </section>
        `,
        projects: `
            <!-- PROJECTS PAGE -->
            <section id="projects" class="py-16 lg:py-24 border-t border-gray-200">
                <div class="flex flex-col items-center text-center mb-12">
                    <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">Key Projects & Case Studies</h1>
                    <p class="text-xl text-gray-600 max-w-2xl">Showcasing impactful work across various technologies and industries.</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <!-- Project Card 1: Full-Stack E-commerce -->
                    <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">
                        <svg class="w-10 h-10 text-red-500 mb-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">FoodScroll– MERN Stack Discovery Platform</h3>
                        <p class="text-gray-600">A full-stack, media-centric platform that bridges the gap between food creators and consumers through a high-engagement video interface.</p>
                        <a href="https://food-scroll-frontend.onrender.com" class="text-red-500 hover:text-red-700 font-semibold mt-4 block">View &rarr;</a>
                    </div>
                    
                    <!-- Project Card 2: AI-Powered Analytics Dashboard -->
                    <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">
                        <svg class="w-10 h-10 text-red-500 mb-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m18 9-5 5-4-4-5 5"/></svg>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Real-time Analytics</h3>
                        <p class="text-gray-600">Developed a responsive data visualization dashboard fed by a Kafka stream, handling over 1 million events per minute.</p>
                        <a href="#" class="text-red-500 hover:text-red-700 font-semibold mt-4 block">View Repository &rarr;</a>
                    </div>
                    
                    <!-- Project Card 3: Mobile App MVP -->
                    <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">
                        <svg class="w-10 h-10 text-red-500 mb-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Startup App MVP</h3>
                        <p class="text-gray-600">Rapidly delivered a cross-platform mobile app MVP using React Native, securing $200k in seed funding for the client.</p>
                        <a href="#" class="text-red-500 hover:text-red-700 font-semibold mt-4 block">Client Testimonial &rarr;</a>
                    </div>
                </div>
            </section>
        `,
        contact: `
            <!-- CONTACT PAGE -->
           
            <section id="contact" class="py-16 lg:py-24 border-t border-gray-200">
                <div class="flex flex-col items-center text-center mb-12">
                    <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">Get in Touch</h1>
                    <p class="text-xl text-gray-600 max-w-2xl">Ready to start a project? I'd love to hear from you.</p>
                </div>
                
                <div class="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                    <form action="https://formspree.io/f/mqayqrzk" method="POST" class="space-y-6">
                        <div>
                            <label for="name" class="block text-sm font-medium text-gray-700 text-left">Name</label>
                            <input type="text" name="name" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 border focus:border-red-500 focus:ring-red-500">
                        </div>
                        <div>
                            <label for="email" class="block text-sm font-medium text-gray-700 text-left">Email</label>
                            <input type="email" name="email" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 border focus:border-red-500 focus:ring-red-500">
                        </div>
                        <div>
                            <label for="message" class="block text-sm font-medium text-gray-700 text-left">Message</label>
                            <textarea name="message" rows="4" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 border focus:border-red-500 focus:ring-red-500"></textarea>
                        </div>
                        <button type="submit" class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-4 focus:ring-red-300">
                                Send Message
                       

                    </form>
                </div>
            </section>
        `,
    };

    // --- INITIALIZATION ---
    // Inject all section HTML into the main element
    mainContent.innerHTML = sectionContent.home + sectionContent.experience + sectionContent.projects + sectionContent.contact;

    // --- ACTIVE NAVIGATION LINK LOGIC ---
    const navLinks = document.querySelectorAll('.nav-link');
    // Select all the newly injected section elements
    const sections = document.querySelectorAll('main section');
    const header = document.querySelector('header');
    
    // Function to update the active link class
    function updateActiveLink() {
        let currentSectionId = 'home'; // Default to 'home'
        const headerHeight = header.offsetHeight;
        
        sections.forEach(section => {
            // Check if the section top is above the current scroll position, factoring in the header height
            const sectionTop = section.offsetTop - headerHeight; 
            
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Loop through nav links to apply the 'active' class
        navLinks.forEach(link => {
            link.classList.remove('active');
            // Compare link's hash (e.g., '#home' -> 'home') with the current section ID
            if (link.getAttribute('href').substring(1) === currentSectionId) {
                link.classList.add('active');
            }
        });
    }

    // Initialize active link and bind to scroll event
    updateActiveLink();
    window.addEventListener('scroll', updateActiveLink);

 const timelineItems = document.querySelectorAll('.timeline-item');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target); 
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  timelineItems.forEach(item => observer.observe(item));

 
 






});


 