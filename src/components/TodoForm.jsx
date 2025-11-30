import { useState } from "react";
import { Button, Input } from "antd";
import { useTodo } from "../contexts/TodoContext";
import { FloatButton } from 'antd';

const TodoForm = () => {
  const [text, setText] = useState("");
  const { dispatch } = useTodo();

  const addTodo = () => {
    if (!text.trim()) return;

    dispatch({
      type: "ADD_TODO",
      payload: {
        id: Date.now(),
        text,
        completed: false,
      },
    });

    setText("");
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <Input 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What you want to do"
        className="h-[40px] text-[16px] border-0"
        style={{fontFamily: "Inter, sans-serif"}}
      />
      <Button type="primary" onClick={addTodo} style={{height: '40px', fontFamily: "Inter, sans-serif",}}>
        Add
      </Button>
    </div>
  );
};

export default TodoForm;
