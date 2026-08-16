import { useContext } from "react";
import { TarefaContext } from "./context/TarefaContext";

export default function Lista() {
    const { tarefas,
        tarefasFiltradas,
        removeTarefa,
        toggleTarefa
    } = useContext(TarefaContext);

    return (
        <div>
            <h2>Lista de Tarefas</h2>

            <table className="lista-tarefas">
                <thead>
                    <tr> 
                        <th>Tarefa</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {tarefasFiltradas.map((tarefa) => (
                        <tr className={`tarefa ${tarefa.concluido ? 'concluida' : ''}`} key={tarefa.id}>
                            <td> {tarefa.nome}</td>
                            <td><input type="checkbox" checked={tarefa.concluido} onChange={() => toggleTarefa(tarefa.id)} /></td>
                            <td><button className="btn-remover" onClick={() => removeTarefa(tarefa.id)}>X</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}