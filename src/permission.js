import router from './router'
import { ElMessage } from 'element-plus'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { getToken } from '@/utils/auth'
import { isHttp, isPathMatch } from '@/utils/validate'
import { isRelogin } from '@/utils/request'
import useUserStore from '@/store/modules/user'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
import useAppStore from '@/store/modules/app'
import { findFirstAccessiblePageWithRouter } from '@/utils/routeNavigation'

NProgress.configure({ showSpinner: false })

// 扩展白名单，包含调试和系统页面
const whiteList = ['/login', '/register', '/401', '/404'] // '/user/profile'

const isWhiteList = (path) => {
  return whiteList.some(pattern => isPathMatch(pattern, path))
}

// 新增：检查路径是否为静态定义的路由
const isStaticRoute = (path) => {
  // 检查是否为常量路由中定义的路径
  const staticPaths = [
    // '/user/profile',
    '/index',
    '/401',
    '/404',
    '/iframe'
  ];

  return staticPaths.some(staticPath => {
    if (staticPath === path) return true;
    // 检查是否为iframe路径的子路径
    if (staticPath === '/iframe' && path.startsWith('/iframe/')) return true;
    return false;
  });
};

// 查找指定路径下的第一个可访问页面
export function findFirstAccessiblePage(targetPath = null) {
  const permissionStore = usePermissionStore()
  return findFirstAccessiblePageWithRouter(
    targetPath,
    router,
    permissionStore.topbarRouters || [],
  )
}

// 新增：根据当前路径推断应该激活的顶级菜单
const inferTopMenuFromCurrentPath = (currentPath) => {
  const permissionStore = usePermissionStore();

  // 确保使用最新的路由信息
  let topRouters = permissionStore.topbarRouters || [];

  // 如果topbarRouters为空，尝试等待一下再获取
  if (!topRouters || topRouters.length === 0) {
    console.log('推断顶级菜单时topbarRouters为空，尝试重新获取');
    topRouters = permissionStore.topbarRouters || [];
  }

  if (!topRouters || topRouters.length === 0) {
    console.log('推断顶级菜单：没有可用的顶部路由');
    return null;
  }

  // 标准化路径的辅助函数
  const normalizePath = (path) => {
    if (!path) return '';
    return path.replace(/^\/+/, '').replace(/\/+$/, '');
  };

  const normalizedCurrentPath = normalizePath(currentPath);
  console.log('推断顶级菜单，当前路径:', normalizedCurrentPath);
  console.log('推断顶级菜单，可用的顶部路由:', topRouters.map(r => ({ path: r.path, title: r.meta?.title })));

  // 查找当前路径对应的一级菜单
  let bestMatch = null;
  let bestScore = 0;

  for (const topMenu of topRouters) {
    const normalizedTopMenuPath = normalizePath(topMenu.path);

    // 检查当前路径是否以该一级菜单路径开头
    if (normalizedCurrentPath.startsWith(normalizedTopMenuPath) && normalizedTopMenuPath) {
      const score = normalizedTopMenuPath.length;
      if (score > bestScore) {
        bestScore = score;
        bestMatch = topMenu;
        console.log('找到匹配的顶级菜单:', topMenu.meta?.title, '路径:', topMenu.path, '匹配分数:', score);
      }
    }
  }

  if (!bestMatch) {
    console.log('推断顶级菜单：没有找到匹配的菜单');
  }

  return bestMatch;
};

// 新增：根据推断的顶级菜单找到合适的二级菜单页面
const findAccessiblePageInTopMenu = (topMenu) => {
  console.log('在顶级菜单中查找可访问页面:', topMenu);

  // 辅助函数：验证路径是否有对应的路由
  const validateRoute = (path) => {
    const currentRoutes = router.getRoutes();
    const existingRoute = currentRoutes.find(route => route.path === path);
    return !!existingRoute;
  };

  // 如果没有子菜单，则直接返回该菜单路径
  if (!topMenu.children || topMenu.children.length === 0) {
    const path = topMenu.path;
    if (validateRoute(path)) {
      return path;
    } else {
      return '/index';
    }
  }

  // 查找第一个二级菜单（非隐藏的）
  const firstChild = topMenu.children.find(child => !child.hidden);

  if (!firstChild) {
    const path = topMenu.path;
    if (validateRoute(path)) {
      return path;
    } else {
      return '/index';
    }
  }

  // 构建二级菜单路径
  let secondLevelPath;
  if (firstChild.path.startsWith('/')) {
    secondLevelPath = firstChild.path;
  } else {
    const parentPath = topMenu.path.endsWith('/') ? topMenu.path.slice(0, -1) : topMenu.path;
    secondLevelPath = `${parentPath}/${firstChild.path}`;
  }

  // 验证二级菜单路径
  if (validateRoute(secondLevelPath)) {
    // 如果二级菜单没有子菜单，则直接返回二级菜单路径
    if (!firstChild.children || firstChild.children.length === 0) {
      return secondLevelPath;
    }
  } else {
    const parentPath = topMenu.path;
    if (validateRoute(parentPath)) {
      return parentPath;
    } else {
      return '/index';
    }
  }

  // 查找第一个三级菜单（非隐藏的）
  const firstGrandChild = firstChild.children.find(child => !child.hidden);

  if (!firstGrandChild) {
    return secondLevelPath;
  }

  // 构建三级菜单完整路径
  let fullPath;
  if (firstGrandChild.path.startsWith('/')) {
    fullPath = firstGrandChild.path;
  } else {
    const parentPath = secondLevelPath.endsWith('/') ? secondLevelPath.slice(0, -1) : secondLevelPath;
    fullPath = `${parentPath}/${firstGrandChild.path}`;
  }

  // 验证三级菜单路径
  if (validateRoute(fullPath)) {
    return fullPath;
  } else {
    return secondLevelPath;
  }
};

router.beforeEach((to, from, next) => {
  NProgress.start()
  console.log('路由跳转开始to.query.title：', to);
  const menuTitle_gy = localStorage.getItem('menuTitle_gy');

  // 改进标题设置逻辑
  if (to.query.title) {
    // 如果URL中有title参数，直接使用
    document.title = to.query.title;
  } else if (to.path === '/login') {
    // 登录页使用特定标题
    document.title = 'DWS-登录';
  } else {
    // 其他页面
    if(menuTitle_gy){
      console.log('111111111111111')
      document.title = 'DWS-'+menuTitle_gy;
    }else {
      // 没有标题元数据的默认情况
      console.log('2222222222222222')
      document.title = 'DWS-项目工程';
    }
    // if (to.meta.title) {
    //   // 如果路由有标题元数据，使用"DWS-项目工程"作为前缀
    //   console.log('设置标题==============>：', to.meta.title);
    //   // useSettingsStore().setTitle(to.meta.title, 'DWS-项目工程');
    // }

  }

  if (getToken()) {
    /* has token*/
    if (to.path === '/login') {
      // 如果用户已登录且尝试访问登录页，允许访问，不再自动跳转到首页
      next()
      NProgress.done()
    } else if (isWhiteList(to.path)) {
      // 白名单路径直接放行
      next()
    }else if(to.path === '/index'){
      // debugger
  // 设置相关的模块状态 - 使用正确的 Pinia 语法
  // useAppStore().setActiveModule('/soldering'); // 设置为焊接工艺模块
  // useAppStore().setActiveTopNavMenu('/soldering');

  // 不再自动重定向，而是正常处理路由
  if (useUserStore().roles.length === 0) {
    isRelogin.show = true
    useUserStore().getInfo().then(() => {
      isRelogin.show = false
      const lastRoleId = localStorage.getItem('lastSelectedRoleId');
      usePermissionStore().generateRoutes(lastRoleId).then(accessRoutes => {
        accessRoutes.forEach(route => {
          if (!isHttp(route.path)) {
            router.addRoute(route)
          }
        })

        // 初始化第一个菜单的资源菜单
        setTimeout(() => {
          initializeFirstMenuResources();
        }, 100);

        // 直接访问 /index 页面，而不是重定向
        next({ path: '/index', replace: true })
      })
    }).catch(err => {
      useUserStore().logOut().then(() => {
        ElMessage.error(err)
        next({ path: '/' })
      })
    })
  } else {
    // 用户已有角色信息，直接访问 /index
    next();
  }
} else {
      if (useUserStore().roles.length === 0) {
        isRelogin.show = true
        // 判断当前用户是否已拉取完user_info信息
        useUserStore().getInfo().then(() => {
          isRelogin.show = false
          // 获取缓存的角色ID
          const lastRoleId = localStorage.getItem('lastSelectedRoleId');
          usePermissionStore().generateRoutes(lastRoleId).then(accessRoutes => {
            // 根据roles权限生成可访问的路由表
            accessRoutes.forEach(route => {
              if (!isHttp(route.path)) {
                router.addRoute(route) // 动态添加可访问路由表
              }
            })

            // 新增：自动初始化第一个菜单的资源菜单
            setTimeout(() => {
              initializeFirstMenuResources();
            }, 100);

            // 检查是否有指定的目标菜单路径
            const targetMenu = to.query.targetMenu;
            if (targetMenu) {
              // 查找该菜单下的第一个可访问页面
              const targetPath = findFirstAccessiblePage(targetMenu);
              console.log('从登录页跳转到目标菜单页面:', targetPath);

              // 验证目标路径是否有效
              const currentRoutes = router.getRoutes();
              const existingRoute = currentRoutes.find(route => route.path === targetPath);

              if (existingRoute) {
                next({ path: targetPath, replace: true });
              } else {
                console.warn(`目标路径 ${targetPath} 不存在，重定向到默认首页`);
                next({ path: '/index', replace: true });
              }
            } else if (isStaticRoute(to.path) || isWhiteList(to.path)) {
              // 如果目标路径是静态路由或白名单路径，直接放行
              console.log('目标路径为静态路由或白名单，直接放行:', to.path);
              next();
            } else {
              // 修改：动态路由注册完成后，再检查当前路径的有效性
              console.log('动态路由注册完成，检查当前路径:', to.path);

              // 等待一个微任务周期，确保路由完全注册
              setTimeout(() => {
                const currentRoutes = router.getRoutes();
                const existingRoute = currentRoutes.find(route => route.path === to.path);

                if (existingRoute) {
                  console.log('当前路径在动态路由中找到，直接访问:', to.path);
                  // 路径有效，继续当前导航
                  // next({ path: to.path, replace: true });
                   // 对于 /index 路径，直接访问而不做任何重定向
                  if (to.path === '/index') {
                    next();
                  } else {
                    // 路径有效，继续当前导航
                    next({ path: to.path, replace: true });
                  }
                } else {
                  console.log('当前路径在动态路由中未找到，根据路径推断顶级菜单:', to.path);
                  // 根据当前路径推断应该激活的顶级菜单
                  const inferredTopMenu = inferTopMenuFromCurrentPath(to.path);

                  if (inferredTopMenu) {
                    console.log('推断出的顶级菜单:', inferredTopMenu.meta?.title);
                    // 跳转到推断菜单下的第一个可访问页面
                    const targetPath = findAccessiblePageInTopMenu(inferredTopMenu);
                    console.log('跳转到推断菜单下的第一个页面:', targetPath);
                    // next({ path: targetPath, replace: true });
                     // 对于 /index 路径，我们希望停留在此页面，而不是跳转
                    if (to.path === '/index') {
                      next();
                    } else {
                      next({ path: targetPath, replace: true });
                    }
                  } else {
                    // 如果无法推断顶级菜单，使用第一个菜单的第一个页面
                    // console.log('无法推断顶级菜单，使用第一个菜单的第一个页面');
                    // const targetPath = findFirstAccessiblePage();
                    // console.log('跳转到第一个菜单的第一个页面:', targetPath);

                    // // 验证目标路径是否有效
                    // const finalRoutes = router.getRoutes();
                    // const finalRoute = finalRoutes.find(route => route.path === targetPath);

                    // if (finalRoute) {
                    //   next({ path: targetPath, replace: true });
                    // } else {
                    //   console.warn(`计算出的目标路径 ${targetPath} 不存在，重定向到默认首页`);
                    //   next({ path: '/index', replace: true });
                    // }
                    // 如果无法推断顶级菜单，对于 /index 路径，我们应该让它停留
                    if (to.path === '/index') {
                      console.log('访问 /index 路径，停留在该页面');
                      next();
                    } else {
                      // 使用第一个菜单的第一个页面
                      console.log('无法推断顶级菜单，使用第一个菜单的第一个页面');
                      const targetPath = findFirstAccessiblePage();
                      console.log('跳转到第一个菜单的第一个页面:', targetPath);

                      // 验证目标路径是否有效
                      const finalRoutes = router.getRoutes();
                      const finalRoute = finalRoutes.find(route => route.path === targetPath);

                      if (finalRoute) {
                        next({ path: targetPath, replace: true });
                      } else {
                        console.warn(`计算出的目标路径 ${targetPath} 不存在，重定向到默认首页`);
                        next({ path: '/index', replace: true });
                      }
                    }
                  }
                }
              }, 50); // 给一点时间确保路由注册完成
            }
          })
        }).catch(err => {
          useUserStore().logOut().then(() => {
            ElMessage.error(err)
            next({ path: '/' })
          })
        })
      } else {
        // 用户已有角色信息，进行正常的404检查
        if (to.matched.length === 0 && to.path !== '/login' && to.path !== '/' && !isStaticRoute(to.path)) {
          console.log('检测到404路径:', to.path);

          // 获取当前已注册的路由列表，用于验证路径是否有效
          const currentRoutes = router.getRoutes();
          const existingRoute = currentRoutes.find(route => route.path === to.path);

          if (existingRoute) {
            console.log('路径', to.path, '已在路由表中注册，允许访问');
            next();
            return;
          }

          // 尝试根据路径找到合适的回退页面
          const pathParts = to.path.split('/').filter(Boolean);
          console.log('路径片段:', pathParts);

          if (pathParts.length >= 2) {
            // 如果是三级或四级路径，尝试回退到二级菜单
            const secondLevelPath = '/' + pathParts.slice(0, 2).join('/');
            console.log('尝试回退到二级菜单路径:', secondLevelPath);

            // 检查二级菜单路径是否存在
            const router_routes = router.getRoutes();
            const secondLevelRoute = router_routes.find(route => route.path === secondLevelPath);

            if (secondLevelRoute) {
              console.log('找到二级菜单路由，重定向到:', secondLevelPath);
              next({ path: secondLevelPath, replace: true });
              return;
            } else {
              // 如果二级菜单也不存在，尝试回退到一级菜单
              const firstLevelPath = '/' + pathParts[0];
              console.log('尝试回退到一级菜单路径:', firstLevelPath);

              const firstLevelRoute = router_routes.find(route => route.path === firstLevelPath);
              if (firstLevelRoute) {
                console.log('找到一级菜单路由，重定向到:', firstLevelPath);
                next({ path: firstLevelPath, replace: true });
                return;
              }
            }
          }

          // 如果找不到合适的回退路径，重定向到首页
          console.log('无法找到合适的回退路径，重定向到首页');
          next({ path: '/index', replace: true });
          return;
        } else {
          // 正常路由，直接放行
          next();
        }
      }
    }
  } else {
    // 没有token
    if (isWhiteList(to.path)) {
      // 在免登录白名单，直接进入
      next()
    } else {
      next(`/login?redirect=${to.fullPath}`) // 否则全部重定向到登录页
      NProgress.done()
    }
  }
})

// 新增：自动初始化第一个菜单的资源菜单
function initializeFirstMenuResources() {
  const permissionStore = usePermissionStore();
  const appStore = useAppStore();

  // 获取当前路由信息
  const currentRoute = router.currentRoute.value;
  const currentPath = currentRoute.path;

  console.log('初始化菜单资源，当前路径:', currentPath);

  // 获取顶部路由
  const topRouters = permissionStore.topbarRouters;

  if (!topRouters || topRouters.length === 0) {
    console.log('没有可用的顶部路由，跳过初始化');
    return;
  }

  // 标准化路径的辅助函数
  const normalizePath = (path) => {
    if (!path) return '';
    return path.replace(/^\/+/, '').replace(/\/+$/, '');
  };

  const normalizedCurrentPath = normalizePath(currentPath);
  console.log('标准化当前路径:', normalizedCurrentPath);

  // 查找当前路径对应的二级菜单
  let targetSecondMenu = null;
  let bestMatchScore = 0;

  // 遍历所有一级菜单
  for (const topMenu of topRouters) {
    if (topMenu.children && topMenu.children.length > 0) {
      for (const secondMenu of topMenu.children) {
        // 构建二级菜单的完整路径
        let secondMenuFullPath = '';
        if (secondMenu.path.startsWith('/') || secondMenu.path.startsWith('http')) {
          secondMenuFullPath = secondMenu.path;
        } else {
          const topMenuPath = topMenu.path.endsWith('/') ? topMenu.path.slice(0, -1) : topMenu.path;
          secondMenuFullPath = `${topMenuPath}/${secondMenu.path}`;
        }

        const normalizedSecondMenuPath = normalizePath(secondMenuFullPath);

        // 检查当前路径是否匹配该二级菜单路径
        if (normalizedCurrentPath.startsWith(normalizedSecondMenuPath) && normalizedSecondMenuPath) {
          const matchScore = normalizedSecondMenuPath.length;
          if (matchScore > bestMatchScore) {
            bestMatchScore = matchScore;
            targetSecondMenu = secondMenu;
            console.log('找到匹配的二级菜单:', secondMenu, '路径:', secondMenuFullPath);
          }
        }
      }
    }
  }

  // 如果没有找到匹配的二级菜单，使用第一个有子菜单的二级菜单
  if (!targetSecondMenu) {
    console.log('没有找到匹配的二级菜单，查找第一个有子菜单的二级菜单');
    for (const topMenu of topRouters) {
      if (topMenu.children && topMenu.children.length > 0) {
        for (const secondMenu of topMenu.children) {
          if (secondMenu.children && secondMenu.children.length > 0) {
            targetSecondMenu = secondMenu;
            console.log('使用第一个有子菜单的二级菜单作为备选:', secondMenu);
            break;
          }
        }
        if (targetSecondMenu) break;
      }
    }
  }

  // 如果找到了对应的二级菜单，提取其子菜单作为资源菜单
  if (targetSecondMenu) {
    console.log('初始化二级菜单的子菜单为资源菜单:', targetSecondMenu);

    // 构建二级菜单的完整路径用于提取
    let targetPath = targetSecondMenu.path;
    if (!targetPath.startsWith('/') && !targetPath.startsWith('http')) {
      // 需要找到其父菜单路径
      for (const topMenu of topRouters) {
        if (topMenu.children && topMenu.children.includes(targetSecondMenu)) {
          const topMenuPath = topMenu.path.endsWith('/') ? topMenu.path.slice(0, -1) : topMenu.path;
          targetPath = `${topMenuPath}/${targetSecondMenu.path}`;
          break;
        }
      }
    }

    console.log('用于提取资源菜单的二级菜单路径:', targetPath);

    // 提取该二级菜单的子菜单作为资源菜单
    const resourceMenus = permissionStore.extractResourceMenus(targetPath);
    console.log('提取到的三级资源菜单:', resourceMenus);

    permissionStore.setResourceMenus(resourceMenus);
    appStore.setActiveResourceTab(true);

    console.log('初始化资源菜单完成');
  } else {
    console.log('没有找到任何可用的二级菜单，无法初始化资源菜单');
  }
}

router.afterEach((to) => {
  NProgress.done()

  // 更新activeModule，确保导航菜单显示正确的子菜单
  // 但排除静态路由和白名单路径
  if (to.path === '/index') {
    // 确保焊接工艺菜单保持激活状态
    useAppStore().setActiveModule('/soldering');
    useAppStore().setActiveTopNavMenu('/soldering');
  }
 else if (to.path && to.path !== '/' && to.path !== '/login' &&
      !isStaticRoute(to.path) && !isWhiteList(to.path)) {
    // 提取路径的第一段作为模块名称
    const pathParts = to.path.split('/').filter(Boolean);
    if (pathParts.length > 0) {
      const modulePath = '/' + pathParts[0];
      // 如果不是 /user/* 路径，才更新 activeModule
      if (pathParts[0] !== 'user') {
        console.log('Route changed, setting active module to:', modulePath);
        useAppStore().setActiveModule(modulePath);

        // 新增：路由变化时也自动更新资源菜单
        setTimeout(() => {
          updateResourceMenusForCurrentRoute(modulePath);
        }, 50);
      } else {
        //  useAppStore().setActiveModule(modulePath);
        // // 新增：路由变化时也自动更新资源菜单
        // setTimeout(() => {
        //   updateResourceMenusForCurrentRoute(modulePath);
        // }, 50);
        // 对于 /user/* 路径，保持 activeModule 不变
        // 可以选择性地打印日志，了解当前 activeModule 状态
        // console.log('Route is under /user, active module not changed. Current activeModule:', useAppStore().activeModule);
      }
    }
  } else if (isStaticRoute(to.path) || isWhiteList(to.path)) {
    // 对于静态路由和白名单路径，不更新 activeModule 和资源菜单
    console.log('Static route or whitelist path, not updating activeModule:', to.path);
  }
})

// 新增：根据当前路由更新资源菜单
function updateResourceMenusForCurrentRoute(modulePath) {
  const permissionStore = usePermissionStore();
  const appStore = useAppStore();

  console.log('根据路由更新资源菜单，模块路径:', modulePath);

  // 检查TopNav组件是否有用户当前选择的菜单
  // 通过检查document中的TopNav组件状态来获取当前用户选择
  const topNavComponent = document.querySelector('.topmenu-container');
  if (topNavComponent) {
    // 检查是否有活跃的菜单项
    const activeMenuItem = topNavComponent.querySelector('.el-menu-item.is-active');
    if (activeMenuItem) {
      const activeMenuPath = activeMenuItem.getAttribute('index');
      if (activeMenuPath) {
        console.log('检测到用户已选择的菜单，保持当前资源菜单:', activeMenuPath);

        // 验证当前资源菜单是否对应该选择的菜单
        const currentResourceMenus = permissionStore.resourceMenus;
        if (currentResourceMenus && currentResourceMenus.length > 0) {
          console.log('当前已有资源菜单，保持不变');
          return; // 保持当前的资源菜单，不进行更新
        }

        // 如果没有资源菜单，则为当前选择的菜单重新生成
        console.log('为当前选择的菜单重新生成资源菜单:', activeMenuPath);
        const resourceMenus = permissionStore.extractResourceMenus(activeMenuPath);
        permissionStore.setResourceMenus(resourceMenus);
        appStore.setActiveResourceTab(true);
        return;
      }
    }
  }

  // 如果没有检测到用户明确的菜单选择，则继续原有的自动匹配逻辑
  console.log('没有检测到用户菜单选择，进行自动匹配');

  // 获取当前路由信息
  const currentRoute = router.currentRoute.value;
  const currentPath = currentRoute.path;

  console.log('当前路径:', currentPath);

  // 获取顶部路由
  const topRouters = permissionStore.topbarRouters;

  if (!topRouters || topRouters.length === 0) {
    console.log('没有可用的顶部路由');
    return;
  }

  // 标准化路径的辅助函数
  const normalizePath = (path) => {
    if (!path) return '';
    return path.replace(/^\/+/, '').replace(/\/+$/, '');
  };

  const normalizedCurrentPath = normalizePath(currentPath);

  // 查找当前路径对应的二级菜单
  let targetSecondMenu = null;
  let bestMatchScore = 0;

  // 遍历所有一级菜单
  for (const topMenu of topRouters) {
    if (topMenu.children && topMenu.children.length > 0) {
      for (const secondMenu of topMenu.children) {
        // 构建二级菜单的完整路径
        let secondMenuFullPath = '';
        if (secondMenu.path.startsWith('/') || secondMenu.path.startsWith('http')) {
          secondMenuFullPath = secondMenu.path;
        } else {
          const topMenuPath = topMenu.path.endsWith('/') ? topMenu.path.slice(0, -1) : topMenu.path;
          secondMenuFullPath = `${topMenuPath}/${secondMenu.path}`;
        }

        const normalizedSecondMenuPath = normalizePath(secondMenuFullPath);

        // 检查当前路径是否匹配该二级菜单路径
        if (normalizedCurrentPath.startsWith(normalizedSecondMenuPath) && normalizedSecondMenuPath) {
          const matchScore = normalizedSecondMenuPath.length;
          if (matchScore > bestMatchScore) {
            bestMatchScore = matchScore;
            targetSecondMenu = { menu: secondMenu, fullPath: secondMenuFullPath };
            console.log('自动匹配找到二级菜单:', secondMenu, '路径:', secondMenuFullPath);
          }
        }
      }
    }
  }

  // 如果找到了匹配的二级菜单，更新资源菜单
  if (targetSecondMenu) {
    console.log('自动匹配成功，更新资源菜单:', targetSecondMenu);

    // 提取该二级菜单的子菜单作为资源菜单
    const resourceMenus = permissionStore.extractResourceMenus(targetSecondMenu.fullPath);
    console.log('自动匹配的资源菜单:', resourceMenus);

    permissionStore.setResourceMenus(resourceMenus);
    appStore.setActiveResourceTab(true);

    console.log('自动匹配资源菜单更新完成');
  } else {
    console.log('自动匹配没有找到匹配的二级菜单，保持当前资源菜单');
  }
}
