<template>
  <ul id="menu-language-menu" class="nav line-height25" @mouseenter="showOptions" @mouseleave="hideOptions">
    <li class="pll-parent-menu-item menu-item menu-item-type-custom menu-item-object-custom current-menu-parent menu-item-has-children dropdown">
      <a class="dropdown-toggle nav-link" data-toggle="dropdown">
        <img
          :src="require(`@/assets/img/flags/${value}.png`)"
          title="English"
          alt="English"
          width="16"
          height="11"
          style="width: 16px; height: 11px;"
        ><span style="margin-left:0.3em;">{{ getSelectedLanguageName }}</span>
      </a>
      <ul v-show="isshowOption" class="dropdown-menu">
        <li v-for="lang,index in languages.filter(el => el.code !== value)" :key="index" class="lang-item menu-item menu-item-type-custom menu-item-object-custom">
          <a :href="`https://elsaspeak.com/${lang.code}/learn-english/how-to-pronounce/`" @click="GATrack" hreflang="vi" lang="vi" class="nav-link">
            <img
              :src="require(`@/assets/img/flags/${lang.code}.png`)"
              :title="lang.name"
              :alt="lang.name"
              width="16"
              height="11"
            ><span style="margin-left:0.3em;">{{ lang.name }}</span>
          </a>
        </li>
      </ul>
    </li>
  </ul>
</template>
<script>
export default {
  props: {
    value: {
      type: String,
      default: 'us'
    }
  },
  data () {
    return {
      languages: [
        {
          code: 'us',
          name: 'English'
        },
        {
          code: 'vi',
          name: 'Tiếng Việt'
        },
        {
          code: 'ja',
          name: '日本語'
        },
        {
          code: 'id',
          name: 'Indonesia'
        },
        {
          code: 'pt',
          name: 'Português'
        }
      ],
      isshowOption: false
    }
  },
  computed: {
    getSelectedLanguageName () {
      return this.languages.find(lang => lang.code === this.value)?.name
    }
  },
  methods: {
    GATrack () {
      this.$gtm.pushEvent({
        event: 'Switch Language Clicked',
        event_category: 'Click',
        label: 'HTP Switch Language'
      })
    },
    showOptions () {
      this.isshowOption = true
    },
    hideOptions () {
      this.isshowOption = false
    },
    selectFlag (language) {
      this.$emit('input', language)
      if (language !== this.value) {
        this.$emit('change', language)
      }
      this.isshowOption = false
    }
  }
}
</script>
<style lang="scss" scoped>
.dropdown-menu {
  display: block;
  margin-top: 0;
  min-width:8rem !important;
  width: 130px !important;
  @media (max-width: 768px) {
    width: 100% !important;
    border-left: none;
    border-right: none;
  }
  z-index:99999999;
}
.dropdown-toggle {
  letter-spacing: -0.018rem;
}
.dropdown-toggle::after{
  letter-spacing: normal;
  margin-left: 0.5em;
}
li {
    margin: 0 0.5rem;
}
</style>
