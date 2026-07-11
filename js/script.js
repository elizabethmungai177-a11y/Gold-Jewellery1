// Small JS for interactions and reveal animations
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', ()=>{
      navToggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
  }

  const cards = document.querySelectorAll('.card');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },{threshold:0.14});
    cards.forEach(c=>io.observe(c));
  } else {
    cards.forEach(c=>c.classList.add('in-view'));
  }

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterNote = document.getElementById('form-note');
  if(newsletterForm && newsletterNote){
    newsletterForm.addEventListener('submit', event=>{
      event.preventDefault();
      const emailInput = newsletterForm.querySelector('input[name="email"]');
      const email = emailInput ? emailInput.value.trim() : '';
      if(email){
        newsletterNote.textContent = `Thanks! We'll keep ${email} in the glow.`;
        newsletterForm.reset();
      } else {
        newsletterNote.textContent = 'Please enter a valid email address.';
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const contactNote = document.getElementById('contact-note');
  if(contactForm && contactNote){
    contactForm.addEventListener('submit', event=>{
      event.preventDefault();
      const nameInput = contactForm.querySelector('input[name="name"]');
      const emailInput = contactForm.querySelector('input[name="email"]');
      const messageInput = contactForm.querySelector('textarea[name="message"]');
      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if(!name || !email || !message){
        contactNote.textContent = 'Please complete every field before sending your message.';
        return;
      }

      contactNote.textContent = 'Message sent — thank you! We will reply soon.';
      contactForm.reset();
    });
  }

  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach(link=>{
    link.addEventListener('click', ()=>{
      if(nav.classList.contains('open')){
        nav.classList.remove('open');
        navToggle.classList.remove('open');
      }
    });
  });
})();
