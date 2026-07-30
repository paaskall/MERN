import { useState } from "react";

const priorityColor = {
    high: "#ef4444",
    medium: "#f59e0b",
    low: "#22c55e",
};

const statusColor = {
    pending: "gold",
    "in progress": "dodgerblue",
    done: "green",
};

const TaskCard = ({ task }) => {

    const [clicked, setClicked] = useState(false);

    const handleClick = () => {
        setClicked(!clicked);
    };

    return (
        <div
            onClick={handleClick}
            style={{
                border: "1px solid #ddd",
                padding: "16px",
                marginBottom: "12px",
                borderRadius: "8px",
            }}
        >
            <h3>
                {clicked ? `✅ ${task.title}` : task.title}
            </h3>
            
            <p>{task.description}</p>

            <strong>Status:</strong>{" "}

            <span
                style={{
                    color: statusColor[task.status],
                }}
            >
                {task.status}
            </span>

            <br />

            <strong>Priority:</strong>{" "}

            <span
                style={{
                    color: priorityColor[task.priority],
                }}
            >
                {task.priority}
            </span>
        </div>
    );
};

export default TaskCard;