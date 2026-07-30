import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

const Home = () => {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {

        const fetchTasks = async () => {

            const response = await getTasks();

            setTasks(response.data);

        };

        fetchTasks();

    }, []);

    return (
        <div>
            <h1>MERN Task App</h1>
            <>
                <TaskForm />

                {tasks.map((task) => (
                    <TaskCard
                        key={task._id}
                        task={task}
                    />
                ))}
            </>
            <p>Total Task : {tasks.length}</p>
            <div>
                {tasks.map((task) => (
                    <TaskCard
                        key={task._id}
                        task={task}
                    />
                ))}
            </div>
        </div>
    );
};

export default Home;