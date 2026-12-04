<script setup>
import NavLink from './NavLink.vue'
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h4 class="footer-title">Shop</h4>
        <nav class="footer-nav">
          <NavLink to="/" class="footer-link">All Products</NavLink>
          <NavLink to="#" class="footer-link">Categories</NavLink>
          <NavLink to="#" class="footer-link">Brands</NavLink>
          <NavLink to="#" class="footer-link">New Arrivals</NavLink>
        </nav>
      </div>
      <div class="footer-section">
        <h4 class="footer-title">Support</h4>
        <nav class="footer-nav">
          <NavLink to="#" class="footer-link">Contact Us</NavLink>
          <NavLink to="#" class="footer-link">FAQs</NavLink>
          <NavLink to="#" class="footer-link">Shipping Info</NavLink>
          <NavLink to="#" class="footer-link">Returns</NavLink>
        </nav>
      </div>
      <div class="footer-section">
        <h4 class="footer-title">Account</h4>
        <nav class="footer-nav">
          <NavLink to="#" class="footer-link">My Account</NavLink>
          <NavLink to="#" class="footer-link">Order History</NavLink>
          <NavLink to="#" class="footer-link">Wishlist</NavLink>
          <NavLink to="#" class="footer-link">Settings</NavLink>
        </nav>
      </div>
      <div class="footer-section">
        <h4 class="footer-title">Company</h4>
        <nav class="footer-nav">
          <NavLink to="#" class="footer-link">About Us</NavLink>
          <NavLink to="#" class="footer-link">Careers</NavLink>
          <NavLink to="#" class="footer-link">Press</NavLink>
          <NavLink to="#" class="footer-link">Blog</NavLink>
        </nav>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="copyright">© 2024 Shop. All rights reserved.</p>
      <div class="social-links">
        <a href="#" class="social-link" aria-label="Facebook">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </a>
        <a href="#" class="social-link" aria-label="Twitter">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
            />
          </svg>
        </a>
        <a href="#" class="social-link" aria-label="Instagram">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--neutral-02);
  padding: 48px clamp(16px, 8vw, 256px) 24px;
  border-top: 1px solid var(--neutral-03);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 32px;
  max-width: 1280px;
  margin: 0 auto 32px;
}

.footer-title {
  font-size: var(--font-size-body-6);
  font-weight: var(--font-weight-semibold);
  color: var(--neutral-06);
  margin-bottom: 16px;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  color: var(--neutral-04);
  text-decoration: none;
  font-size: var(--font-size-body-6);
  transition: color 0.2s;
}

.footer-link:hover {
  color: var(--neutral-06);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
  border-top: 1px solid var(--neutral-03);
  max-width: 1280px;
  margin: 0 auto;
}

.copyright {
  color: var(--neutral-04);
  font-size: var(--font-size-body-7);
}

.social-links {
  display: flex;
  gap: 16px;
}

.social-link {
  color: var(--neutral-04);
  transition: color 0.2s;
}

.social-link:hover {
  color: var(--neutral-06);
}
</style>
