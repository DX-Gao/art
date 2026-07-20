import Cookies from 'js-cookie'

const useAppStore = defineStore(
  'app',
  {
    state: () => ({
      sidebar: {
        opened: Cookies.get('sidebarStatus') ? !!+Cookies.get('sidebarStatus') : true,
        withoutAnimation: false,
        hide: false
      },
      navbar : {
        opened: Cookies.get('navbarStatus') ? !!+Cookies.get('navbarStatus') : true,
        withoutAnimation: false,
        hide: false
      },
      device: 'desktop',
      size: Cookies.get('size') || 'default',
      activeModule: Cookies.get('activeModule') || '',
      activeResourceTab: false,
      activeTopNavMenu: ''
    }),
    actions: {
      toggleSideBar(withoutAnimation) {
        if (this.sidebar.hide) {
          return false;
        }
        this.sidebar.opened = !this.sidebar.opened
        this.sidebar.withoutAnimation = withoutAnimation
        if (this.sidebar.opened) {
          Cookies.set('sidebarStatus', 1)
        } else {
          Cookies.set('sidebarStatus', 0)
        }
      },
      closeSideBar({ withoutAnimation }) {
        Cookies.set('sidebarStatus', 0)
        this.sidebar.opened = false
        this.sidebar.withoutAnimation = withoutAnimation
      },
      toggleNavBar() {
        if (this.navbar.hide) {
          return false;
        }
        this.navbar.opened = !this.navbar.opened
        this.navbar.withoutAnimation = withoutAnimation
        if (this.navbar.opened) {
          Cookies.set('navbarStatus', 1)
        } else {
          Cookies.set('navbarStatus', 0)
        }
      },
       closeNavBar({ withoutAnimation }) {
        Cookies.set('navbarStatus', 0)
        this.navbar.opened = false
        this.navbar.withoutAnimation = withoutAnimation
      },
      toggleDevice(device) {
        this.device = device
      },
      setSize(size) {
        this.size = size;
        Cookies.set('size', size)
      },
      toggleSideBarHide(status) {
        this.sidebar.hide = status
      },
      toggleNavBarHide(status) {
        this.navbar.hide = status
      },
      setActiveModule(module) {
        this.activeModule = module;
        Cookies.set('activeModule', module)
      },
      setActiveResourceTab(active) {
        this.activeResourceTab = active;
      },
      setActiveTopNavMenu(menuPath) {
        this.activeTopNavMenu = menuPath;
        console.log('设置活跃的顶部菜单路径:', menuPath);
      }
    }
  })

export default useAppStore
