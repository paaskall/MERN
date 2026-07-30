import { useState } from "react";

const TaskForm = () => {

    const [title, setTitle] = useState("");

    return (
        <div
            style={{
                border: "1px solid #ddd",
                padding: "20px",
                borderRadius: "8px",
                marginBottom: "20px",
            }}
        >
            <h2>Add Task</h2>

            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px",
                }}
            />

            <p>Typing: {title}</p>

            <button onClick={() => setTitle("")}>
                Reset
            </button>
            
        </div>
    );
};

export default TaskForm;