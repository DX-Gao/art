import { defineStore } from 'pinia'

// 标签视图存储
const useTagsViewStore = defineStore(
  'tags-view',
  {
    state: () => ({
      visitedViews: [],
      cachedViews: [],
      iframeViews: [],
      lastNavigationTime: 0,  // 添加导航时间跟踪
      isNavigating: false,    // 添加导航状态
      navigationThrottle: 300 // 300ms的导航节流时间
    }),
    actions: {
      // 添加导航节流检查
      checkNavigationThrottle() {
        const now = Date.now();
        const isThrottled = now - this.lastNavigationTime < this.navigationThrottle;
        this.lastNavigationTime = now;
        this.isNavigating = true;

        // 两次导航过于接近，返回false
        return !isThrottled;
      },

      // 重置导航状态
      resetNavigationState() {
        setTimeout(() => {
          this.isNavigating = false;
        }, this.navigationThrottle);
      },
      addView(view) {
  this.addVisitedView(view);
  this.addCachedView(view);
},

      // addView(view) {
      //   // 如果快速导航中，跳过处理
      //   if (this.isNavigating && !this.checkNavigationThrottle()) {
      //     console.log('导航过快，跳过添加标签视图');
      //     return;
      //   }
      //   this.addVisitedView(view);
      //   this.addCachedView(view);
      //   this.resetNavigationState();
      // },
      addIframeView(view) {
        // 防御性检查
        if (!view || !view.meta || !view.meta.link) {
          console.warn('尝试添加无效的iframe视图');
          return;
        }

        // 如果已经存在相同fullPath的iframe，则不重复添加
        if (this.iframeViews.some(v => v.fullPath === view.fullPath)) {
          return;
        }
        this.iframeViews.push(
          Object.assign({}, view, {
            title: view.meta.title || 'no-name'
          })
        );
      },
      // addVisitedView(view) {
      //   // 防御性检查
      //   if (!view || !view.fullPath) {
      //     console.warn('尝试添加无效的访问视图');
      //     return;
      //   }

      //   // 如果已经存在相同fullPath的视图，则不重复添加
      //   // 但是，对于支持多标签页的路由，允许添加相同路径但不同参数的标签
      //   const hasMultiTab = view.meta?.multiTab || false;

      //   if (!hasMultiTab && this.visitedViews.some(v => v.fullPath === view.fullPath)) {
      //     // 更新标题
      //     if (view.meta && view.meta.title) {
      //       for (let i = 0; i < this.visitedViews.length; i++) {
      //         if (this.visitedViews[i].fullPath === view.fullPath) {
      //           this.visitedViews[i].title = view.meta.title;
      //           break;
      //         }
      //       }
      //     }
      //     return;
      //   }

      //   this.visitedViews.push(
      //     Object.assign({}, view, {
      //       title: view.meta.title || 'no-name'
      //     })
      //   );
      // },

     // 在 tagsView.js 中，确保 addVisitedView 方法如下：
// addVisitedView(view) {
//   // 防御性检查
//   if (!view || !view.fullPath) {
//     console.warn('尝试添加无效的访问视图');
//     return;
//   }

//   // 检查是否为多标签页路由
//   const hasMultiTab = view.meta?.multiTab || false;

//   if (hasMultiTab) {
//     // 对于多标签页路由，基于fullPath进行唯一性检查（允许相同路径但不同参数）
//     // 但需要确保相同fullPath的标签不会重复添加
//     const exists = this.visitedViews.some(v => v.fullPath === view.fullPath);
//     if (!exists) {
//       this.visitedViews.push(
//         Object.assign({}, view, {
//           title: view.meta.title || 'no-name'
//         })
//       );
//       console.log('添加多标签页:', view.fullPath);
//     } else {
//       console.log('多标签页已存在，不重复添加:', view.fullPath);
//       // 如果已存在，可以更新标题
//       const existingView = this.visitedViews.find(v => v.fullPath === view.fullPath);
//       if (existingView && view.meta && view.meta.title) {
//         existingView.title = view.meta.title;
//       }
//     }
//   } else {
//     // 对于非多标签页路由，使用原有逻辑
//     if (this.visitedViews.some(v => v.fullPath === view.fullPath)) {
//       // 更新标题
//       if (view.meta && view.meta.title) {
//         for (let i = 0; i < this.visitedViews.length; i++) {
//           if (this.visitedViews[i].fullPath === view.fullPath) {
//             this.visitedViews[i].title = view.meta.title;
//             break;
//           }
//         }
//       }
//       return;
//     }

//     this.visitedViews.push(
//       Object.assign({}, view, {
//         title: view.meta.title || 'no-name'
//       })
//     );
//   }
// },
// 在 store 中的 addVisitedView 方法应该如下：
addVisitedView(view) {
  // 防御性检查
  if (!view || !view.fullPath) {
    console.warn('尝试添加无效的访问视图');
    return;
  }

  // 检查是否为多标签页路由
  const hasMultiTab = view.meta?.multiTab || false;

  if (hasMultiTab) {
    // 对于多标签页路由，基于fullPath进行唯一性检查
    // 但允许相同路径不同参数的标签页
    const exists = this.visitedViews.some(v => v.fullPath === view.fullPath);
    if (!exists) {
      this.visitedViews.push(
        Object.assign({}, view, {
          title: view.meta.title || 'no-name'
        })
      );
      console.log('添加多标签页:', view.fullPath);
    } else {
      // 如果标签已存在，更新标题
      const existingView = this.visitedViews.find(v => v.fullPath === view.fullPath);
      if (existingView && view.meta && view.meta.title) {
        existingView.title = view.meta.title;
      }
    }
  } else {
    // 对于非多标签页路由，使用原有逻辑
    if (this.visitedViews.some(v => v.fullPath === view.fullPath)) {
      // 更新标题
      if (view.meta && view.meta.title) {
        for (let i = 0; i < this.visitedViews.length; i++) {
          if (this.visitedViews[i].fullPath === view.fullPath) {
            this.visitedViews[i].title = view.meta.title;
            break;
          }
        }
      }
      return;
    }

    this.visitedViews.push(
      Object.assign({}, view, {
        title: view.meta.title || 'no-name'
      })
    );
  }
},
      addCachedView(view) {
        // 防御性检查
        if (!view || !view.name) {
          return;
        }

        if (this.cachedViews.includes(view.name)) return;
        if (!view.meta.noCache) {
          this.cachedViews.push(view.name);
        }
      },

      delView(view) {
        try {
          // 处理导航节流
          if (this.isNavigating && !this.checkNavigationThrottle()) {
            return new Promise(resolve => resolve({
              visitedViews: [...this.visitedViews],
              cachedViews: [...this.cachedViews]
            }));
          }

          return new Promise(resolve => {
            this.delVisitedView(view);
            this.delCachedView(view);
            resolve({
              visitedViews: [...this.visitedViews],
              cachedViews: [...this.cachedViews]
            });
            this.resetNavigationState();
          });
        } catch (error) {
          console.error('删除视图时出错:', error);
          // 确保Promise总是被解析
          return Promise.resolve({
            visitedViews: [...this.visitedViews],
            cachedViews: [...this.cachedViews]
          });
        }
      },
      delVisitedView(view) {
        // 防御性检查
        if (!view || !view.fullPath) {
          console.warn('尝试删除无效的访问视图');
          return new Promise(resolve => resolve([...this.visitedViews]));
        }

        return new Promise(resolve => {
          for (const [i, v] of this.visitedViews.entries()) {
            if (v.fullPath === view.fullPath) {
              this.visitedViews.splice(i, 1);
              break;
            }
          }
          resolve([...this.visitedViews]);
        });
      },
      delCachedView(view) {
        // 防御性检查
        if (!view || !view.name) {
          console.warn('尝试删除无效的缓存视图');
          return new Promise(resolve => resolve([...this.cachedViews]));
        }

        return new Promise(resolve => {
          const index = this.cachedViews.indexOf(view.name);
          if (index > -1) {
            this.cachedViews.splice(index, 1);
          }
          resolve([...this.cachedViews]);
        });
      },

      delOthersViews(view) {
        try {
          // 处理导航节流
          if (this.isNavigating && !this.checkNavigationThrottle()) {
            return new Promise(resolve => resolve({
              visitedViews: [...this.visitedViews],
              cachedViews: [...this.cachedViews]
            }));
          }

          return new Promise(resolve => {
            this.delOthersVisitedViews(view);
            this.delOthersCachedViews(view);
            resolve({
              visitedViews: [...this.visitedViews],
              cachedViews: [...this.cachedViews]
            });
            this.resetNavigationState();
          });
        } catch (error) {
          console.error('删除其他视图时出错:', error);
          return Promise.resolve({
            visitedViews: [...this.visitedViews],
            cachedViews: [...this.cachedViews]
          });
        }
      },
      delOthersVisitedViews(view) {
        // 防御性检查
        if (!view || !view.fullPath) {
          return new Promise(resolve => resolve([...this.visitedViews]));
        }

        return new Promise(resolve => {
          this.visitedViews = this.visitedViews.filter(v => {
            return v.meta.affix || v.fullPath === view.fullPath || v.path === '/index';
          });
          resolve([...this.visitedViews]);
        });
      },
      delOthersCachedViews(view) {
        // 防御性检查
        if (!view || !view.name) {
          return new Promise(resolve => resolve([...this.cachedViews]));
        }

        return new Promise(resolve => {
          const index = this.cachedViews.indexOf(view.name);
          if (index > -1) {
            this.cachedViews = this.cachedViews.slice(index, index + 1);
          } else {
            // 如果不在缓存视图中，则清空缓存视图
            this.cachedViews = [];
          }
          resolve([...this.cachedViews]);
        });
      },

      delAllViews() {
        try {
          // 处理导航节流
          if (this.isNavigating && !this.checkNavigationThrottle()) {
            return new Promise(resolve => resolve({
              visitedViews: [...this.visitedViews],
              cachedViews: [...this.cachedViews]
            }));
          }

          return new Promise(resolve => {
            this.delAllVisitedViews();
            this.delAllCachedViews();
            resolve({
              visitedViews: [...this.visitedViews],
              cachedViews: [...this.cachedViews]
            });
            this.resetNavigationState();
          });
        } catch (error) {
          console.error('删除所有视图时出错:', error);
          return Promise.resolve({
            visitedViews: [...this.visitedViews],
            cachedViews: [...this.cachedViews]
          });
        }
      },
      delAllVisitedViews() {
        return new Promise(resolve => {
          // 保留affix标签和/index标签（控制台）
          this.visitedViews = this.visitedViews.filter(tag => tag.meta.affix || tag.path === '/index');
          resolve([...this.visitedViews]);
        });
      },
      delAllCachedViews() {
        return new Promise(resolve => {
          this.cachedViews = [];
          resolve([...this.cachedViews]);
        });
      },

      updateVisitedView(view) {
        // 防御性检查
        if (!view || !view.fullPath) {
          return;
        }

        for (let v of this.visitedViews) {
          if (v.fullPath === view.fullPath) {
            v = Object.assign(v, view);
            break;
          }
        }
      },

      delRightTags(view) {
        // 防御性检查
        if (!view || !view.fullPath) {
          return new Promise(resolve => resolve([...this.visitedViews]));
        }

        return new Promise(resolve => {
          const index = this.visitedViews.findIndex(v => v.fullPath === view.fullPath);
          if (index === -1) {
            return resolve([...this.visitedViews]);
          }
          // 保留当前索引及之前的所有标签，移除右侧标签
          this.visitedViews = this.visitedViews.filter((item, idx) => {
            return idx <= index || item.meta.affix || item.path === '/index';
          });
          resolve([...this.visitedViews]);
        });
      },

      delLeftTags(view) {
        // 防御性检查
        if (!view || !view.fullPath) {
          return new Promise(resolve => resolve([...this.visitedViews]));
        }

        return new Promise(resolve => {
          const index = this.visitedViews.findIndex(v => v.fullPath === view.fullPath);
          if (index === -1) {
            return resolve([...this.visitedViews]);
          }
          // 保留当前索引及之后的所有标签，移除左侧标签（除affix和index页面）
          this.visitedViews = this.visitedViews.filter((item, idx) => {
            return idx >= index || item.meta.affix || item.path === '/index';
          });
          resolve([...this.visitedViews]);
        });
      },
      delIframeView(view) {
        // 防御性检查
        if (!view || !view.fullPath) {
          console.warn('尝试删除无效的iframe视图');
          return;
        }

        for (const [i, v] of this.iframeViews.entries()) {
          if (v.fullPath === view.fullPath) {
            this.iframeViews.splice(i, 1);
            break;
          }
        }
      }
    }
  })

export default useTagsViewStore