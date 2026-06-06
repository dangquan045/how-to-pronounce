<template>
  <div class="testimonials">
    <p class="title">
      Anybody can speak <br> English with confidence
    </p>
    <no-ssr>
      <carousel
        :autoplay="false"
        :loop="true"
        :responsive="responsive"
      >
        <div v-for="quote, index in quotes" :key="index" class="post-slide">
          <div class="post-content">
            <div class="post-img">
              <img :src="doubleQuote" class="double-quote">
            </div>
            <p class="post-description">
              {{ quote.description }}
            </p>
            <p class="post-name">
              {{ quote.name }}
            </p>
          </div>
        </div>
      </carousel>
    </no-ssr>
  </div>
</template>

<script>
import doubleQuote from '@/assets/img/double-quote.svg'
import mobileBackground from '@/assets/img/section_bg_mobile_1.svg'
export default {
  data () {
    return {
      doubleQuote,
      mobileBackground,
      responsive: { 0: { items: 1 }, 600: { items: 2 }, 992: { items: 3 }, 1300: { items: 4 } },
      quotes: [
        {
          description: 'I never thought I would be able to get rid of my strong Chinese accent... Then I discovered this app. It helped me identify issues with my pronunciation that I was not aware of... There’s already a vast improvement with my speech.',
          name: 'Guany'
        },
        {
          description: 'I love this app!! It helps me speak English fluently and fix my strong accent. I can see my improvement clearly after 3 months of use... when I try to speak in Google Translate, it is correct nearly 85% of the time, which is much more than before.',
          name: 'Joy'
        },
        {
          description: 'This app is great. I’m that person that NEVER writes reviews. It’s that good... Amazing easy interface for everyday use, and great discounts; I bought the full version for a year. God bless you developers ❤️',
          name: 'Dun'
        },
        {
          description: 'My English teacher recommended this app to me. I tried and it really works! My pronunciation was very bad. After using the app, I find that my speaking skill improves day by day. Thank you team!',
          name: 'My'
        },
        {
          description: 'ELSA feels 5 years ahead of the competition. I’ve been using it for months and made lots of progress on both my ability to perceive some nuances of the American accent I couldn’t quite grasp before, and of course in producing the sounds more natively.',
          name: 'Giovanni'
        },
        {
          description: 'The  app is simply amazing. It has a lot of different tools to help you learn everything about the language. I almost didn’t believe when I saw how many lessons it has. It has a gorgeous layout, and the voice that helps you don’t seem like a robot.',
          name: 'Cauã'
        },
        {
          description: 'One of the few apps that I’ve ever bought. It’s really helpful, even the free version you can practice pronunciation with “Dictionary” or “Study Plans.” If you buy it, it tailors lessons for your needs.',
          name: 'Luciano'
        },
        {
          description: 'The best app I’ve ever used. I really improved my English with it. Not only pronunciation, fluency, intonation, word stress and listening. But also vocabulary and grammar in an active learning way that makes me feel better and more confident when I speak.',
          name: 'Brahim'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.testimonials {
  width: 100vw;
  text-align: center;
  margin-top: 8rem;
  background: url('@/assets/img/section_bg_desktop_1.svg');
  background-size: cover;
  background-repeat: no-repeat;
  .title {
  font-size: 40px;
  font-style: normal;
  font-weight: 600;
  line-height: 60px;
  text-align: center;
  br {
    display: none;
  }
  @media (max-width: 992px) {
    font-size: 30px;
    line-height: 40px;
    br {
      display: block;
    }
  }
  }
  .background {
    width: 100%;
    object-fit: cover;
    -webkit-filter: blur(1rem);
    -moz-filter: blur(1rem);
    -o-filter: blur(1rem);
    -ms-filter: blur(1rem);
    background: rgba(242, 247, 255, 0.7);
    filter: blur(100px);
  }
}
 .double-quote {
    width:auto !important;
    object-fit: none !important;
    -webkit-filter: none !important;
    filter: unset !important;
    -moz-filter: none !important;
    -o-filter: none !important;
    -ms-filter: none !important;
    background-color: white !important;
    opacity: 1 !important;
}
.numbers-text {
  font-size: 1.125rem;
  line-height: 1.75rem;
  color: white;
  opacity: 0.8;
  margin-top: 1.125rem;
}
.post-slide{
  background: #fff;
  margin: 20px 15px 20px;
  border-radius: 1.5rem;
  padding-top: 1px;
  border: 2px solid #F3F3F3;
}
.post-img {
  text-align: left;
  padding-bottom: 1rem;

}
.post-slide .post-content{
  background:#fff;
  padding: 1rem 1.5rem;
  border-radius: 1.5rem;
  box-sizing: border-box;
}
.post-name {
  font-size: 1.15rem;
  line-height: 1.5rem;
  padding-top:0.5rem;
  font-weight: 600;
  text-align: left;
}
.post-slide .post-description{
  font-size: 1.25rem;
  line-height:2rem;
  text-align: left;
  min-height: 350px;
  @media (max-width: 992px) {
    min-height: 230px;
    font-size: 1rem;
    line-height: 1.6rem;
  }
  @media (max-width: 600px) {
    min-height: 200px;
    font-size: 1rem;
    line-height: 1.6rem;
  }
}

.owl-nav{
  text-align:center;
  margin-top:20px;
}
::v-deep .owl-carousel .owl-nav button.owl-prev,
::v-deep .owl-carousel .owl-nav button.owl-next {
    padding: 1.688rem 1.21rem !important;
}
::v-deep .owl-theme .owl-nav [class*='owl-']:hover {
    background: #869791;
    color: #212529;
    text-decoration: none;
}
::v-deep .owl-nav .owl-prev{
  font-size: 38px !important;
  line-height: 0px !important;
  background: #fff !important;
  position: absolute !important;
  right: 114px !important;
  border: none !important;
  bottom: 38px !important;
  border-radius: 50px !important;
  filter: drop-shadow(0px 0px 4px rgba(0, 0, 0, 0.15))!important;
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
}
::v-deep .owl-nav .owl-prev:focus, ::v-deep .owl-nav .owl-next:focus {
    outline:none !important;
}
::v-deep .owl-dots {
    display: none;
}
::v-deep .owl-nav .owl-next{
  font-size: 38px !important;
  line-height: 0px !important;
  background: #fff !important;
  position: absolute !important;
  right: 34px !important;
  bottom: 38px !important;
  border:none !important;
  border-radius: 50px !important;
  filter: drop-shadow(0px 0px 4px rgba(0, 0, 0, 0.15)) !important;
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
}
::v-deep .owl-prev span, .owl-next span {
  margin-top:-6px
}

</style>
