import "./Editor.css";
import { useState, useRef } from "react";

const Editor = ({ onCreate }) => {
    const [content, setContent] = useState("");
    const contentRef = useRef();

    const onChangeContent = (e) => {
        setContent(e.target.value);
    };

    const onKeydown = (e) => {
        if (e.keycode === 13) {
            onsubmit();
        }
    };

    const onsubmit = () => {
        if (content === " ") {
            contentRef.current.focus();
            return;
        }
        onCreate(content);
        setContent("");
    };

    return (
        <div className="Editor">
            <input ref={contentRef} onKeyDown={onKeydown} onChange={onChangeContent} placeholder="새로운 TODo"></input>
            <button onClick={onsubmit}>추가</button>
        </div>
    );
};

export default Editor;
