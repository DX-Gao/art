<template>
  <div class="bottom-box" v-if="show">
    <div class="bottom-box-left">
      <div
        v-for="(item, index) in bottomLeftStats"
        :key="item.key"
        class="left-card"
        :class="{
          'item-color1': index === 0,
          'item-color2': index === 1,
          'bottom-card-disabled': isBottomLeftCardDisabled(item),
        }"
        @dblclick="emit('left-card-dblclick', item)"
      >
        <div
          v-for="material in item.materials"
          :key="`${item.key}-${material}`"
          class="left-card-item"
        >
          <span>{{ material }}</span>
          <span></span>
        </div>
      </div>
    </div>
    <div class="bottom-box-right">
      <div
        v-for="(item, index) in bottomRightStats"
        :key="`${item.key}-bottom-right`"
        class="right-card"
        :class="{
          'item-color1': index === 0,
          'item-color2': index === 1,
          'bottom-card-disabled': isBottomRightCardDisabled(item),
        }"
        @dblclick="emit('right-card-dblclick', item)"
      >
        <span>{{ item.summary }}</span>
        <!-- <span>{{ item.count }} 次</span> -->
      </div>
    </div>
  </div>
</template>

<script setup>
// Bottom stats area only renders cards and emits quick-add actions.
defineProps({
  show: { type: Boolean, default: false },
  bottomLeftStats: { type: Array, default: () => [] },
  bottomRightStats: { type: Array, default: () => [] },
  isBottomLeftCardDisabled: { type: Function, default: () => false },
  isBottomRightCardDisabled: { type: Function, default: () => false },
})

// Parent still owns the real write-back logic.
const emit = defineEmits(["left-card-dblclick", "right-card-dblclick"])
</script>

<style scoped lang="scss">
.bottom-box {
  height: 180px;
  width: 100%;
  background-color: #4a4f58;
  display: flex;
  padding: 8px;

  .bottom-box-left {
    width: 58%;
    height: 166px;
    overflow: hidden;
    display: flex;
    gap: 8px;
    box-sizing: border-box;
    flex-wrap: wrap;
    overflow-y: auto;
    -ms-overflow-style: none;
    scrollbar-width: none;
    border-right: 1px dashed #fff;

    .left-card {
      display: flex;
      width: 190px;
      height: 75px;
      border-radius: 8px;
      overflow-y: auto;
      -ms-overflow-style: none;
      scrollbar-width: none;
      background-color: rgb(79, 128, 189);
      border: 2px solid rgba(56, 93, 138, 1);
      flex-direction: column;
      padding: 9px;
      font-size: 14px;
      margin-top: 1px;
      cursor: pointer;

      .left-card-item {
        box-sizing: border-box;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 3px;
      }
    }

    .item-color1 {
      background-color: rgb(0, 176, 80);
    }

    .item-color2 {
      background-color: rgb(179, 162, 199);
    }

    .bottom-card-disabled {
      background-color: #8c8c8c;
      border-color: #7a7a7a;
      color: rgba(255, 255, 255, 0.8);
      cursor: not-allowed;
    }
  }

  .bottom-box-right {
    width: 42%;
    height: 166px;
    overflow: hidden;
    display: flex;
    padding-left: 8px;
    gap: 5.5px;
    box-sizing: border-box;
    flex-wrap: wrap;
    overflow-y: auto;
    -ms-overflow-style: none;
    scrollbar-width: none;

    .right-card {
      cursor: pointer;
      display: flex;
      width: 180px;
      height: 35px;
      border-radius: 8px;
      overflow-y: auto;
      -ms-overflow-style: none;
      scrollbar-width: none;
      background-color: rgb(79, 128, 189);
      border: 2px solid rgba(56, 93, 138, 1);
      padding: 8px;
      font-size: 14px;
      justify-content: space-between;
      align-items: center;
      margin-top: 1px;
    }

    .item-color1 {
      background-color: rgb(0, 176, 80);
    }

    .item-color2 {
      background-color: rgb(179, 162, 199);
    }

    .bottom-card-disabled {
      background-color: #8c8c8c;
      border-color: #7a7a7a;
      color: rgba(255, 255, 255, 0.8);
      cursor: not-allowed;
    }
  }
}
</style>
