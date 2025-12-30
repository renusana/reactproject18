// Miniprojects 3- Confirmation Dialogbox

import { useState } from "react";
import "./ConfirmDialog.css";

const ConfirmDialog = () => {
    const [show, setShow] = useState(false);

    const handleConfirm = () => {
        alert("Action Confirmed!");
        setShow(false);
    };

    return (
        <>
            <button className="btn" onClick={() => setShow(true)} style={{ backgroundColor: "green", color: "white" }}>
                Delete Item
            </button>

            {show && (
                <div className="confirm-overlay">
                    <div className="confirm-box">
                        <h3>Are you sure?</h3>
                        <button onClick={handleConfirm} style={{ backgroundColor: "gray", color: "white" }}>Yes</button>
                        <button onClick={() => setShow(false)} style={{ backgroundColor: "gray", color: "white" }}>No</button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ConfirmDialog;
