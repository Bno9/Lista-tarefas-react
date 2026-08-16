import { useContext } from "react";
import { TarefaContext } from "./context/TarefaContext";

export default function FormTarefa() {
    const { setTarefas } = useContext(TarefaContext);

    function handleSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);

        const nome = formData.get('nome');
        const concluido = formData.has('concluido');

        setTarefas(prev => [
            ...prev,
            { id: crypto.randomUUID(), nome, concluido }
        ]);

    }

    return (
        <div>
            <form className="formulario" onSubmit={handleSubmit}>
                <label htmlFor="tarefa">Tarefa: </label>
                <input name="nome" type="text" id="tarefa" required/>

                <label htmlFor="Concluido">Concluido: </label>
                <input name="concluido" type="checkbox" id="Concluido" />

                <button className="btn-adicionar" type="submit">Adicionar</button>
            </form>


            
        </div>
    )
}
