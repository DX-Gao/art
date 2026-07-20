<template>
  <div class="sibar">
    <el-tabs v-model="activeName">
      <el-tab-pane label="资源" name="resource">
        <el-collapse>
          <div class="tab-search">
            <input
              type="text"
              class="tab-search-inp"
              v-model="tabSearchInput"
              placeholder="请输入内容"
            />
            <el-link
              class="tab-search-btn"
              icon="el-icon-search"
              :underline="false"
            ></el-link>
          </div>
          <el-scrollbar style="height: calc(100% - 30px)">
            <el-menu
              class="el-menu-vertical-demo"
              :default-active="$route.path"
              router
              background-color="#010101"
              text-color="#FEC020"
              @open="handleOpen"
              @close="handleClose"
            >
              <el-submenu
                v-for="(route, index) in sidebarRouters[0].children"
                v-show="!route.hidden && route.children"
                :key="route.path + index"
                :index="route.name"
              >
                <template slot="title">
                  <img
                    class="title-icon"
                    :src="route.name == 'Business' ? businessImg : basicsImg"
                  />
                  <span>{{ route.meta.title }}</span>
                </template>
                <el-menu-item
                  v-for="(item, index) in route.children"
                  v-show="!item.hidden"
                  :key="item.path + index"
                  :index="item.path"
                  >{{ item.meta.title }}
                </el-menu-item>
              </el-submenu>
              <!-- 其它 -->
              <el-menu-item
                v-for="(route, index) in sidebarRouters[0].children"
                v-show="!route.hidden && !route.children"
                :key="index"
                :index="route.path"
                class="other-menu-item"
                >{{ route.meta.title }}
                <span>{{ reorderNum || "" }}</span>
              </el-menu-item>
            </el-menu>
          </el-scrollbar>
        </el-collapse>
      </el-tab-pane>
      <el-tab-pane label="业务" name="manage">
        <sibar-manage :projectTree="projectTree"></sibar-manage>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import { getProjectTree } from "@/api/manage/project.js";
import { getReorderNum } from "@/api/resource/others.js";
import sibarManage from "./sibarManage.vue";
export default {
  name: 'Sibar',
  components: {
    sibarManage
  },

  data() {
    return {
      activeName: 'manage',
      tabSearchInput: '',
      businessImg: require("@/assets/icons/open.png"),
      basicsImg: require("@/assets/icons/open.png"),
      openImg: require("@/assets/icons/open.png"),
      closeImg: require("@/assets/icons/close.png"),
      projectTree: {},
      reorderNum: '',
    };
  },

  computed: {
    ...mapGetters(["sidebarRouters"]),
    // activeName() {
    //   const path = this.$route.path
    //   if (path.indexOf('/resource') != -1) {
    //     return 'resource'
    //   } else if (path.indexOf('/manage') != -1) {
    //     return 'manage'
    //   } else {
    //     return 'manage'
    //   }
    // },
  },
  created() {
    this.handleGetReorderNum()
  },
  mounted() {
    console.log('sidebarRouters', this.sidebarRouters);
  },

  watch: {
    $route(to, from) {
      if (to.path.indexOf('/wrm/weldres/resource/business') != -1) {
        this.handleOpen('Business')
      }
      if (to.path.indexOf('/wrm/weldres/resource/basics') != -1) {
        this.handleOpen('Basics')
      }

      if (to.path.indexOf('/resource') != -1) {
        this.activeName = 'resource'
      } else if (to.path.indexOf('/manage') != -1) {
        this.activeName = 'manage'
      }
    }
  },

  methods: {
    async loadProjectTree() {
      let { data: res } = await getProjectTree()
      this.projectTree = res
    },
    handleOpen(key, keyPath) {
      if (key == 'Business') this.businessImg = this.closeImg
      if (key == 'Basics') this.basicsImg = this.closeImg
    },
    handleClose(key, keyPath) {
      if (key == 'Business') this.businessImg = this.openImg
      if (key == 'Basics') this.basicsImg = this.openImg
    },
    async handleGetReorderNum() {
      const { data: res } = await getReorderNum()
      this.reorderNum = res

      setTimeout(this.handleGetReorderNum, 1000 * 60 * 2);
    }
  }
}
</script>

<style lang="scss" scoped>
.sibar {
  width: calc(100% - 30px);
  height: calc(100% - 30px);
  overflow: auto;
  margin: 15px;
  padding: 15px;
  border-radius: 8px;
  background-color: #1d1e22;

  ::v-deep .el-tabs__nav {
    position: relative;
    width: 100%;
    display: flex;

    .el-tabs__item {
      flex: 1;
      height: 34px;
      padding: 0;
      margin: 0 5px;
      background-image: linear-gradient(
        180deg,
        #72727a 0%,
        #6b6b73 45%,
        #5d5d64 52%,
        #48494d 100%
      );
      box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.33);
      border-radius: 8px 8px 0 0;
      color: #fff;
      text-align: center;
      font-size: 16px;
      // font-weight: 700;
    }
    .is-active {
      background: #fec020;
      box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.49),
        inset 0 1px 19px 3px #ca5000;
      border-radius: 8px 8px 0 0;
      color: #131415 !important;
    }
  }
  ::v-deep .el-tabs__header {
    margin-bottom: 5px;
  }
  ::v-deep .el-tabs__nav-wrap::after {
    height: 0 !important;
  }
  ::v-deep .el-tabs__active-bar {
    background-color: transparent !important;
  }
  ::v-deep #tab-tab-search {
    position: absolute;
    top: 50px;
    left: -5px;
    width: 100%;
    height: 30px;
    background: #010101;
    box-shadow: 0 1px 0 0 #34353a, inset 0 1px 3px 0 rgba(0, 0, 0, 0.5);
    border-radius: 4px;
    line-height: 30px;
  }
  .tab-search {
    width: 100%;
    height: 30px;
    margin-bottom: 10px;
    background-color: #000;
    border-radius: 4px;
    .tab-search-inp {
      width: calc(100% - 30px);
      height: 30px;
      padding: 0 10px;
      background-color: transparent;
      border: transparent;
      outline: none;
      color: #fff;
    }
  }
  .tab-search-btn {
    color: #fff;
  }

  ::v-deep .el-collapse {
    border: none;

    .el-menu {
      padding: 10px;
      border: none;
      border-radius: 6px;
    }
  }
  ::v-deep .el-submenu__title {
    height: 50px;
    margin-bottom: 2px;
    background-color: #34353a !important;
    border-radius: 6px;
    line-height: 50px;
    font-weight: 700;
  }
  ::v-deep .el-menu--inline {
    padding: 0 0 0 20px !important;
  }
  .el-menu-item {
    position: relative;
    height: 50px;
    width: 200px;
    margin-bottom: 2px;
    background: #26272c !important;
    background-image: none !important;
    box-shadow: none;
    border-radius: 6px;
    color: #f7f8fd !important;
    line-height: 50px;
    text-align-last: left;
    font-size: 14px;
    &::before {
      position: absolute;
      top: 23px;
      left: 20px;
      width: 5px;
      height: 5px;
      content: "";
      background-color: #fff;
      border-radius: 50%;
      line-height: 40px;
    }
  }
  .is-active {
    color: #fec020 !important;
    &::before {
      background: #fec020 !important;
    }
  }
  .other-menu-item {
    width: 100%;
    padding-left: 50px !important;
    font-weight: 700;
    span {
      display: block;
      overflow: hidden;
      float: right;
      max-width: 60px;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    &::before {
      width: 16px;
      height: 16px;
      top: 18px;
      background: linear-gradient(
        0deg,
        #72727a 0%,
        #6b6b73 44%,
        #5d5d64 54%,
        #48494d 100%
      ) !important;
      box-shadow: inset 0px 0px 2px 0px rgba(255, 255, 255, 0.2);
    }
  }
}

::v-deep .el-scrollbar__wrap {
  overflow-x: hidden;
}

::v-deep .el-scrollbar__bar.is-vertical {
  top: 10px;
}
::v-deep .el-tabs {
  height: calc(100% - 40px);
}
::v-deep .el-tabs__content,
::v-deep .el-tab-pane,
::v-deep .el-collapse,
::v-deep .el-collapse .el-menu {
  height: 100%;
}
.title-icon {
  width: 16px;
  height: 16px;
  margin-right: 10px;
}
::v-deep .el-submenu__title {
  height: 50px;
  margin-bottom: 2px;
  background-color: #34353a !important;
  border-radius: 6px;
  line-height: 50px;
}
</style>
