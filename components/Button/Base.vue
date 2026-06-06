<template>
  <button
    class="btn"
    :class="{ 'btn--disabled': isDisabled, 'btn__secondary': secondary }"
    :disabled="isDisabled"
    :id="id"
    @click="$emit('click')"
  >
    <span class="btn__text">
      <slot />
    </span>
  </button>
</template>

<script>
export default {
  props: {
    isDisabled: {
      type: Boolean,
      default: false
    },
    secondary: {
      type: Boolean,
      default: false
    },
    id: {
      type: String,
      default: ""
    }
  }
}
</script>

<style lang="scss" scoped>
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
  height: 56px;
  padding: 13px 16px;
  width: 100%;
  text-align: center;
  color: $color-white;
  background: linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%);
  border: none;
  border-radius: 43px;
  cursor: pointer;
  &:focus {
    border: none;
    box-shadow: 0 0 0 0;
  }
  &:active {
    background: linear-gradient(1deg, #29F4FF -46.11%, #5257FF 151.97%);
  }

  &--disabled {
    pointer-events: none;
    background: $color-gray-1;
  }

}
</style>
