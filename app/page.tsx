"use client"
import { type ChangeEventHandler, useState, useEffect } from 'react'


interface Todo {
  id: number;
  content: string;
}

interface TodoFormProps {
  addTodo: (todo: string) => void
}


const TodoForm = ({ addTodo }: TodoFormProps) => {
  const [todo, setTodo] = useState('')
  
  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTodo(event.target.value)
  }
  
  const handleAddTodo = () => {
    if (todo.trim() === '') return 
    addTodo(todo)
    setTodo('')
  }

  return (
    <div style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        onChange={handleTodoFormChanged} 
        value={todo} 
        placeholder="เพิ่มรายการใหม่..."
        style={{ padding: '8px', marginRight: '5px' }}
      />
      <button onClick={handleAddTodo} style={{ padding: '8px 15px' }}>
        Add Todo
      </button>
    </div>
  )
}

const TodoList = ({ todos }: { todos: Todo[] }) => {
  return (
    <ul style={{ lineHeight: '2' }}>
      {todos.map(todo => (
        <li key={todo.id}>{todo.content}</li>
      ))}
    </ul>
  )
}


const IndexPage = () => {

  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTodos = async () => {
      try {

        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
        const data = await response.json()
  
        const formattedData = data.map((item: any) => ({
          id: item.id,
          content: item.title
        }))
        
        setTodos(formattedData)
        setLoading(false)
      } catch (error) {
        console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error)
        setLoading(false)
      }
    }

    fetchTodos()
  }, [])

  const addTodo = async (todoText: string) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
        method: 'POST',
        body: JSON.stringify({
          title: todoText,
          userId: 1,
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      })
      
      const result = await response.json()
      const newTodo: Todo = {
        id: Date.now(),
        content: todoText
      }
      
      setTodos([newTodo, ...todos])
      
    } catch (error) {
      console.error("ไม่สามารถเพิ่มข้อมูลได้:", error)
    }
  }

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>My Todo List (API)</h2>
      <TodoForm addTodo={addTodo}></TodoForm>
      
      {loading ? (
        <p>กำลังโหลดข้อมูล...</p>
      ) : (
        <TodoList todos={todos}></TodoList>
      )}
    </div>
  )
}

export default IndexPage