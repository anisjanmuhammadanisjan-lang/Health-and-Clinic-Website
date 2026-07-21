/* ==========================================================================
   CarePulse Health & Clinic - Interactive JavaScript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initDoctorFilter();
  initAppointmentModal();
  initBmiCalculator();
  initWaterCalculator();
  initFaqAccordion();
  initNewsletter();
});

/* Mobile Menu & Scroll Effects */
function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }

  // Active section scrollSpy
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });
}

/* Doctors Specialty Filtering */
function initDoctorFilter() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const doctorCards = document.querySelectorAll('.doctor-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      doctorCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* Appointment Modal & Ticket Pass Generation */
function initAppointmentModal() {
  const modalOverlay = document.getElementById('appointmentModal');
  const modalContainer = document.getElementById('modalContainer');
  const openBtns = document.querySelectorAll('.js-open-booking');
  const closeBtn = document.getElementById('closeModal');
  const bookingForm = document.getElementById('bookingForm');
  const ticketPass = document.getElementById('ticketPass');
  const selectDoctorBtnBtns = document.querySelectorAll('.js-book-doctor');

  function openModal() {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(() => {
      bookingForm.style.display = 'block';
      ticketPass.style.display = 'none';
    }, 300);
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Pre-select doctor if clicked from doctor card
  selectDoctorBtnBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const docName = btn.getAttribute('data-doctor');
      const docDept = btn.getAttribute('data-dept');
      openModal();
      
      const deptSelect = document.getElementById('bookDepartment');
      const docSelect = document.getElementById('bookDoctor');
      if (deptSelect) deptSelect.value = docDept;
      if (docSelect) docSelect.value = docName;
    });
  });

  // Handle Form Submit & Generate Digital Pass Ticket
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('patientName').value.trim();
      const phone = document.getElementById('patientPhone').value.trim();
      const dept = document.getElementById('bookDepartment').value;
      const doctor = document.getElementById('bookDoctor').value;
      const date = document.getElementById('bookDate').value;
      const time = document.getElementById('bookTime').value;

      if (!name || !phone || !date || !time) {
        showToast('⚠️ Please fill in all required fields!', 'warning');
        return;
      }

      // Generate Reference Code
      const refCode = 'CP-' + Math.floor(100000 + Math.random() * 900000);

      // Populate Ticket
      document.getElementById('tRef').innerText = refCode;
      document.getElementById('tName').innerText = name;
      document.getElementById('tDept').innerText = dept;
      document.getElementById('tDoctor').innerText = doctor;
      document.getElementById('tDateTime').innerText = `${date} at ${time}`;

      // Switch view to Ticket
      bookingForm.style.display = 'none';
      ticketPass.style.display = 'block';

      showToast('🎉 Appointment Confirmed Successfully!', 'success');
    });
  }

  const printBtn = document.getElementById('printTicketBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* BMI Calculator */
function initBmiCalculator() {
  const bmiForm = document.getElementById('bmiForm');
  const resultBox = document.getElementById('bmiResultBox');
  const valDisplay = document.getElementById('bmiVal');
  const statusDisplay = document.getElementById('bmiStatus');

  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const weight = parseFloat(document.getElementById('bmiWeight').value);
      const heightCm = parseFloat(document.getElementById('bmiHeight').value);

      if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
        showToast('Please enter valid height and weight values', 'warning');
        return;
      }

      const heightM = heightCm / 100;
      const bmi = (weight / (heightM * heightM)).toFixed(1);

      valDisplay.innerText = bmi;

      let status = '';
      let color = '';

      if (bmi < 18.5) {
        status = 'Underweight (Consider nutritional consult)';
        color = '#38bdf8';
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        status = 'Normal Weight (Optimal Health)';
        color = '#4ade80';
      } else if (bmi >= 25 && bmi <= 29.9) {
        status = 'Overweight (Recommend active regime)';
        color = '#fbbf24';
      } else {
        status = 'Obese (Medical consultation advised)';
        color = '#f87171';
      }

      statusDisplay.innerText = status;
      statusDisplay.style.color = color;
      resultBox.classList.add('active');

      showToast('BMI Calculated Successfully!', 'info');
    });
  }
}

/* Daily Water Requirement Calculator Widget */
function initWaterCalculator() {
  const form = document.getElementById('waterForm');
  const resBox = document.getElementById('waterResultBox');
  const resVal = document.getElementById('waterVal');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById('waterWeight').value);
      if (!weight || weight <= 0) return;

      // Approx 35ml per kg of body weight
      const liters = ((weight * 35) / 1000).toFixed(1);
      resVal.innerText = `${liters} Liters / day (${Math.round(liters * 4)} Glasses)`;
      resBox.classList.add('active');
    });
  }
}

/* FAQ Accordion */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      faqItems.forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* Newsletter Subscription */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input').value;
      if (email) {
        showToast('Subscribed to CarePulse Health Insights!', 'success');
        form.reset();
      }
    });
  }
}

/* Toast System */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
