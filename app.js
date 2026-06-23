// Modal Functions
function openOrderModal() {
  const modal = document.getElementById('order-modal');
  if (modal) {
    modal.classList.add('active');
  }
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (modal) {
    modal.classList.remove('active');
  }
}

// Close modal when clicking outside content
window.onclick = function(event) {
  const modal = document.getElementById('order-modal');
  if (event.target === modal) {
    closeOrderModal();
  }
}

// Submit Order Form
function submitOrder(e) {
  e.preventDefault();
  
  const name = document.getElementById('order-name').value;
  const pharma = document.getElementById('order-pharma').value;
  const phone = document.getElementById('order-phone').value;
  const address = document.getElementById('order-address').value;
  
  // Show beautiful notification
  showToastNotification(`شكراً دكتور ${name}! تم إرسال طلب التفعيل لصيدلية "${pharma}" بنجاح. سنتواصل معك على الرقم ${phone} لتأكيد الدفع والتفعيل خلال دقائق. 🟢`);
  
  // Reset form and close
  document.getElementById('order-form').reset();
  closeOrderModal();
}

// Simple Toast Notification Helper
function showToastNotification(message) {
  // Check if container exists, else create
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.position = 'fixed';
    container.style.bottom = '20px';
    container.style.left = '20px';
    container.style.zIndex = '9999';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '10px';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.style.background = '#00BFA5';
  toast.style.color = '#0A111F';
  toast.style.padding = '16px 24px';
  toast.style.borderRadius = '12px';
  toast.style.fontWeight = 'bold';
  toast.style.boxShadow = '0 10px 25px rgba(0, 191, 165, 0.3)';
  toast.style.fontSize = '14px';
  toast.style.direction = 'rtl';
  toast.style.maxWidth = '350px';
  toast.style.animation = 'slideIn 0.3s ease forwards';
  
  toast.textContent = message;
  container.appendChild(toast);
  
  // Add slideIn animation style if not present
  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.innerHTML = `
      @keyframes slideIn {
        from { transform: translateX(-100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(-100%); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 6000);
}

// Interactive Features Tab Switcher & FAQ Accordion
document.addEventListener('DOMContentLoaded', () => {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons and panes
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      // Add active class to current button and corresponding pane
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // FAQ Accordion Toggle
  // FAQ Accordion Toggle
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all other FAQ items
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        const answer = i.querySelector('.faq-answer');
        if (answer) {
          answer.style.maxHeight = null;
        }
      });
      
      if (!isActive) {
        item.classList.add('active');
        const answer = item.querySelector('.faq-answer');
        if (answer) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      }
    });
  });

  // Mobile Menu Toggle
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
});

