(function(){
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  
  // Preloader with enhanced animation
  setTimeout(() => {
    const preloader = $('#preloader');
    preloader.style.opacity = '0';
    setTimeout(() => preloader.style.display = 'none', 500);
  }, 2000);
  
  // Enhanced Theme Toggle
const html = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// Initialize theme
let isDark = localStorage.getItem('theme') === 'dark';
if (isDark) html.classList.add('dark');
themeIcon.textContent = isDark ? '☀️' : '🌙';

// Function to show toast (simple version)
function toast(message, type = 'info') {
  const toastEl = document.createElement('div');
  toastEl.textContent = message;
  toastEl.className = `fixed bottom-6 right-6 px-4 py-2 rounded shadow-lg text-white ${
    type === 'success' ? 'bg-green-500' : 'bg-gray-700'
  } transition-opacity duration-300 opacity-90`;
  document.body.appendChild(toastEl);
  setTimeout(() => toastEl.remove(), 2000);
}

// Toggle theme
themeToggleBtn?.addEventListener('click', () => {
  isDark = !isDark;
  
  // Animate theme change
  document.body.style.transition = 'background 0.3s, color 0.3s';
  html.classList.toggle('dark');
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');

  toast('Theme changed!', 'success');

  setTimeout(() => {
    document.body.style.transition = '';
  }, 300);
});

  
  // Enhanced Mobile Menu
  $('#mobile-menu-btn')?.addEventListener('click', () => {
    const menu = $('#mobile-menu');
    menu.classList.toggle('hidden');
    const btn = $('#mobile-menu-btn');
    btn.style.transform = menu.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(90deg)';
  });
  
  // Smooth Scroll with offset
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = $(link.getAttribute('href'));
      if(target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
      $('#mobile-menu').classList.add('hidden');
    });
  });
  
  // Enhanced Counters with easing
  const animateCounter = (el) => {
    const target = +el.dataset.target;
    const duration = 2000;
    const start = performance.now();
    
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOutQuart * target);
      
      el.textContent = current.toLocaleString();
      
      if(progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target.toLocaleString();
      }
    };
    
    requestAnimationFrame(updateCounter);
  };
  
  // Intersection Observer for counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  });
  
  $$('[data-counter]').forEach(el => counterObserver.observe(el));
  
  // Enhanced Typed Text with more phrases
  const phrases = [
    'I build delightful web apps.',
    'I create amazing user experiences.',
    'I ship quality code.',
    'I solve real problems.',
    'I craft digital solutions.',
    'I optimize performance.',
    'I ensure accessibility.',
    'I deliver excellence.'
  ];
  
  let phraseIndex = 0, charIndex = 0, isDeleting = false;
  const typedEl = $('#typed-text');
  
  function type() {
    const current = phrases[phraseIndex];
    typedEl.textContent = current.slice(0, charIndex);
    
    if(!isDeleting) {
      charIndex++;
      if(charIndex > current.length) {
        isDeleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      charIndex--;
      if(charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(type, isDeleting ? 50 : 100);
  }
  type();
  
  // Enhanced Projects with real demo links
  const projects = [
    { 
      title: 'E-Commerce Platform', 
      type: 'fullstack', 
      img: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop', 
      desc: 'Complete shopping solution with payment integration and admin dashboard', 
      tech: 'React, Node.js, MongoDB, Stripe',
      demo: 'https://demo-ecommerce.netlify.app',
      github: 'https://github.com/username/ecommerce-demo',
      featured: true
    },
    { 
      title: 'Social Media App', 
      type: 'web', 
      img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop', 
      desc: 'Real-time social networking platform with chat and media sharing', 
      tech: 'React, Firebase, Socket.io',
      demo: 'https://social-demo.vercel.app',
      github: 'https://github.com/username/social-app',
      featured: true
    },
    { 
      title: 'Task Manager Pro', 
      type: 'web', 
      img: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop', 
      desc: 'Advanced project management tool with team collaboration', 
      tech: 'Vue.js, Express, PostgreSQL',
      demo: 'https://taskmanager-demo.netlify.app',
      github: 'https://github.com/username/task-manager',
      featured: false
    },
    { 
      title: 'Weather Dashboard', 
      type: 'web', 
      img: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop', 
      desc: 'Beautiful weather forecast app with location-based data', 
      tech: 'React, OpenWeather API, Chart.js',
      demo: 'https://weather-dashboard-demo.netlify.app',
      github: 'https://github.com/username/weather-app',
      featured: false
    },
    { 
      title: 'Fitness Tracker', 
      type: 'mobile', 
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop', 
      desc: 'Track workouts, nutrition, and health metrics', 
      tech: 'React Native, Firebase',
      demo: 'https://fitness-tracker-demo.netlify.app',
      github: 'https://github.com/username/fitness-app',
      featured: false
    },
    { 
      title: 'Blog CMS', 
      type: 'fullstack', 
      img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop', 
      desc: 'Content management system with rich text editor', 
      tech: 'Next.js, PostgreSQL, Prisma',
      demo: 'https://blog-cms-demo.vercel.app',
      github: 'https://github.com/username/blog-cms',
      featured: true
    },
    { 
      title: 'Crypto Dashboard', 
      type: 'web', 
      img: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&h=400&fit=crop', 
      desc: 'Real-time cryptocurrency tracker with portfolio management', 
      tech: 'React, WebSocket, Chart.js',
      demo: 'https://crypto-dashboard-demo.netlify.app',
      github: 'https://github.com/username/crypto-dashboard',
      featured: false
    },
    { 
      title: 'Food Delivery', 
      type: 'mobile', 
      img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop', 
      desc: 'Restaurant ordering app with real-time tracking', 
      tech: 'React Native, Node.js, MongoDB',
      demo: 'https://food-delivery-demo.netlify.app',
      github: 'https://github.com/username/food-delivery',
      featured: false
    },
    { 
      title: 'Portfolio Builder', 
      type: 'web', 
      img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop', 
      desc: 'Create stunning portfolios with drag-and-drop builder', 
      tech: 'React, Tailwind, Framer Motion',
      demo: 'https://portfolio-builder-demo.netlify.app',
      github: 'https://github.com/username/portfolio-builder',
      featured: true
    }
  ];
  
  function renderProjects(filter = 'all') {
    const grid = $('#projects-grid');
    grid.innerHTML = '';
    
    const filteredProjects = projects.filter(p => filter === 'all' || p.type === filter);
    
    filteredProjects.forEach((p, index) => {
      const projectEl = document.createElement('div');
      projectEl.className = 'card group cursor-pointer project-card';
      projectEl.style.animationDelay = `${index * 100}ms`;
      projectEl.innerHTML = `
        <div class="relative overflow-hidden rounded-lg mb-4">
          <img src="${p.img}" alt="${p.title}" class="w-full h-48 object-cover transition-transform group-hover:scale-110 duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          ${p.featured ? '<div class="absolute top-3 left-3 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">⭐ Featured</div>' : ''}
          <div class="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div class="flex gap-2">
              <a href="${p.demo}" target="_blank" class="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs hover:bg-white/30 transition-colors">🚀 Live Demo</a>
              <a href="${p.github}" target="_blank" class="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs hover:bg-white/30 transition-colors">📁 Code</a>
            </div>
          </div>
        </div>
        <h3 class="text-lg font-bold mb-2">${p.title}</h3>
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-3">${p.desc}</p>
        <div class="flex flex-wrap gap-1 mb-4">
          ${p.tech.split(', ').map(t => `<span class="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">${t}</span>`).join('')}
        </div>
        <div class="flex gap-2">
          <a href="${p.demo}" target="_blank" class="btn btn-primary text-sm flex-1 text-center">Live Demo</a>
          <a href="${p.github}" target="_blank" class="btn btn-outline text-sm flex-1 text-center">View Code</a>
        </div>
      `;
      grid.appendChild(projectEl);
    });
  }
  renderProjects();
  
  $$('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
      toast(`Showing ${btn.dataset.filter} projects`, 'info');
    });
  });
  
  // Enhanced Blog with real content
  const posts = [
    { 
      title: 'Building Modern Web Apps with React 18', 
      category: 'tech', 
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop', 
      date: '2024-01-15', 
      excerpt: 'Learn the latest techniques for building scalable web applications with React 18 and modern hooks',
      readTime: '8 min read',
      url: 'https://dev.to/username/react-18-guide'
    },
    { 
      title: 'CSS Grid vs Flexbox: Complete Guide', 
      category: 'tutorials', 
      img: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&h=400&fit=crop', 
      date: '2024-01-10', 
      excerpt: 'Complete guide to modern CSS Grid layouts and when to use them over Flexbox',
      readTime: '12 min read',
      url: 'https://css-tricks.com/grid-vs-flexbox'
    },
    { 
      title: 'JavaScript Best Practices for 2024', 
      category: 'tech', 
      img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop', 
      date: '2024-01-05', 
      excerpt: 'Write cleaner and more maintainable JavaScript code with these modern best practices',
      readTime: '10 min read',
      url: 'https://javascript.info/best-practices'
    },
    { 
      title: 'React Hooks Deep Dive', 
      category: 'tutorials', 
      img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop', 
      date: '2023-12-28', 
      excerpt: 'Master React Hooks with practical examples and advanced patterns',
      readTime: '15 min read',
      url: 'https://reactjs.org/docs/hooks-intro.html'
    },
    { 
      title: 'Node.js Performance Optimization', 
      category: 'tech', 
      img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop', 
      date: '2023-12-20', 
      excerpt: 'Optimize your Node.js applications for better performance and scalability',
      readTime: '9 min read',
      url: 'https://nodejs.org/en/docs/guides/performance'
    },
    { 
      title: 'Tailwind CSS Advanced Techniques', 
      category: 'tutorials', 
      img: 'https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?w=600&h=400&fit=crop', 
      date: '2023-12-15', 
      excerpt: 'Build beautiful UIs faster with advanced Tailwind CSS techniques and plugins',
      readTime: '11 min read',
      url: 'https://tailwindcss.com/docs/utility-first'
    }
  ];
  
  function renderBlog(filter = 'all') {
    const grid = $('#blog-grid');
    grid.innerHTML = '';
    
    const filteredPosts = posts.filter(p => filter === 'all' || p.category === filter);
    
    filteredPosts.forEach((p, index) => {
      const postEl = document.createElement('div');
      postEl.className = 'card group cursor-pointer blog-card';
      postEl.style.animationDelay = `${index * 100}ms`;
      postEl.innerHTML = `
        <div class="relative overflow-hidden rounded-lg mb-4">
          <img src="${p.img}" alt="${p.title}" class="w-full h-48 object-cover transition-transform group-hover:scale-110 duration-500">
          <div class="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">${p.category}</div>
        </div>
        <h3 class="text-lg font-bold mb-2">${p.title}</h3>
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-3">${p.excerpt}</p>
        <div class="flex justify-between items-center text-xs text-slate-500">
          <span>${p.date}</span>
          <span>${p.readTime}</span>
        </div>
        <a href="${p.url}" target="_blank" class="block mt-4 text-blue-600 hover:text-blue-800 font-semibold">Read More →</a>
      `;
      grid.appendChild(postEl);
    });
  }
  renderBlog();
  
  $$('[data-blog-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-blog-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderBlog(btn.dataset.blogFilter);
      toast(`Showing ${btn.dataset.blogFilter} posts`, 'info');
    });
  });
  
  // Enhanced Testimonials
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Inc',
      content: 'Alex delivered an exceptional e-commerce platform that exceeded our expectations. The attention to detail and user experience is outstanding.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      name: 'Deepa Rawat',
      role: 'CTO',
      company: 'InnovateLab',
      content: 'Working with Alex was a game-changer for our project. His technical expertise and communication skills are top-notch.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      name: 'Maria D',
      role: 'Product Manager',
      company: 'Digital Solutions',
      content: 'The mobile app Alex developed for us has been a huge success. Users love the intuitive interface and smooth performance.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 5
    }
  ];
  
  let currentTestimonial = 0;
  
  function renderTestimonials() {
    const slider = $('#testimonials-slider');
    slider.innerHTML = '';
    
    testimonials.forEach((t, index) => {
      const testimonialEl = document.createElement('div');
      testimonialEl.className = 'min-w-full px-4';
      testimonialEl.innerHTML = `
        <div class="card p-8 text-center max-w-2xl mx-auto">
          <img src="${t.avatar}" alt="${t.name}" class="w-20 h-20 rounded-full mx-auto mb-6 object-cover">
          <div class="text-4xl mb-6">${'⭐'.repeat(t.rating)}</div>
          <p class="text-lg mb-6 italic">"${t.content}"</p>
          <div class="font-bold text-xl">${t.name}</div>
          <div class="text-slate-600 dark:text-slate-400">${t.role} at ${t.company}</div>
        </div>
      `;
      slider.appendChild(testimonialEl);
    });
    
    updateTestimonialPosition();
  }
  
  function updateTestimonialPosition() {
    const slider = $('#testimonials-slider');
    slider.style.transform = `translateX(-${currentTestimonial * 100}%)`;
  }
  
  $('#prev-testimonial')?.addEventListener('click', () => {
    currentTestimonial = Math.max(0, currentTestimonial - 1);
    updateTestimonialPosition();
  });
  
  $('#next-testimonial')?.addEventListener('click', () => {
    currentTestimonial = Math.min(testimonials.length - 1, currentTestimonial + 1);
    updateTestimonialPosition();
  });
  
  renderTestimonials();
  
  // Auto-rotate testimonials
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonialPosition();
  }, 5000);
  
  // Enhanced Contact Form
  $('#contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const phone = $('#phone').value.trim();
    const message = $('#message').value.trim();
    
    if(!name || !email || !message) {
      toast('Please fill in all required fields', 'error');
      return;
    }
    
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast('Please enter a valid email address', 'error');
      return;
    }
    
    // Simulate form submission
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      toast('Message sent successfully! I\'ll get back to you soon.', 'success');
      e.target.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
  
  // Enhanced Toast Function
  function toast(message, type = 'default') {
    const div = document.createElement('div');
    div.className = `toast ${type}`;
    div.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="text-lg">${type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'info' ? 'ℹ️' : '📢'}</span>
        <span>${message}</span>
      </div>
    `;
    $('#toasts').appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transform = 'translateX(100%)';
      setTimeout(() => div.remove(), 300);
    }, 3000);
  }
  
  // Enhanced Back to Top
  const backBtn = $('#back-to-top');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 500) {
      backBtn.classList.remove('hidden');
    } else {
      backBtn.classList.add('hidden');
    }
  });
  
  backBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  
  // Year
  $('#year').textContent = new Date().getFullYear();
  
  // Copy Email
  $('#copy-email')?.addEventListener('click', e => {
    e.preventDefault();
    navigator.clipboard.writeText('alex@example.com');
    toast('Email copied to clipboard!', 'success');
  });
  
  // Download Resume
  $('#download-resume')?.addEventListener('click', e => {
    e.preventDefault();
    toast('Resume download started!', 'success');
    // In a real app, you would trigger an actual download
  });
  
  // Enhanced Particles
  if(window.particlesJS) {
    particlesJS('particles', {
      particles: {
        number: { value: 60 },
        color: { value: '#3b82f6' },
        shape: { type: 'circle' },
        opacity: { value: 0.3 },
        size: { value: 4 },
        line_linked: { 
          enable: true, 
          distance: 150, 
          color: '#3b82f6', 
          opacity: 0.2, 
          width: 1 
        },
        move: { 
          enable: true, 
          speed: 1.5,
          direction: 'none',
          random: true,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'repulse' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          repulse: { distance: 100, duration: 0.4 },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
  }
  
  // AOS Init with custom settings
  if(window.AOS) {
    AOS.init({ 
      once: true, 
      duration: 1000,
      easing: 'ease-out-cubic',
      offset: 100,
      delay: 100
    });
  }
  
  // Skill bars animation
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        const skillFill = entry.target.querySelector('.skill-fill');
        const width = skillFill.dataset.width;
        setTimeout(() => {
          skillFill.style.width = width;
        }, 200);
        skillObserver.unobserve(entry.target);
      }
    });
  });
  
  $$('.skill-item').forEach(el => skillObserver.observe(el));
  
  // Add loading states to buttons
  $$('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
      if(this.type === 'submit') {
        this.classList.add('loading');
        setTimeout(() => this.classList.remove('loading'), 2000);
      }
    });
  });
  
  // Add hover effects to cards
  $$('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px) scale(1.02)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Add click animations
  $$('button, .btn').forEach(btn => {
    btn.addEventListener('click', function() {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
  
  // Performance monitoring
  window.addEventListener('load', () => {
    const loadTime = performance.now();
    if(loadTime > 3000) {
      toast('Page loaded slowly. Consider optimizing.', 'info');
    }
  });
  
  // Error handling
  window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
    toast('An error occurred. Please refresh the page.', 'error');
  });
  
  // Add keyboard navigation
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') {
      $('#mobile-menu').classList.add('hidden');
    }
  });
  
  console.log('🚀 Portfolio website loaded successfully!');
})();