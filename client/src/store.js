// 브라우저 저장소. 막혀 있거나 꽉 찬 브라우저에서는 창을 닫을 때까지만 기억한다
const memory = new Map()

const make = name => ({
  get(key) {
    if (memory.has(name + key)) return memory.get(name + key)
    try {
      return window[name].getItem(key)
    } catch {
      return null
    }
  },
  set(key, value) {
    memory.delete(name + key)
    try {
      window[name].setItem(key, value)
    } catch {
      memory.set(name + key, String(value))
    }
  },
  remove(key) {
    memory.delete(name + key)
    try {
      window[name].removeItem(key)
    } catch {
      // 저장된 것이 없다
    }
  },
})

export const local = make('localStorage')
export const session = make('sessionStorage')
