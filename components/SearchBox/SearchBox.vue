<template>
  <div class="search-box">
    <h3>Type the word you’d like to practice </h3>
    <div class="search-box__input-group">
      <input
        :value="value"
        id="input-search-box"
        data-name="Search Box"
        class="search-box__input"
        type="text"
        placeholder="Start typing…"
        @keyup="inputChange"
        @focus="inputFocus = true"
        @blur="inputFocus = false"
        @keyup.enter="searchAction"
      >
      <div
        id="btn-search-box"
        data-name="Search Button"
        class="search-box__icon"
        :class="{'search-box__icon--loading': loading}"
        @click="searchAction"
      />
    </div>

    <div>
      <div v-if="true" class="search-box__results-container">
        <div v-if="results.length" class="search-box__results">
          <div
            v-for="result, index in results"
            :key="index"
            class="search-box__resutl"
            @mousedown="goToKeyword(result.text)"
          >
            {{ result.text }}
          </div>
        </div>
        <div v-if="!results.length && !loading && isNoResult" class="search-box__no-results">
          No exact match found. Try a different key word or check for typos.
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { DOMAIN_PATH } from '@/constants'
export default {
  props: {
    value: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      timeOut: null,
      results: [],
      inputFocus: false,
      isNoResult: false,
      loading: false
    }
  },
  mounted () {
    if (this.value !== '') {
      this.getDefinition(this.value)
    }
  },
  methods: {
    inputChange (e) {
      this.isNoResult = false
      if (!this.value.includes(e.target.value)) {
        this.results = []
      }
      this.$emit('input', e.target.value)
      clearTimeout(this.timeOut)
      this.timeOut = setTimeout(() => {
        this.getDefinition()
      }, 500)
    },
    getDefinition () {
      const keyword = this.value.toLowerCase()
      if (keyword === '') {
        this.results = []
        return
      }
      this.loading = true
      const params = {
        user_lang: 'en',
        sentence: keyword
      }
      this.$axios.setHeader('Content-Type', 'application/json')
      this.$axios.post(this.$config.apiComputeDictionaryUrl, params)
        .then((response) => {
          const transcript = response?.data?.transcript
          this.results = transcript.filter(result => result.spelling === 'OK')
          if (this.results.length === 0) {
            this.isNoResult = true
          }
        })
        .catch(() => {
          this.isNoResult = true
        })
        .finally(() => {
          this.loading = false
        })
    },
    goToKeyword (keyword) {
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Click',
        label: 'Search A Word'
      })
      // window.location = DOMAIN_PATH + keyword
      window.location = DOMAIN_PATH + `?word=${keyword}`
    },
    searchAction () {
      if (this.results.length > 0) {
        this.goToKeyword(this.results[0].text.toLowerCase())
      } else {
        this.inputFocus = true
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .search-box {
    width: 100%;
    max-width: 1120px;
    display: flex;
    flex-direction: column;
    @media (max-width: 992px) {
      width: 100%;
      // padding: 2vw;
      text-align: center;
    }
    h3 {
      margin-top: 36px;
      margin-bottom: 20px;
      font-size: 36px;
      margin-bottom: 20px;
      font-weight: 600;
      @media (max-width: 992px) {
        font-size: 20px;
      }
      br {
        display: none;
        @media (max-width: 992px) {
          display: block;
        }
      }
    }

    &__input {
      width: 100%;
      height: 56px;
      font-size: 18px;
      padding-left: 20px;
      caret-color: #434257;
      border: 2px solid $color-blue-game;
      border-radius: 8px;
      box-sizing: border-box;
      background: $color-white;
      @media (max-width: 992px) {
        font-size: 12px;
      }
    }
    &__results-container {
      width: 100%;
      position: relative;
      z-index: 999;
      text-align: left;
    }
    &__results {
      position: absolute;
      width: 100%;
      padding: 0 16px 16px 16px;
      border: 2px solid $color-blue-game;
      border-radius: 8px;
      box-sizing: border-box;
      background: $color-white;
      top: 3px;
      z-index: 999;
      @media (max-width: 992px) {
        margin: 0 2%;
        width: 96%;
      }
    }
    &__resutl {
      font-size: 18px;
      font-weight: 400;
      color: $color-gray;
      line-height: 24px;
      margin-top: 16px;
      cursor: pointer;
       &:hover {
        color: $color-dark;
      }
    }
    &__no-results {
      position: absolute;
      width: 100%;
      min-height: 72px;
      padding: 0 0 0 16px;
      border: 2px solid $color-blue-game;
      border-radius: 8px;
      box-sizing: border-box;
      background: $color-white;
      top: 3px;
      font-size: 16px;
      font-weight: 600;
      display: flex;
      align-items: center;
      font-style: italic;
    }
    &__input-group {
      position: relative;
      @media (max-width: 992px) {
        margin: 0 2%;
      }
    }
    &__icon {
      right: 22px;
      top: 8px;
      width: 40px;
      height: 40px;
      position: absolute;
      cursor: pointer;
      @media (max-width: 992px) {
        width: 32px;
        height: 32px;
        top: 12px;
      }
      background: url('@/assets/icons/search.svg');

      &--loading {
        background: url('@/assets/icons/loading.svg')
      }
    }
  }
</style>
