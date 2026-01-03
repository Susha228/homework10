import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { save, load } from './localStorage.tsx'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from './store/store.tsx'
import { addMemory, editMemory, removeMemory } from './store/memorySlice.tsx'
import './App.css'

import icons from './assets/icons'

function App() {
  const [theme, setTheme] = useState(() => load('theme') || 'light')
  const [name, setName] = useState('')
  const [mood, setMood] = useState('😄')
  const [date, setDate] = useState('')
  const [desc, setDesc] = useState('')

  const oldNameRef = useRef<string>('')

  const dispatch = useDispatch<AppDispatch>()
  const memories = useSelector((state: RootState) => state.memories.memories)

  useEffect(() => {
    document.body.className = theme
    save('theme', theme)
  }, [theme])

  const setThemeFunc = useCallback(() => {
    setTheme((prev: any) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  const handleName = useCallback((e: any) => {
    setName(e.target.value)
  }, [])

  const handleMood = useCallback((e: any) => {
    setMood(e.target.value)
  }, [])

  const handleDate = useCallback((e: any) => {
    setDate(e.target.value)
  }, [])

  const handleDesc = useCallback((e: any) => {
    setDesc(e.target.value)
  }, [])

  const addMemoryFunc = useCallback(() => {
    dispatch(addMemory({ name, mood, date, desc }))
  }, [dispatch, name, mood, date, desc])

  const editMemoryFunc = useCallback(() => {
    dispatch(editMemory({ oldName: oldNameRef.current, updated: { name, mood, date, desc } }))
  }, [dispatch, name, mood, date, desc])

  const handleOldName = useCallback((oldName: string) => {
    oldNameRef.current = oldName
  }, [])

  const memoryList = useMemo(() => (
    memories.map((m, i) => (
      <li key={i} className='memory' onClick={() => handleOldName(m.name)}>
        <strong>{m.name}</strong> {m.mood} {m.date}
        <p className='desc'>{m.desc}</p>
        <div className="remove-div" onClick={() => dispatch(removeMemory({ name: m.name }))}>
          {icons.remove}
        </div>
      </li>
    ))
  ), [memories, dispatch, handleOldName])

  return (
    <div className="container">
      <div className="div">
        <div className="div-h1">
          <div className="h1">
            {icons.book}
            MY JOURNAL
            <input type="checkbox" className="theme-checkbox" checked={theme === 'dark'} onChange={setThemeFunc} />
          </div>
        </div>
        <div className="div-actions">
          <div className="div-ul">
            <button className='addMemory' onClick={addMemoryFunc}>
              {icons.plus}
              Добавить воспоминание
            </button>
            <ul className='memories'>
              {memoryList}
            </ul>
          </div>
          <div className="div-inputs">
            <div className="search-block">
              {icons.flag}
              Название:
              <input type="text" className='search-input' placeholder='напишите здесь название воспоминания' onChange={handleName}/>
            </div>
            <div className="select-block">
              {icons.reaction}
              Настроение:
              <select className='select-input' onChange={handleMood}>
                <option value='😄'>😄 очень хорошее</option>
                <option value='🙂'>🙂 хорошее</option>
                <option value='😐'>😐 нейтральное</option>
                <option value='🙁'>🙁 плохое</option>
                <option value='😢'>😢 ужасное</option>
              </select>
            </div>
            <div className="date-block">
              {icons.date}
              Дата:
              <input type="date" className='date-input' placeholder='выберете дату' onChange={handleDate}/>
            </div>
            <div className="desc-block">
              {icons.desc}
              Описание:
              <textarea className="desc-input" placeholder='здесь напиши своё воспоминание' onChange={handleDesc}></textarea>
            </div>
            <button className='save' onClick={editMemoryFunc}>Сохранить</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
