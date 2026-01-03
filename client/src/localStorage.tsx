export const save = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error("Ошибка сохранения:", e)
  }
}

export const load = (key: string) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch (e) {
    console.error("Ошибка загрузки:", e)
    return null
  }
}

export const remove = (key: string) => {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    console.error("Ошибка удаления:", e)
  }
}

export const clear = () => {
  try {
    localStorage.clear()
  } catch (e) {
    console.error("Ошибка очистки:", e)
  }
}
