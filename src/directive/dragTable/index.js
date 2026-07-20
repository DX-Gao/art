import Sortable from 'sortablejs'

const dragTable = {
  mounted(el, binding) {
    const options = {
      animation: 150,
      ghostClass: 'sortable-ghost',
      chosenClass: 'sortable-chosen',
      dragClass: 'sortable-drag',
      handle: '.drag-handle',
      onEnd: (evt) => {
        const { oldIndex, newIndex } = evt
        if (typeof binding.value === 'function') {
          binding.value(oldIndex, newIndex)
        }
      }
    }

    // 获取表格头元素
    const table = el.querySelector('.el-table__header-wrapper table thead')
    if (table) {
      Sortable.create(table, options)
    }
  }
}

export default dragTable