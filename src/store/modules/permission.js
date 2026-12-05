import auth from '@/plugins/auth'
import router, { constantRoutes, dynamicRoutes } from '@/router'
import { getRouters } from '@/api/menu'
import Layout from '@/layout/index'
import ParentView from '@/components/ParentView'
import InnerLink from '@/layout/components/InnerLink'
import { withRouteComponentName } from '@/utils/routeComponent'

// 匹配views里面所有的.vue文件
const modules = import.meta.glob('./../../views/**/*.vue')

// 将顶层菜单的子菜单提取为一级菜单
function flattenTopLevelMenus(routes) {
  let result = [];
  routes.forEach(route => {
    // 如果有子菜单，直接将其添加到结果中，忽略顶层菜单的alwaysShow属性
    if (route.children && route.children.length > 0) {
      // 将子菜单添加到结果中
      result = result.concat(route.children);
    } else {
      // 保留没有子菜单的菜单
      result.push(route);
    }
  });
  return result;
}

const usePermissionStore = defineStore(
  'permission',
  {
    state: () => ({
      routes: [],
      addRoutes: [],
      defaultRoutes: [],
      topbarRouters: [],
      sidebarRouters: [],
      resourceMenus: []
    }),
    actions: {
      setRoutes(routes) {
        this.addRoutes = routes
        this.routes = constantRoutes.concat(routes)
      },
      setDefaultRoutes(routes) {
        this.defaultRoutes = constantRoutes.concat(routes)
      },
      setTopbarRoutes(routes) {
        this.topbarRouters = routes
      },
      setSidebarRouters(routes) {
        this.sidebarRouters = routes
      },
      setResourceMenus(menus) {
        this.resourceMenus = menus
      },
      extractResourceMenus(path) {
        console.log('提取资源菜单，目标路径:', path);
        console.log('可用的顶部路由:', this.topbarRouters);

        if (!path || !this.topbarRouters || this.topbarRouters.length === 0) {
          console.log('路径为空或没有可用路由');
          return [];
        }

        // 增强的路径标准化函数
        const normalizePath = (p) => {
          if (!p) return '';
          // 移除前后的斜杠，并转换为小写
          return p.replace(/^\/+/, '').replace(/\/+$/, '').toLowerCase();
        };

        const normalizedPath = normalizePath(path);
        console.log('标准化后的目标路径:', normalizedPath);

        // 这里需要找到目标路径对应的菜单项，并返回其子菜单
        let targetMenuItem = null;

        console.log('开始查找目标菜单项...');

        // 遍历所有一级菜单
        for (const topMenu of this.topbarRouters) {
          // 检查一级菜单的子菜单（二级菜单）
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
              console.log('检查二级菜单路径:', normalizedSecondMenuPath, '目标路径:', normalizedPath);

              // 检查是否匹配目标路径
              if (normalizedSecondMenuPath === normalizedPath) {
                targetMenuItem = secondMenu;
                console.log('找到精确匹配的二级菜单:', targetMenuItem);
                break;
              }
            }
          }

          if (targetMenuItem) break;
        }

        // 如果没有找到精确匹配的二级菜单，尝试模糊匹配
        if (!targetMenuItem) {
          console.log('精确匹配失败，尝试模糊匹配...');
          for (const topMenu of this.topbarRouters) {
            if (topMenu.children && topMenu.children.length > 0) {
              for (const secondMenu of topMenu.children) {
                let secondMenuFullPath = '';
                if (secondMenu.path.startsWith('/') || secondMenu.path.startsWith('http')) {
                  secondMenuFullPath = secondMenu.path;
                } else {
                  const topMenuPath = topMenu.path.endsWith('/') ? topMenu.path.slice(0, -1) : topMenu.path;
                  secondMenuFullPath = `${topMenuPath}/${secondMenu.path}`;
                }

                const normalizedSecondMenuPath = normalizePath(secondMenuFullPath);

                // 模糊匹配：检查目标路径是否包含该菜单路径，或菜单路径是否包含目标路径
                if (normalizedPath.includes(normalizedSecondMenuPath) ||
                    normalizedSecondMenuPath.includes(normalizedPath)) {
                  targetMenuItem = secondMenu;
                  console.log('找到模糊匹配的二级菜单:', targetMenuItem);
                  break;
                }
              }
            }

            if (targetMenuItem) break;
          }
        }

        // 如果找到了目标二级菜单，返回其子菜单（三级菜单）
        if (targetMenuItem) {
          const resourceMenus = targetMenuItem.children || [];
          console.log('提取到的三级资源菜单:', resourceMenus);
          return resourceMenus;
        }

        // 如果仍然没有找到，使用第一个可用的二级菜单的子菜单作为备用
        console.log('没有找到匹配的二级菜单，使用第一个可用的二级菜单的子菜单作为备用');
        for (const topMenu of this.topbarRouters) {
          if (topMenu.children && topMenu.children.length > 0) {
            const firstSecondMenu = topMenu.children[0];
            if (firstSecondMenu && firstSecondMenu.children && firstSecondMenu.children.length > 0) {
              console.log('使用第一个二级菜单的子菜单作为备用:', firstSecondMenu.children);
              return firstSecondMenu.children;
            }
          }
        }

        console.log('没有找到任何可用的三级菜单');
        return [];
      },
      // 新增：获取三级菜单列表（用于生成左侧标签页）
      getThirdLevelMenus(secondLevelPath) {
        console.log('获取三级菜单列表，二级菜单路径:', secondLevelPath);

        if (!secondLevelPath || !this.topbarRouters || this.topbarRouters.length === 0) {
          console.log('路径为空或没有可用路由');
          return [];
        }

        // 标准化路径的辅助函数
        const normalizePath = (p) => {
          if (!p) return '';
          return p.replace(/^\/+/, '').replace(/\/+$/, '').toLowerCase();
        };

        const normalizedPath = normalizePath(secondLevelPath);
        console.log('标准化后的二级菜单路径:', normalizedPath);

        // 查找目标二级菜单
        let targetSecondMenu = null;

        for (const topMenu of this.topbarRouters) {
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

              if (normalizedSecondMenuPath === normalizedPath) {
                targetSecondMenu = secondMenu;
                console.log('找到匹配的二级菜单:', targetSecondMenu);
                break;
              }
            }
          }

          if (targetSecondMenu) break;
        }

        // 返回三级菜单列表
        if (targetSecondMenu && targetSecondMenu.children) {
          console.log('返回三级菜单列表:', targetSecondMenu.children);
          return targetSecondMenu.children;
        }

        console.log('没有找到三级菜单');
        return [];
      },
      // 新增：获取四级菜单列表
      getFourthLevelMenus(thirdLevelPath) {
        console.log('获取四级菜单列表，三级菜单路径:', thirdLevelPath);

        if (!thirdLevelPath || !this.topbarRouters || this.topbarRouters.length === 0) {
          console.log('路径为空或没有可用路由');
          return [];
        }

        // 标准化路径的辅助函数
        const normalizePath = (p) => {
          if (!p) return '';
          return p.replace(/^\/+/, '').replace(/\/+$/, '').toLowerCase();
        };

        const normalizedPath = normalizePath(thirdLevelPath);
        console.log('标准化后的三级菜单路径:', normalizedPath);

        // 查找目标三级菜单
        let targetThirdMenu = null;

        // 遍历所有一级菜单
        for (const topMenu of this.topbarRouters) {
          if (topMenu.children && topMenu.children.length > 0) {
            // 遍历二级菜单
            for (const secondMenu of topMenu.children) {
              if (secondMenu.children && secondMenu.children.length > 0) {
                // 遍历三级菜单
                for (const thirdMenu of secondMenu.children) {
                  // 构建三级菜单的完整路径
                  let thirdMenuFullPath = '';
                  if (thirdMenu.path.startsWith('/') || thirdMenu.path.startsWith('http')) {
                    thirdMenuFullPath = thirdMenu.path;
                  } else {
                    // 构建完整路径：一级路径/二级路径/三级路径
                    let fullPath = topMenu.path;
                    if (!fullPath.endsWith('/')) fullPath += '/';
                    fullPath += secondMenu.path;
                    if (!fullPath.endsWith('/')) fullPath += '/';
                    fullPath += thirdMenu.path;
                    thirdMenuFullPath = fullPath;
                  }

                  const normalizedThirdMenuPath = normalizePath(thirdMenuFullPath);

                  // 精确匹配或包含匹配
                  if (normalizedThirdMenuPath === normalizedPath ||
                      normalizedPath.includes(normalizedThirdMenuPath) ||
                      normalizedThirdMenuPath.includes(normalizedPath)) {
                    targetThirdMenu = thirdMenu;
                    console.log('找到匹配的三级菜单:', targetThirdMenu, '路径:', thirdMenuFullPath);
                    break;
                  }
                }
              }
              if (targetThirdMenu) break;
            }
          }
          if (targetThirdMenu) break;
        }

        // 返回四级菜单列表
        if (targetThirdMenu && targetThirdMenu.children) {
          console.log('返回四级菜单列表:', targetThirdMenu.children);
          return targetThirdMenu.children;
        }

        console.log('没有找到四级菜单');
        return [];
      },
      generateRoutes(roleId) {
        /** 同一角色并发/重复进入时复用同一次 /getRouters，避免进入焊接生产打两次 */
        if (this._generateRoutesPromise && this._generateRoutesRoleId === roleId) {
          return this._generateRoutesPromise
        }
        this._generateRoutesRoleId = roleId
        this._generateRoutesPromise = new Promise(resolve => {
          getRouters(roleId).then(res => {
            console.log('Backend router data received:', res.data);
            const sdata = JSON.parse(JSON.stringify(res.data))
            const rdata = JSON.parse(JSON.stringify(res.data))
            const defaultData = JSON.parse(JSON.stringify(res.data))
            const sidebarRoutes = filterAsyncRouter(sdata)
            const rewriteRoutes = filterAsyncRouter(rdata, false, true)
            const defaultRoutes = filterAsyncRouter(defaultData)
            const asyncRoutes = filterDynamicRoutes(dynamicRoutes)

            console.log('Filtered sidebar routes:', sidebarRoutes);
            console.log('Filtered default routes:', defaultRoutes);

            // 添加动态路由
            asyncRoutes.forEach(route => {
              try {
                router.addRoute(route)
                console.log('Added dynamic route:', route.path);
              } catch (error) {
                console.error('Error adding route:', route.path, error);
              }
            })

            // 添加从后端获取的路由 - 修复三级菜单问题
            rewriteRoutes.forEach(route => {
              try {
                router.addRoute(route)
                console.log('Added rewrite route:', route.path);

                // 检查并单独注册三级菜单和四级菜单
                if (route.children) {
                  route.children.forEach(child => {
                    // 注册二级菜单路由
                    if (child.component && child.path) {
                      try {
                        let secondLevelPath = '';
                        if (child.path.startsWith('/') || child.path.startsWith('http')) {
                          secondLevelPath = child.path;
                        } else {
                          const routePath = route.path.endsWith('/') ? route.path.slice(0, -1) : route.path;
                          secondLevelPath = `${routePath}/${child.path}`;
                        }

                        const secondLevelRoute = {
                          path: secondLevelPath,
                          name: child.name,
                          component: child.component,
                          meta: child.meta,
                          redirect: child.redirect
                        };
                        router.addRoute(secondLevelRoute);
                        console.log('Added second level route:', secondLevelPath);
                      } catch (err) {
                        console.error('Error adding second level route:', child.path, err);
                      }
                    }

                    if (child.children) {
                      child.children.forEach(grandChild => {
                        // 构建三级菜单的完整路径
                        let thirdLevelPath = '';
                        if (grandChild.path.startsWith('/') || grandChild.path.startsWith('http')) {
                          thirdLevelPath = grandChild.path;
                        } else {
                          let fullPath = route.path;
                          if (!fullPath.endsWith('/')) fullPath += '/';
                          fullPath += child.path;
                          if (!fullPath.endsWith('/')) fullPath += '/';
                          fullPath += grandChild.path;
                          thirdLevelPath = fullPath;
                        }

                        // 单独注册三级菜单路由
                        try {
                          const thirdLevelRoute = {
                            path: thirdLevelPath,
                            name: grandChild.name,
                            component: grandChild.component,
                            meta: grandChild.meta,
                            redirect: grandChild.redirect
                          };
                          router.addRoute(thirdLevelRoute);
                          console.log('Added third level route:', thirdLevelPath);

                          // 为三级菜单添加可能的别名
                          if (grandChild.name) {
                            // 创建名称别名路由，增加路由匹配成功率
                            const aliasRoute = {
                              path: `/direct-${grandChild.name.toLowerCase()}`,
                              name: `Direct${grandChild.name}`,
                              component: grandChild.component,
                              meta: { ...grandChild.meta, original: thirdLevelPath }
                            };

                            try {
                              router.addRoute(aliasRoute);
                              console.log('Added alias route for third level:', aliasRoute.path);
                            } catch (aliasErr) {
                              console.error('Error adding alias route:', aliasErr);
                            }
                          }

                          // 添加无参数版本的路由 (处理有些三级菜单带参数的情况)
                          if (thirdLevelPath.includes(':')) {
                            try {
                              const noParamPath = thirdLevelPath.replace(/\/:[^\/]+/g, '');
                              if (noParamPath !== thirdLevelPath) {
                                const noParamRoute = {
                                  path: noParamPath,
                                  name: `${grandChild.name}NoParam`,
                                  component: grandChild.component,
                                  meta: grandChild.meta
                                };
                                router.addRoute(noParamRoute);
                                console.log('Added no-param version of route:', noParamPath);
                              }
                            } catch (noParamErr) {
                              console.error('Error adding no-param route:', noParamErr);
                            }
                          }

                          // 检查并注册四级菜单
                          if (grandChild.children) {
                            grandChild.children.forEach(greatGrandChild => {
                              let fourthLevelPath = '';
                              if (greatGrandChild.path.startsWith('/') || greatGrandChild.path.startsWith('http')) {
                                fourthLevelPath = greatGrandChild.path;
                              } else {
                                fourthLevelPath = `${thirdLevelPath}/${greatGrandChild.path}`;
                              }

                              // 单独注册四级菜单路由
                              try {
                                const fourthLevelRoute = {
                                  path: fourthLevelPath,
                                  name: greatGrandChild.name,
                                  component: greatGrandChild.component,
                                  meta: greatGrandChild.meta
                                };
                                router.addRoute(fourthLevelRoute);
                                console.log('Added fourth level route:', fourthLevelPath);
                              } catch (err) {
                                console.error('Error adding fourth level route:', fourthLevelPath, err);
                              }
                            });
                          }
                        } catch (err) {
                          console.error('Error adding third level route:', thirdLevelPath, err);
                        }
                      });
                    }
                  });
                }
              } catch (error) {
                console.error('Error adding rewrite route:', route.path, error);
              }
            });

            // 打印最终路由表
            console.log('Final router table:', router.getRoutes().map(r => ({
              name: r.name,
              path: r.path
            })));

            this.setRoutes(rewriteRoutes)
            this.setSidebarRouters(flattenTopLevelMenus(sidebarRoutes))
            this.setDefaultRoutes(sidebarRoutes)
            this.setTopbarRoutes(defaultRoutes)
            resolve(rewriteRoutes)
          }).catch(error => {
            console.error('Error fetching routes:', error);
             this._generateRoutesPromise = null
            this._generateRoutesRoleId = null
            resolve([]);
          })
        })
        return this._generateRoutesPromise
      }
    }
  })

// 遍历后台传来的路由字符串，转换为组件对象
function filterAsyncRouter(asyncRouterMap, lastRouter = false, type = false) {
  return asyncRouterMap.filter(route => {
    try {
      if (type && route.children) {
        route.children = filterChildren(route.children)
      }

      // 处理redirect字段：将"noRedirect"转换为undefined
      if (route.redirect === 'noRedirect' || route.redirect === 'noredirect') {
        delete route.redirect;
        console.log('Removed noRedirect for route:', route.path);
      }

      if (route.component) {
        // Layout ParentView 组件特殊处理
        if (route.component === 'Layout') {
          route.component = Layout
        } else if (route.component === 'ParentView') {
          route.component = ParentView
        } else if (route.component === 'InnerLink') {
          route.component = InnerLink
        } else {
          console.log('Loading component for route:', route.path, 'component:', route.component);
          route.component = loadView(route.component, route.name)

          if (!route.component) {
            console.warn('Failed to load component for route:', route.path, 'component path:', route.component);
          }
        }
      } else {
        console.warn('Route has no component:', route.path);
      }

      if (route.children != null && route.children && route.children.length) {
        route.children = filterAsyncRouter(route.children, route, type)

        // 为有子菜单但没有redirect的路由设置默认重定向
        if (!route.redirect && (route.component === Layout || route.component === ParentView)) {
          const firstAccessibleChild = findFirstAccessibleChild(route.children, route.path);
          if (firstAccessibleChild) {
            route.redirect = firstAccessibleChild;
            console.log(`Set default redirect for ${route.path} to ${firstAccessibleChild}`);
          }
        }
      } else {
        delete route['children']
        delete route['redirect']
      }

      return true
    } catch (error) {
      console.error('Error processing route:', route.path, error);
      return false
    }
  })
}

function filterChildren(childrenMap, lastRouter = false) {
  var children = []
  childrenMap.forEach(el => {
    // 处理redirect字段：将"noRedirect"转换为undefined
    if (el.redirect === 'noRedirect' || el.redirect === 'noredirect') {
      delete el.redirect;
      console.log('Removed noRedirect for child route:', el.path);
    }

    el.path = lastRouter ? lastRouter.path + '/' + el.path : el.path
    if (el.children && el.children.length && el.component === 'ParentView') {
      children = children.concat(filterChildren(el.children, el))
    } else {
      // 为有子菜单的ParentView组件设置重定向
      if (el.children && el.children.length > 0 && !el.redirect && el.component === 'ParentView') {
        const firstAccessibleChild = findFirstAccessibleChild(el.children, el.path);
        if (firstAccessibleChild) {
          el.redirect = firstAccessibleChild.startsWith('/') ? firstAccessibleChild : `${el.path}/${firstAccessibleChild}`;
          console.log(`Set default redirect for child ${el.path} to ${el.redirect}`);
        }
      }
      children.push(el)
    }
  })
  return children
}

// 辅助函数：查找第一个可访问的子路由
function findFirstAccessibleChild(children, parentPath = '') {
  if (!children || children.length === 0) return null;

  console.log('findFirstAccessibleChild - 输入参数:', { children: children.length, parentPath });

  for (const child of children) {
    if (child.hidden) continue;

    // 构建子路由的完整路径
    let childFullPath = '';
    if (child.path.startsWith('/') || child.path.startsWith('http')) {
      childFullPath = child.path;
    } else {
      childFullPath = parentPath ? `${parentPath}/${child.path}` : child.path;
    }

    console.log('检查子路由:', {
      childPath: child.path,
      childFullPath,
      component: child.component,
      hasChildren: !!(child.children && child.children.length > 0)
    });

    // 如果子路由有具体的组件（不是Layout或ParentView），返回其路径
    if (child.component &&
        child.component !== Layout &&
        child.component !== ParentView &&
        child.component !== 'Layout' &&
        child.component !== 'ParentView' &&
        typeof child.component === 'string' &&
        child.component.includes('/')) {
      console.log('找到具体组件路由:', childFullPath);
      return childFullPath;
    }

    // 如果子路由也是容器组件，递归查找
    if (child.children && child.children.length > 0) {
      const grandChildPath = findFirstAccessibleChild(child.children, childFullPath);
      if (grandChildPath) {
        console.log('递归找到路径:', grandChildPath);
        return grandChildPath;
      }
    }
  }

  // 如果找不到具体页面，返回第一个非隐藏的子路由的完整路径
  const firstVisibleChild = children.find(child => !child.hidden);
  if (firstVisibleChild) {
    let firstChildFullPath = '';
    if (firstVisibleChild.path.startsWith('/') || firstVisibleChild.path.startsWith('http')) {
      firstChildFullPath = firstVisibleChild.path;
    } else {
      firstChildFullPath = parentPath ? `${parentPath}/${firstVisibleChild.path}` : firstVisibleChild.path;
    }
    console.log('返回第一个可见子路由:', firstChildFullPath);
    return firstChildFullPath;
  }

  console.log('未找到任何可用的子路由');
  return null;
}

// 动态路由遍历，验证是否具备权限
export function filterDynamicRoutes(routes) {
  const res = []
  routes.forEach(route => {
    if (route.permissions) {
      if (auth.hasPermiOr(route.permissions)) {
        res.push(route)
      }
    } else if (route.roles) {
      if (auth.hasRoleOr(route.roles)) {
        res.push(route)
      }
    }
  })
  return res
}

export const loadView = (view, routeName) => {
  let res;
  try {
    console.log('Loading view:', view);
    console.log('Available modules:', Object.keys(modules).length);

    for (const path in modules) {
      const dir = path.split('views/')[1].split('.vue')[0];
      if (dir === view) {
        console.log('Found matching module for view:', view, 'path:', path);
        res = () => modules[path]().then(module => withRouteComponentName(module, routeName));
        break;
      }
    }

    if (!res) {
      console.warn('No matching module found for view:', view);
    }
  } catch (error) {
    console.error('Error loading view:', view, error);
  }
  return res
}

export default usePermissionStore
