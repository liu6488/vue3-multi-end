import { nextTick } from "vue";
import type { ComponentInternalInstance } from "vue";


// 定义 boundingClientRect 返回类型
interface BoundingRect {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
  height: number;
  dataset?: Record<string, any>;
}

/**
 * 获取指定元素的几何信息
 * @param instance 组件实例 (来自 getCurrentInstance())
 * @param idName 需要查询的元素ID（不需要带#前缀）
 * @returns Promise<BoundingRect | null> 元素几何信息或null（当元素不存在时）
 */
export const getDomInfoById = (
  instance: ComponentInternalInstance | null,
  id: string
): Promise<BoundingRect | null> => {
  return new Promise((resolve) => {
    nextTick(() => {
      try {
        const query = uni.createSelectorQuery().in(instance?.proxy);
        query
          .select(id)  // 使用动态ID选择器
          .boundingClientRect((data: BoundingRect | NodeInfo | NodeInfo[] | null) => {
            resolve(data);
          })
          .exec();
      } catch (error) {
        // console.error("获取元素信息失败:", error);
        resolve(null);
      }
    });
  });
};
