/**
 * Cookie Banner functionality
 * Shows cookie consent banner and handles user interaction
 */

class CookieBanner {
  constructor() {
    this.banner = document.getElementById('cookieBanner');
    this.closeButton = document.getElementById('cookieBannerClose');
    this.cookieName = 'cookie_consent';
    this.cookieExpiry = 365; // days

    if (!this.banner) {
      return;
    }

    this.init();
  }

  init() {
    // Check if user already gave consent
    if (this.getCookie(this.cookieName)) {
      this.hideBanner();
      return;
    }

    // Show banner after a short delay
    setTimeout(() => {
      this.showBanner();
    }, 500);

    // Bind close button event
    if (this.closeButton) {
      this.closeButton.addEventListener('click', () => {
        this.acceptCookies();
      });
    }

    // Close on click outside (optional)
    this.banner.addEventListener('click', (e) => {
      if (e.target === this.banner) {
        this.acceptCookies();
      }
    });
  }

  showBanner() {
    if (this.banner) {
      this.banner.classList.add('active');
    }
  }

  hideBanner() {
    if (this.banner) {
      this.banner.classList.remove('active');
      setTimeout(() => {
        if (this.banner) {
          this.banner.style.display = 'none';
        }
      }, 300);
    }
  }

  acceptCookies() {
    this.setCookie(this.cookieName, 'accepted', this.cookieExpiry);
    this.hideBanner();
  }

  setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/;SameSite=Lax`;
  }

  getCookie(name) {
    const nameEQ = `${name}=`;
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') {
        c = c.substring(1, c.length);
      }
      if (c.indexOf(nameEQ) === 0) {
        return c.substring(nameEQ.length, c.length);
      }
    }
    return null;
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new CookieBanner();
});

// Export for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CookieBanner;
}


