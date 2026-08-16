import FormTarefa from './FormTarefa.jsx'
import Lista from './Lista.jsx'
import Filter from './Filter.jsx';
import './App.css'

function App() {
    return (
        <main className="app">
            <div className="container">
                <h1>Minhas Tarefas</h1>

                <FormTarefa />
                <Filter />
                <Lista />
            </div>
        </main>
    );
}

export default App
