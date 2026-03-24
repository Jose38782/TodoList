import React from 'react'
import {Link, useNavigate} from "react-router-dom"
const Home = () => {
    // variables, use state
    const navigate = useNavigate();


    // funciones
    const navigateToSearch = () => {
        navigate("/search");
    };

    const navigateToHome = () => {
        navigate("/");
    };

    const navigateToTask = (id: string) => {
        navigate('/task/${id}');
    };



     const studyLists = [
    {
      id: 1,
      title: "Computer Science",
      subtitle: "Algorithms and Data Structures",
      tasks: 8,
      progress: 65,
      icon: "computer",
    },
    {
      id: 2,
      title: "History Project",
      subtitle: "Renaissance Art Analysis",
      tasks: 4,
      progress: 30,
      icon: "document",
    },
  ];

  const dueToday=[
    {
      id: 1,
      title: "Submit Thesis Draft",
      time: "5:00 PM",
      checked: false,
    },
    {
      id: 2,
      title: "Weekly Groceries",
      time: "7:00 PM",
      checked: false,
    },
  ]

    // use effects

    //render
  return (
    <div className="App">
      <header>
        <div className='Barra_Inicial'>
          <nav className='Links'>
            <Link to="/"></Link>
            <button onClick={navigateToHome}> Go to Home</button>

            <Link to="/about">about</Link>


            <Link to="/task"></Link>
            <button onClick= {() => navigateToTask("123")}> Go to Task</button>
            
            <Link to="/search"></Link>
            <button onClick={navigateToSearch}> Go to Search</button>
          </nav>

            <div className='busqueda'>
                <input type='text' placeholder='Buscar'/>
                <span>🔍</span>
            </div>
        </div>
      </header>

      <main>
        <div className='Tag'>
          <section>
            <h1>Bienvenido de regreso a scholar</h1>
            <p className='Texto_Bienvenida'>
              You have 12 tasks scheduled for today. Here's a quick overview of
              your progress.
            </p>
          </section>
          <aside>
            <div>
              <h2>Due Today</h2>
              <span>High Priority</span>
            </div>

            <div>
              {dueToday.map((item) => (
                <label key={item.id}>
                  <input
                    type="radio"
                    name="due-today"
                    checked={item.checked}
                    readOnly
                  />
                  <div>
                    <p>{item.title}</p>
                    <p>{item.time}</p>
                  </div>
                </label>
              ))}
            </div>
          </aside>  
        </div>
        <div>
          <h2>Study Lists</h2>
          <button>Crear nueva lista</button>
        </div>
        <div>
          {studyLists.map((list) => (
            <article key={list.id}>
              <div>
                <div>
                  {list.icon === "computer" ? <span>💻</span> : <span>📄</span>}
                </div>
                <span>{list.tasks} Tasks</span>
              </div>

              <div>
                <h3>{list.title}</h3>
                <p>{list.subtitle}</p>
              </div>

              <div>
                <div style={{ width: `${list.progress}%` }}></div>
              </div>

              <p>{list.progress}% Completed</p>
            </article>
          ))}
        </div>
      </main>
    </div> 

  )
}

export default Home
