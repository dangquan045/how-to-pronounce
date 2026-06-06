<template>
  <section id="body-section">
    <div class="footer-section">
      <div class="logos-desktop">
        <div class="my-4">
          <a id="footer-nav-home" href="https://elsaspeak.com/en/product">
            <img class="lazy" src="https://d1t11jpd823i7r.cloudfront.net/homepage/logo.png" alt="logo">
          </a>
        </div>
        <div class="downloads-container">
          <a href="https://elsaspeak.onelink.me/A06P/f60ywkmm" id="download-ios-footer" class="app-download-CTA" target="_blank" @click="$emit('click-CTA', 'footer')">
            <img src="https://d1t11jpd823i7r.cloudfront.net/homepage/Appstore.png" class="appstore lazy"></a>
          <a href="https://elsaspeak.onelink.me/l4WW/irbqia6t"  id="download-android-footer"  class="ml-3 app-download-CTA" target="_blank" @click="$emit('click-CTA', 'footer')">
            <img src="https://d1t11jpd823i7r.cloudfront.net/homepage/GooglePlay.png" class="googleplay lazy">
          </a>
        </div>
      </div>
      <div class="footer-menu-row">
        <div class="footer-menu individuals-col">
          <p class="footer-text">
            For Individuals
          </p>
          <p class="footer-sub-text">
            <a href="/en/product" target="_blank">ELSA Subscriptions</a>
          </p>
        </div>
        <div class="footer-menu org-col">
          <p class="footer-text">
            For Organizations
          </p>
          <p class="footer-sub-text">
            <a href="/en/english-for-schools/homepage" target="_blank">English for Schools</a>
          </p>
          <p class="footer-sub-text">
            <a href="/en/english-for-companies/homepage" target="_blank">English for Companies</a>
          </p>
          <p class="footer-sub-text">
            <a href="/en/elsa-api" target="_blank">ELSA API</a>
          </p>
        </div>
        <div class="footer-menu company-col">
          <p class="footer-text">
            Company
          </p>
          <p class="footer-sub-text">
            <a href="/introduce" target="_blank">About Us</a>
          </p>
          <p class="footer-sub-text">
            <a href="/careers" target="_blank">Careers</a>
          </p>
          <p class="footer-sub-text">
            <a href="/en/creators" target="_blank">Creators Program</a>
          </p>
          <p class="footer-sub-text">
            <a href="/blog" target="_blank">Blog</a>
          </p>
        </div>
        <div class="footer-menu">
          <p class="footer-text">
            Customer Help
          </p>
          <p class="footer-sub-text">
            <a href="/en/faqs" target="_blank">FAQs</a>
          </p>
          <p class="footer-sub-text">
            <a href="/en/contact" target="_blank">Contact Us</a>
          </p>
          <p class="footer-sub-text">
            <a href="/app/activate-voucher-code" target="_blank">Activate Voucher Code</a>
          </p>
          <p class="footer-sub-text">
            <a href="/en/redeem-promo-code" target="_blank">Redeem Promo Code</a>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  mounted () {
    const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
    const AppDownloadCTA = document.querySelectorAll('.app-download-CTA')
    if (width >= 840) {
      for (let i = 0; i < AppDownloadCTA.length; i++) {
        AppDownloadCTA[i].removeAttribute('href')
      }
    }
  }
}
</script>
<style lang="css" scoped>
*,
::after,
::before {
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
}

a {
    color: #FFFFFF;
    text-decoration: none;
    background-color: transparent;
}

a:hover {
    color: #0056b3;
    text-decoration: underline;
}

#body-section {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    margin-bottom: -1px;
}

.footer-section {
    margin-top: 2rem;
    margin-bottom: 2rem;
    width: 100%;
    max-width: 1111px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
}

.footer-section .logos-desktop {
    position: relative;
    width: 100%;
    padding-left: 15px;
}

.footer-section .logos-desktop .my-4 {
    margin-bottom: 1.5rem;
}

.footer-section .logos-desktop .ml-3 {
    margin-left: 15px;
}

.footer-section .logos-desktop .downloads-container {
    display: inline-block;
}

.footer-section .downloads-ios-mobile,
.footer-section .downloads-android-mobile {
    margin-bottom: 1.5rem;
    -webkit-box-flex: 0;
    -ms-flex: 0 0 20%;
    flex: 0 0 20%;
    max-width: 20%;
    position: relative;
    text-align: left;
}

.footer-section .downloads-ios-mobile {
    padding-left: 15px;
}

.float-desk-right {
    float: right;
}

.footer-menu p {
    margin: 0;
}

.footer-menu .footer-text {
    font-size: 1.25rem;
    line-height: 2rem;
    font-weight: 500;
    color: #F4F5F7;
    margin-bottom: 24px;
}

.footer-menu .footer-sub-text {
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: 500;
    opacity: 0.8;
    margin: 0.75rem 0;
    color: #EEEFF4;
}

.footer-sub-text span {
    font-size: 8.5rem;
    line-height: 1.25rem;
}

#body-section .appstore {
    width: 141px;
}
#body-section .googleplay {
    width: 157px;
}

.newsletter {
    background: #ffffff26;
    border-radius: 123px;
    width: 316px;
    display: inline-block;
}

.newsletter input {
    background: #ffffff00;
    border-radius: 123px;
    border: none;
    color: white;
    line-height: 1.4rem;
    font-size: 1rem;
    font-weight: 500;
    padding: 0.75rem 1.5rem;
    opacity: 0.8;
}

.newsletter input:focus-visible {
    border: none;
}

.newsletter img {
    float: right;
    margin-top: 0.75rem;
    margin-right: 1rem;
}

::-webkit-input-placeholder {
    /* Edge */
    color: white;
}

:-ms-input-placeholder {
    /* Internet Explorer */
    color: white;
}

::-ms-input-placeholder {
    color: white;
}

::placeholder {
    color: white;
}

#body-section {
    background: #181349;
    background-position: top;
    background-size: cover;
    background-repeat: no-repeat;
    width: 100%;
    text-align: left;
}

.social-bar {
  width: 100%;
}

.social-bar-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}

@media (max-width: 768px) {
  .social-bar-row {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }
}

.social-bar-col {
  -ms-flex: 0 0 100%;
  -webkit-box-flex: 0;
  flex: 0 0 100%;
  max-width: 100%;
}

@media (min-width: 577px) {
  .social-bar-col {
    -ms-flex: 0 0 100%;
    -webkit-box-flex: 0;
    flex: 0 0 100%;
    max-width: 100%;
  }
}

@media (min-width: 769px) {
  .social-bar-col {
    -ms-flex: 0 0 50%;
    -webkit-box-flex: 0;
    flex: 0 0 50%;
    max-width: 50%;
  }
}

@media (min-width: 992px) {
  .social-bar-col {
  -ms-flex: 0 0 50%;
  -webkit-box-flex: 0;
      flex: 0 0 50%;
  max-width: 50%;
  }
}

.social-bar-bg {
  background-color: #0C0A28;
  padding: 0rem 8.25rem;
  height: auto;
  font-size: 0.85rem;
  line-height: 1.25rem;
  color: white;
}

@media (max-width: 1399px) {
  .social-bar-bg {
  padding: 0.5rem 5.25rem;
  }
}

@media (max-width: 1300px) {
  .social-bar-bg {
  padding: 0.5rem 2.25rem;
  }
}

@media (max-width: 1200px) {
  .social-bar-bg {
  padding: 0.5rem 0.9375rem;
  }
}

.social-bar-bg p {
  opacity: 0.8;
  padding-top: 1rem;
  margin-top: 0;
}

@media (max-width: 1100px) {
  .social-bar-bg p {
  padding-left: 1rem;
  }
}

.social-bar-bg a {
  margin-right: 24px;
}

.footer-text-center {
  text-align: center !important;
}

.float-desk-right {
  float: right;
}

@media (max-width: 767px) {
  .float-desk-right {
  float: none;
  -webkit-box-pack: center;
    -ms-flex-pack: center;
      justify-content: center;
  }
}
  .footer-section .logos-desktop {
      padding-left: 0;
      max-width: 318px;
  }

.footer-menu-row {
  display: flex;
  justify-content: space-between;
  max-width: 716px;
  width: 100%;
}

@media (max-width: 1160px) {
    .footer-section {
        justify-content: space-around;
    }
}

@media (max-width: 1121px) {
    .footer-menu-row {
      flex-wrap: wrap;
      max-width: 350px;
      align-content: flex-start;
    }
    .footer-menu {
      width: 50%;
    }
    .footer-section {
      margin-bottom: 3.2rem;
    }
}

@media (max-width: 714px) {

    .footer-menu .footer-text {
        font-size: 1.125rem;
        line-height: 1.5rem;
        margin: 0 0 1.5rem;
    }

    .footer-menu .footer-sub-text {
        font-size: 0.875rem;
        line-height: 1.375rem;
        margin: 1.5rem 0;
    }

    .footer-menu .footer-sub-text span {
        font-size: 0.85rem;
        line-height: 1.25rem;
    }
}

@media (max-width: 714px) {
  .footer-section {
      flex-direction: column;
      max-width: 400px;
  }
  #body-section {
    display: flex;
      align-items: center;
  }
  .footer-menu {
    margin-top: 2rem;
  }
}

@media (max-width: 432px) {
  .footer-section {
      flex-direction: column;
      max-width: 320px;
  }
}
</style>
