import React from 'react'
import { useParams } from 'react-router-dom'

const Task = () => {

    const {id} = useParams();
    
  return (
    <div>
      Pagina de tarea
      <p>El id que voy a buscar es: {id}</p>
    </div>
  )
}

export default Task
