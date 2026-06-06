<template>
    <div class="elsa-card elsa-card-0">
      <div class="elsa-card__header">
          <div class="word-list-title">
            Top 10 most challenging English words.
          </div>
      </div>
      <div class="elsa-card__body">
        <p class="word-list-des">Can you pronounce them?</p>
        <div class="word-list">
          <div class="word-item" v-for="item in wordList" v-bind:key="item">
            <a :href="word_link(item)">{{ item }}</a>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapActions, mapGetters } from 'vuex'
  import { DOMAIN_PATH } from '@/constants'
  export default {
    props: {
      word: {
        type: String,
        default: 'confidence'
      }
    },
    data () {
      return {
        wordList: ['Albeit', 'Chaos', 'Colonel', 'Choir', 'Epitome', 'Gauge', 'Mischievous', 'Nauseous', 'Thorough', 'Worcestershire'],
      }
    },
    // async fetch () {
    //   await this.getWordList()
    // },
    computed: {
      
    },
    methods: {
      word_link (w) {
        return `${DOMAIN_PATH}?word=${w}&list=1`
      }
    }
  }
  </script>
  
  <style lang="scss" scoped>
  .word-list {
    
    @media (max-width: 992px) {
      display: flex;
      height: 210px;
      flex-direction: column;
      flex-wrap: wrap;
      .word-item {
        width: 50%;
      }
    }
    
  }
  .word-item {
    margin-top: 16px;
    font-size: 18px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: center;
    a {
      text-decoration-line: none;
      color: #121131;
      &:hover {
        color: $color-blue-game-1;
        text-decoration-line: underline;
      }
    }
    
    
  }
  .word-list-des {
    font-family: SF Pro Display;
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0px;
    text-align: center;
    margin-top: 8px;
    margin-bottom: 0px;
    color: #322F65;
  }
  .word-list-title {
    font-size: 18px;
    font-weight: 600;
    line-height: 30px;
    letter-spacing: 0px;
    text-align: center;
    color: $color-blue-game-1;
    margin: 16px 0 14px 0;

  }

  .elsa-card {
    &__body {
      // min-height: 450px;
      // height: calc(100% - (79px));
      justify-content: space-between;
    }
  }

  .elsa-card-0 {
    display: none;
  }
  </style>
  