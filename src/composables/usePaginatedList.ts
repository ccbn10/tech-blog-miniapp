/*
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-08 14:57:49
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 14:58:43
 * @FilePath: \tech-blog-miniapp\src\composables\usePaginatedList.ts
 * @Description: 分页列表组合式函数
 * 提供分页数据管理的通用逻辑，支持下拉刷新和上拉加载更多
 */
import { ref } from 'vue'

/**
 * 分页数据响应类型
 */
export interface PaginatedResponse<T> {
  list: T[]
  total: number
  hasMore: boolean
  page: number
  pageSize: number
}

/**
 * 分页参数类型
 */
export interface PaginatedParams {
  page: number
  pageSize: number
}

/**
 * 分页列表组合式函数
 * @param fetcher 数据获取函数
 * @param initialPageSize 初始每页数量，默认10
 * @returns 分页状态和方法
 */
export function usePaginatedList<T>(
  fetcher: (params: PaginatedParams) => Promise<PaginatedResponse<T>>,
  initialPageSize: number = 10
) {
  // 分页状态
  const page = ref(1)
  const pageSize = ref(initialPageSize)
  const list = ref<T[]>([])
  const total = ref(0)
  const loading = ref(false)
  const finished = ref(false)

  /**
   * 刷新数据 - 重置到第一页
   */
  const refresh = async () => {
    console.log('开始刷新数据')
    page.value = 1
    finished.value = false
    list.value = []
    await loadMore()
  }

  /**
   * 加载更多数据
   */
  const loadMore = async () => {
    // 如果正在加载或已加载完所有数据，则不执行
    if (loading.value || finished.value) {
      console.log('跳过加载 - loading:', loading.value, 'finished:', finished.value)
      return
    }

    loading.value = true
    console.log(`开始加载第${page.value}页数据，每页${pageSize.value}条`)

    try {
      const res = await fetcher({ 
        page: page.value, 
        pageSize: pageSize.value 
      })
      
      console.log('分页数据加载成功:', res)

      // 验证返回的数据结构
      if (!res || typeof res !== 'object') {
        console.error('云函数返回数据格式错误:', res)
        throw new Error('数据格式错误')
      }

      if (!Array.isArray(res.list)) {
        console.error('云函数返回的list不是数组:', res.list)
        throw new Error('列表数据格式错误')
      }

      // 更新数据
      if (page.value === 1) {
        // 第一页：直接替换
        list.value = res.list as T[]
      } else {
        // 后续页：追加到现有列表
        list.value = [...(list.value as T[]), ...res.list] as T[]
      }

      total.value = res.total || 0
      finished.value = !res.hasMore
      page.value += 1

      console.log('数据更新完成:', {
        listLength: list.value.length,
        total: total.value,
        finished: finished.value,
        currentPage: page.value - 1
      })

    } catch (error) {
      console.error('分页数据加载失败:', error)
      // 可以在这里添加错误处理逻辑，比如显示错误提示
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 重置分页状态
   */
  const reset = () => {
    page.value = 1
    list.value = []
    total.value = 0
    loading.value = false
    finished.value = false
  }

  /**
   * 设置每页数量
   * @param size 每页数量
   */
  const setPageSize = (size: number) => {
    pageSize.value = size
    reset()
  }

  return { 
    // 状态
    page, 
    pageSize, 
    list, 
    total, 
    loading, 
    finished,
    // 方法
    refresh, 
    loadMore, 
    reset,
    setPageSize
  }
}
