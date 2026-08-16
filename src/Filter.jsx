import { useContext } from "react";
import { TarefaContext } from "./context/TarefaContext";
    
export default function Filter() {
    const { setFiltro } = useContext(TarefaContext);

    return (
        <div>
            <label htmlFor="filter">Filtrar: </label>
            <select className="filtros" id="filter" onChange={(e) => setFiltro(e.target.value)}>
                <option value="todas">Todas</option>
                <option value="concluidas">Concluídas</option>
                <option value="pendentes">Pendentes</option>
            </select>
        </div>
    )
}