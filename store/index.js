import {
  SET_CAN_DO_EXCERCISE,
  SET_PRONOUNCE_DATA,
  SET_WORD_DATA,
  SET_PRONOUNCE_VOICE
} from '@/constants/store'
export const state = () => ({
  canDoExcercise: false,
  wordData: null,
  pronounceData: null,
  pronounceVoice: ''
})

export const mutations = {
  [SET_CAN_DO_EXCERCISE] (state) {
    state.canDoExcercise = true
  },
  [SET_PRONOUNCE_DATA] (state, data) {
    state.pronounceData = data
  },
  [SET_WORD_DATA] (state, data) {
    if (typeof data !== 'object') {
      state.wordData = {
        definitions: [
          {
            definition: '',
            example: ''
          }
        ],
        transcript: [{ text: data }],
        translation: null,
        sentence: data,
        tts_url: ''
      }
    } else {
      state.wordData = data
    }
  },
  [SET_PRONOUNCE_VOICE] (state, data) {
    state.pronounceVoice = data
  }
}

export const actions = {
  doExcercise ({ commit }) {
    commit(SET_CAN_DO_EXCERCISE)
  },
  setPronounceData ({ commit }, data) {
    commit(SET_PRONOUNCE_DATA, data)
  },
  clearPronounceData ({ commit }) {
    commit(SET_PRONOUNCE_DATA, null)
  },
  setWordData ({ commit }, data) {
    commit(SET_WORD_DATA, data)
  },
  setPronounceVoice ({ commit }, data) {
    commit(SET_PRONOUNCE_VOICE, data)
  }
}
export const getters = {
  getCanDoExcercise (state) {
    return state.canDoExcercise
  },
  getPronounceData (state) {
    return state.pronounceData
  },
  getWordData (state) {
    return state.wordData || {}
  },
  getPronounceVoice (state) {
    return state.pronounceVoice
  }
}
