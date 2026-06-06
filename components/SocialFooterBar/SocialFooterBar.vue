<template>
  <footer class="social-bar">
    <div class="social-bar-bg social-bar-text-center">
      <div class="social-bar-row">
        <div class="social-bar-col">
          <p>© {{currentDate.getFullYear()}} ELSA. All Rights Reserved&nbsp;&nbsp; | &nbsp;&nbsp;<a href="/privacy" target="_blank">Privacy</a></p>
        </div>
        <div class="social-bar-col">
          <div class="social-bar-row float-desk-right">
            <p>
              <a href="https://www.facebook.com/elsaspeak/" target="_blank"><img class="lazy" src="https://d1t11jpd823i7r.cloudfront.net/homepage/facebook.png"></a>
              <a href="https://www.instagram.com/elsa_speak/" target="_blank"><img class="lazy" src="https://d1t11jpd823i7r.cloudfront.net/homepage/instagram.png"></a>
              <a href="https://twitter.com/elsa_speak?lang=en" target="_blank"><img class="lazy" src="https://d1t11jpd823i7r.cloudfront.net/homepage/twitter.png"></a>
              <a href="https://www.youtube.com/channel/UC-ytFRrtZ2s3xASXa47VDiQ" target="_blank"><img class="lazy" src="https://d1t11jpd823i7r.cloudfront.net/homepage/youtube.png"></a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
<script>
export default {
  data () {
    return {
      currentDate: new Date()
    }
  }
}
</script>
<style lang="css" scoped>
a {
    color: #FFFFFF;
    text-decoration: none;
    background-color: transparent;
}

a:hover {
    color: #0056b3;
    text-decoration: underline;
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
  padding: 0.5rem 0.93750rem;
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
</style>
