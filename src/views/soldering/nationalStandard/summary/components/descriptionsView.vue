<template>
  <div class="descriptions">
    <el-descriptions border>
      <el-descriptions-item label="Username">kooriookami</el-descriptions-item>
      <el-descriptions-item label="Telephone">18100000000</el-descriptions-item>
      <el-descriptions-item label="Place">Suzhou</el-descriptions-item>
    </el-descriptions>
  </div>
</template>
<style lang="scss" scoped>
:deep(.el-descriptions__label.el-descriptions__cell.is-bordered-label) {
  background: #fff;
  color: #333 !important;
}
:deep(.el-descriptions__content) {
  color: #333 !important;
}
.descriptions {
  display: none;
  background: #fff;
  margin-top: 20px;
}
</style>
