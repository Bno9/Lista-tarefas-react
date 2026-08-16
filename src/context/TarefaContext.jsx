import { createContext, useMemo, useState } from "react";
import useLocalStorage from "../hooks/UseLocalStorage";

export const TarefaContext = createContext();

export function TarefaProvider({ children }) {
    const [tarefas, setTarefas] = useLocalStorage('tarefas', []);

    const [filtro, setFiltro] = useState('todas');

    function toggleTarefa(id) {
        setTarefas(prev =>
            prev.map(tarefa =>
                tarefa.id === id
                    ? { ...tarefa, concluido: !tarefa.concluido }
                    : tarefa
            )
        );
    }

    function removeTarefa(id) {
        setTarefas(prev =>
            prev.filter(tarefa => tarefa.id !== id)
        );
    }

    const tarefasFiltradas = useMemo(() => {
    if (filtro === "concluidas") {
        return tarefas.filter(tarefa => tarefa.concluido);
    }

    if (filtro === "pendentes") {
        return tarefas.filter(tarefa => !tarefa.concluido);
    }

    return tarefas;
        }, [tarefas, filtro]);

    return (
        <TarefaContext.Provider
            value={{
                tarefas,
                tarefasFiltradas,
                setTarefas,
                filtro,
                setFiltro,
                toggleTarefa,
                removeTarefa
            }}
        >
            {children}
        </TarefaContext.Provider>
    );
}