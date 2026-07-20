<template>
  <div class="sibar-manage">
    <div :style="setTopStyle()">
      <div class="edit-list">
        <el-tooltip
          :open-delay="1000"
          effect="dark"
          content="新增"
          placement="top"
        >
          <el-button
            @click="handleAdd(projectId)"
            type="text"
            class="layuot-btn act"
            label="新增"
          >
            <img src="../../../assets/icons/list-add.png" />
          </el-button>
        </el-tooltip>
        <el-tooltip
          :open-delay="1000"
          effect="dark"
          content="删除"
          placement="top"
        >
          <el-button
            @click="handleDel(projectId)"
            type="text"
            class="layuot-btn act"
            label="删除"
          >
            <img src="../../../assets/icons/list-del.png" />
          </el-button>
        </el-tooltip>
        <el-tooltip
          :open-delay="1000"
          effect="dark"
          content="编辑"
          placement="top"
        >
          <el-button
            @click="handleSubmit(projectId)"
            type="text"
            class="layuot-btn act"
            label="编辑"
          >
            <img src="../../../assets/icons/list-edit.png" />
          </el-button>
        </el-tooltip>
        <el-tooltip
          :open-delay="1000"
          effect="dark"
          content="搜索"
          placement="top"
        >
          <el-button
            type="text"
            class="layuot-btn act"
            label="搜索"
            @click="isSearchInput"
          >
            <img src="~@/assets/icons/list-search.png" />
          </el-button>
        </el-tooltip>
      </div>
      <input
        class="list-search"
        :class="[isListSearch ? 'open-search' : '']"
        placeholder="输入关键字进行过滤"
        v-model="filterText"
      />
      <el-scrollbar
        class="mytree"
        style="width: 100%; height: calc(100% - 45px)"
      >
        <el-tree
          @node-click="handleNodeClick"
          @node-contextmenu="handleRightClick"
          :data="data"
          :props="defaultProps"
          :expand-on-click-node="false"
          :filter-node-method="filterNode"
          :default-expanded-keys="openTree"
          node-key="id"
          ref="tree"
          class="filter-tree"
        >
          <span class="custom-tree-node" slot-scope="{ node, data }">
            <span>{{ node.label }}</span>
            <span>
              <el-dropdown
                v-show="node.id > 0"
                @command="(targetId) => handleCopyProject(data.id, targetId)"
                trigger="click"
              >
                <span class="el-dropdown-link" @click="handleSelectCopy(0, data)">
                  复制到<i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu
                  slot="dropdown"
                  style="overflow: hidden; height: 300px"
                >
                  <el-input
                    style="padding: 0 10px;width: 210px"
                    placeholder="请输入令号"
                    @clear="handleSelectCopy(0, data)"
                    clearable
                    v-model="searchValue">
                     <el-button slot="append" icon="el-icon-search" @click="handleSelectCopy(1, data)"></el-button>
                  </el-input>
                  <el-scrollbar style="width: 100%; height: 100%">
                    <el-dropdown-item
                      v-for="(item, index) in projectData"
                      :key="index"
                      :command="item.id"
                      >{{ item.label }}</el-dropdown-item
                    >
                  </el-scrollbar>
                </el-dropdown-menu>
              </el-dropdown>
            </span>
          </span>
        </el-tree>
        <!-- <ul
          v-show="visible"
          :style="{ left: left + 'px', top: top + 'px' }"
          class="contextmenu"
        >
          <li @click="closeMenu" class="contextmenu-close">
            <i class="el-icon-circle-close"></i>
          </li>
          <li @click="handleCopyProject()">复制到</li>
        </ul> -->
      </el-scrollbar>
    </div>
    <!-- {{activeMenu}} -->
    <div id="dragManage" class="dragManage">
      <span class="drag-label">{{ projectLabel }}</span>
      <i
        @click="handleOpen"
        :class="[state ? 'open' : '']"
        style="cursor: pointer"
      ></i>
    </div>
    <div
      :style="setButtomStyle()"
      style="padding-top: 10px; background: #000"
      v-show="projectId"
    >
      <el-scrollbar style="width: 100%; height: 100%">
        <el-menu :default-active="$route.path" router :key="menuKey">
          <div v-for="(item, index) in projectAllMenuList" :key="index">
            <el-menu-item
              v-show="projectMenuList.indexOf(item.menuId) != -1"
              @click="handleChangeMenu(item)"
              :index="`${item.path}/${projectId}`"
            >
              <span class="mana-opt">{{ item.menuName }}</span>
            </el-menu-item>
          </div>
        </el-menu>
      </el-scrollbar>
    </div>
  </div>
</template>

<script>
import {
  getProjectTree,
  getSelectProjectTree,
  delProject,
  getProjectMenu,
  getptjMenu,
  getProjectInfo,
  copyProject,
  getSelectCopyData
} from "@/api/manage/project.js";
import {queryBaseProductionByUser} from "@/api/system/dict/data";
export default {
  name: 'SibarManage',

  props: {
    projectTree: {
      type: Object
    }
  },

  data() {
    return {
      searchValue: '',
      height: 386,     //默认下面div的高度
      lastClientY: 0,  //记录最后一次拖动的纵向位置
      openTree: [0],
      data: [
        { label: '开工项目', id: -1, children: [] },
        { label: '完工项目', id: -2, children: [] }
      ],
      defaultProps: {
        children: 'children',
        label: 'label'
      },
      projectData: [],
      projectLabel: '',
      projectId: '',
      deptId : null,
      type: '',
      state: false,
      filterText: '',
      isListSearch: false,
      projectAllMenuList: [],
      projectMenuList: [],
      pbillno: '',
      menuKey: 1,
      visible: false,
      top: 0,
      left: 0,
      deptOptions: [],
    };
  },

  mounted() {
    const _this = this;
    this.$nextTick(() => {
      const moveDomErect = document.querySelector('#dragManage');   //拖动元素
      moveDomErect.onmousedown = function (e) {
        _this.clientStartY = e.clientY;
        document.onmousemove = function (e) {
          _this.moveHandle(e.clientY);
          return false
        };

        document.onmouseup = function () {
          document.onmousemove = null;
          document.onmouseup = null;
          _this.lastClientY = 0;       //清零
        };
        return false
      }
    })


    this.$EventBus.$on("loadTree", (treeData, projectMenuList, id, pid) => {
      this.data = treeData
      // this.projectData = this.treeToArr(treeData[0].children)
      this.projectMenuList = projectMenuList
      this.openTree.push(pid)
      this.$nextTick(() => {
        this.$refs.tree.setCurrentKey(id)
        this.$nextTick(() => {
          document.querySelector(".is-current").firstChild.click()
        })
      })
    });
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val);
    },
    $route(to) {
      let projectId = to.params.projectId
      if (projectId) {
        this.projectId = projectId
        this.projectLabel = to.query.label
        this.$nextTick(() => {
          this.$refs.tree.setCurrentKey(projectId)
        })
        this.loadProjectMenu()
        this.menuKey = Math.random()
      } else if (this.$route.path.indexOf('/wrm/weldres/manage') == -1) {
        this.projectId = 0
        this.projectLabel = ''
        this.$nextTick(() => {
          this.$refs.tree.setCurrentKey(0)
        })
        this.projectMenuList = []
      }
    },
    // visible(value) {
    //   if (value) {
    //     document.body.addEventListener('click', this.closeMenu)
    //   } else {
    //     document.body.removeEventListener('click', this.closeMenu)
    //   }
    // },
  },
  created() {
    this.loadProjectTree()
    this.loadAllProjectMenu()
  },
  methods: {
    // 获取项目树
    async loadProjectTree() {
      this.openTree = []
      const {data: res} = await getProjectTree()
      this.data[0].children = res.starting
      this.data[1].children = res.finished
      //this.data = res.tree;
      if(this.data.length>0){
        this.openTree.push(this.data[0].id);
        if(this.data[0].children.length>0){
          this.openTree.push(this.data[0].children[0].id);
        }
      }
      // this.projectData = res.treeData
      // this.projectData = this.treeToArr(res.starting)
      const { data: resDepts } = await queryBaseProductionByUser()
      this.deptOptions = resDepts
    },
    async loadAllProjectMenu() {
      const {data: resAllMenu} = await getProjectMenu()
      this.projectAllMenuList = resAllMenu
    },
    // 树形结构转平铺
    treeToArr(data, pid = null, res = []) {
      data.forEach(item => {
        res.push({pid: pid, id: item.id, label: item.label ,deptId:item.deptId})
        if (item.children && item.children.length !== 0) {
          this.treeToArr(item.children, item.id, res)
        }
      })
      return res
    },
    // 删除项目树
    async handleDel(id) {
      // if (this.projectMenuList.length) {
      //   this.$modal.msgWarning('项目已有业务数据配置，无法删除！')
      //   return
      // }
      this.$confirm('您确定要删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        const res = await delProject(id)
        if (res.code == 200) {
          this.$message({
            type: 'success',
            message: '删除成功!'
          });
          this.projectLabel = ''
          this.loadProjectTree()
          this.handleAdd()
        }
      })
    },
    moveHandle(nowClient) {
      if (this.lastClientY === 0) {
        // 第一次拖动 记录起始位置
        this.lastClientY = nowClient;
      } else {
        // 计算拖动的距离 赋值给上面div
        this.height += (this.lastClientY - nowClient);
        // 记录最后一个的拖动位置
        this.lastClientY = nowClient;
      }
      if (this.height < 10) this.height = 10
    },
    setTopStyle() {
      let windowHeight = document.documentElement.clientHeight || document.body.clientHeight;
      let hid = this.height + 'px';
      //上面div的高度 等于 桌面高度 - （下面div + dragManage的高度）
      return `height: calc(${windowHeight}px - ${hid} - 215px);`
    },
    setButtomStyle() {
      let hid = this.height + 'px';
      return `height:${hid};`
    },
    isSearchInput() {
      this.isListSearch = !this.isListSearch
    },
    filterNode(value, data) {
      if (!value) return true;
      let result = false;
      let deptResult = false;
      let text = this.getNewSearchValue(value);
      const searchStrs = text.split(" ");
      let deptIds = '';
      searchStrs.forEach((searchStr) => {
        if(searchStr!='') {
          deptIds += this.getDeptIdByQueryText(searchStr);
        }
      });

      if(deptIds!=''){
        if(deptIds.indexOf(data.deptId) !== -1){
          deptResult = true;
        }
      }
      searchStrs.forEach((searchStr) => {
        if(searchStr!=''){
          if (data.label.toUpperCase().indexOf(searchStr.toUpperCase()) !== -1) {
            result = true;
          }
        }
      });
      return searchStrs.length>1 && deptIds!=''? deptResult && result : deptResult || result;
    },
    getNewSearchValue(text){
      if(text && text!=''){
        let separators = /[,，;；　 ]+/;
        let result = text.split(separators);
        return result.join(' ');
      }
      return '';
    },
    getDeptIdByQueryText(queryText){
      if(queryText==''){
        return '';
      }
      const deptIds = this.deptOptions.filter((item) => { return item.dictLabel.indexOf(queryText)>=0 }).map((item) => { return item.dictValue });
      return deptIds.join(',');
    },
    async handleNodeClick(data) {
      if (data.id<0) {
        this.projectId = null
        this.projectLabel = ''
        this.type = ''
        return
      }
      this.projectLabel = data.label
      this.projectId = data.id
      this.type = data.type
      this.deptId = data.deptId
      this.loadProjectMenu()
      // if (this.$route.path.indexOf('projectmanage') != -1) {
      this.$router.push({
        name: 'Projectmanage',
        query: {id: this.projectId}
      })
      // }
      this.menuKey = Math.random()
    },
    // 项目树右键
    handleRightClick(event, data) {
      // if (data.label == '开工项目' || data.label == '完工项目') return
      // console.log("🚀 ~ file: sibarManage.vue:301 ~ data", data)
      // this.openMenu(data, event)
    },
    // 打开菜单
    // openMenu(data, e) {
    //   const menuMinWidth = 105
    //   const offsetLeft = this.$el.getBoundingClientRect().left // container margin left
    //   const offsetWidth = this.$el.offsetWidth // container width
    //   const maxLeft = offsetWidth - menuMinWidth - this.width // left boundary
    //   const left = e.clientX - offsetLeft + 10 // 10: margin right
    //   const top = e.clientY
    //   if (left > maxLeft) {
    //     this.left = maxLeft - 40
    //   } else {
    //     this.left = left
    //   }
    //   if (top + 60 > this.$el.offsetHeight) {
    //     this.top = this.$el.offsetHeight - 240
    //   } else {
    //     this.top = e.clientY - 180
    //   }
    //   this.visible = true
    // },
    // 关闭菜单
    // closeMenu() {
    //   this.visible = false
    // },
    async handleSelectCopy(type, data) {
      console.log(data)
      if (type == 0) {
        this.searchValue = '';
      }
      let params = {
        deptId: data.deptId,
        key:this.searchValue
      }
      // todo hrd 2024-08-16 注释
      // const { data: res } = await getProjectTree()
      const { data: res } = await getSelectProjectTree(params)
      this.projectData = res.treeData
    },



    // 复制项目
    handleCopyProject(sourceId, targetId) {
      if (sourceId == targetId) {
        this.$modal.msgWarning("不能复制到同一项目！")
        return
      }
      this.$confirm('您确定要复制吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$modal.loading("正在复制，请稍候！")
        copyProject(`?sourceId=${sourceId}&targetId=${targetId}`).then((res) => {
          this.$modal.msgSuccess(res.msg)
          this.$modal.closeLoading()
        }).catch(() => {
          this.$modal.closeLoading()
        })
      })
    },
    async loadProjectMenu() {
      const {data: menus} = await getptjMenu({'projectid': this.projectId})
      this.projectMenuList = menus
    },
    handleOpen() {
      this.state = !this.state;
      if (this.state) {
        let windowHeight = document.documentElement.clientHeight || document.body.clientHeight;
        this.height = windowHeight - 259
        return
      }
      this.height = 386
    },
    // 新增
    async handleAdd(parentIid) {
      console.log("🚀 ~ file: sibarManage.vue ~ line 302 ~ handleAdd ~ parentIid", parentIid)
      this.$router.push({
        name: 'Projectmanage',
        query: {parentIid}
      })
      this.projectLabel = ''
      this.projectMenuList = []
    },
    // 编辑
    async handleSubmit(id) {
      if (id) {
        this.$router.push({
          name: 'Projectmanage',
          query: {id}
        })
        return
      }
    },
    handleChangeMenu(item) {
      // this.$route.meta.title = `${this.projectLabel}-${menuName}`
      // this.$store.dispatch('tagsView/editVisitedViews', this.$route)
      let title = `${this.projectLabel}-${item.menuName}`
      let path = `${item.path}/${this.projectId}`
      this.$tab.openPage(title, path, {label: this.projectLabel, type: this.type,deptId : this.deptId })
    }
  },

};
</script>

<style lang="scss" scoped>
.sibar-manage {
  overflow: hidden;
  height: 100%;
  padding-top: 10px;
  background: #000;
  border-radius: 10px;
  .dragManage {
    position: relative;
    width: 100%;
    height: 32px;
    // background: #cedef5;
    background: #46464e;
    border: 2px solid #707078;
    cursor: n-resize;
    i {
      position: absolute;
      top: 0px;
      right: 20px;
      width: 0px;
      height: 0px;
      border: 8px solid transparent;
      border-bottom: 8px solid #fff;
      cursor: auto;
    }
    .drag-label {
      margin-left: 15px;
      line-height: 30px;
      font-family: PingFangSC-Semibold;
      font-size: 16px;
      font-weight: 700;
      color: #fff;
    }
  }
}
.el-menu {
  padding: 0px 10px 10px 10px;
  background: #000;
  border: none;
}

.edit-list {
  display: flex;
  justify-content: space-around;
  .el-button {
    margin-left: 0;
    padding: 0;
  }
  img {
    width: 30px;
    height: 30px;
  }
}

.list-search {
  display: none;
  width: calc(100% - 20px);
  height: 0px;
  margin: 0px 10px;
  padding: 0 10px;
  background: #efefef;
  box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.29);
  border-radius: 4px;
  border: transparent;
  outline: none;
  color: #000;
  transition: all 0.3s;
}
.open-search {
  display: block;
  height: 36px;
}
.el-tree {
  padding: 10px 10px;
  background: transparent;
}
::v-deep .mytree {
  overflow-y: auto;
  .el-tree > .el-tree-node:after {
    border-top: none;
  }
  .el-tree-node {
    position: relative;
    // padding-left: 16px;
  }
  .el-tree-node__expand-icon.is-leaf {
    display: none;
  }
  .el-tree-node__children {
    padding-left: 16px;
  }

  .el-tree-node :last-child:before {
    height: 38px;
  }

  .el-tree > .el-tree-node:before {
    border-left: none;
  }

  .el-tree > .el-tree-node:after {
    border-top: none;
  }

  .el-tree-node:before {
    content: "";
    left: -4px;
    position: absolute;
    right: auto;
    border-width: 1px;
  }

  .el-tree-node:after {
    content: "";
    left: -4px;
    position: absolute;
    right: auto;
    border-width: 1px;
  }

  .el-tree .el-tree-node__expand-icon.expanded {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  .el-tree .el-icon-caret-right:before {
    content: "";
    font-size: 16px;
    color: #1389bc;
    position: absolute;
    left: 0px;
    top: 2px;
  }

  .el-tree-node__content > .el-tree-node__expand-icon {
    margin-right: 2px;
    padding: 10px;
  }

  .el-tree .el-icon-caret-right:before {
    content: "";
    width: 16px;
    height: 16px;
    background: url(../../../assets/icons/open.png) no-repeat;
    background-size: 16px 16px;
  }
  .el-tree .el-tree-node__expand-icon.expanded.el-icon-caret-right:before {
    content: "";
    width: 16px;
    height: 16px;
    background: url(../../../assets/icons/close.png) no-repeat;
    background-size: 16px 16px;
  }
  .el-tree-node.is-current > .el-tree-node__content {
    background: #fec020;
    box-shadow: inset 0 2px 9px 4px #a55800;
    color: #131415;
  }
}
.el-menu-item,
::v-deep .el-tree-node__content {
  height: 40px;
  margin-bottom: 2px;
  padding-left: 10px !important;
  border-radius: 6px;
  font-family: PingFangSC-Semibold;
  font-size: 14px;
  font-weight: 700;
  line-height: 35px;
  color: #ffffff;
  letter-spacing: 0;
}
.el-menu {
  .el-menu-item {
    width: 100%;
    height: 40px;
    position: relative;
    padding-left: 50px !important;
    background: #26272c;
    transition: all 0s;
    line-height: 40px;
    text-align-last: left;

    .mana-opt::before {
      position: absolute;
      top: 18px;
      left: 30px;
      width: 5px;
      height: 5px;
      content: "";
      background-color: #fff;
      border-radius: 50%;
      line-height: 40px;
    }
  }
}
::v-deep .el-tree-node__content {
  background: linear-gradient(
    180deg,
    #72727a 0%,
    #6b6b73 45%,
    #5d5d64 52%,
    #48494d 100%
  );
  box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.33);
  border-radius: 6px;
}

.is-active {
  background: #fec020 !important;
  box-shadow: inset 0 2px 9px 4px #a55800;
  border-radius: 6px;
  color: #131415;
  & > span::before {
    background: #26272c !important;
  }
}
// .put-away {
//   transition: all 0.3s;
// }
.open {
  top: 10px !important;
  transform: rotate(-180deg);
  // transition: all 0.3s;
}

.custom-tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  padding-right: 8px;
  span {
    overflow: hidden;
    max-width: 120px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
}

.el-dropdown {
  color: #fff;
  opacity: 0;
  transition: opacity 0.2s;
  &:hover {
    opacity: 1;
  }
}
.contextmenu {
  position: relative;
  margin: 0;
  background: #fff;
  z-index: 3000;
  position: absolute;
  list-style-type: none;
  padding: 5px 0;
  border-radius: 4px;
  font-size: 16px;
  color: #333;
  box-shadow: 0px 0px 3px 0 rgba(0, 0, 0, 0.3);
  li {
    margin: 0;
    padding: 7px 16px;
    cursor: pointer;
    &:hover {
      background: #eee;
    }
  }
  .contextmenu-close {
    position: absolute;
    top: -4px;
    right: -4px;
    padding: 0px;
    background-color: #fff;
    border-radius: 50%;
  }
}
</style>
