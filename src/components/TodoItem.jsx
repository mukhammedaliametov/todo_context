import { useState } from "react";
import { Button, Checkbox, Input } from "antd";
import { useTodo } from "../contexts/TodoContext";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteSweep } from "react-icons/md";

const TodoItem = ({ todo }) => {
  const { dispatch } = useTodo();
  const [isEdit, setIsEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  const saveEdit = () => {
    dispatch({
      type: "EDIT_TODO",
      payload: { id: todo.id, text },
    });
    setIsEdit(false);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "6px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: 'white'
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Checkbox
          checked={todo.completed}
          onChange={() =>
            dispatch({ type: "TOGGLE_TODO", payload: todo.id })
          }
        />
        {isEdit ? (
          <Input value={text} onChange={(e) => setText(e.target.value)} />
        ) : (
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
            }}
          >
            {todo.text}
          </span>
        )}
      </div>

      <div style={{ display: "flex", alignItems: 'center', gap: "8px" }}>
        {isEdit ? (
          <Button type="primary" onClick={saveEdit}>
            Save
          </Button>
        ) : (
            <span className="text-[20px] cursor-pointer text-green-500" onClick={() => setIsEdit(true)}>
                <FaRegEdit />
            </span>
        )}
        <span className="text-[24px] cursor-pointer text-red-500" onClick={() =>
            dispatch({ type: "DELETE_TODO", payload: todo.id })
          }>
            <MdDeleteSweep />
        </span>
      </div>
    </div>
  );
};

export default TodoItem;
