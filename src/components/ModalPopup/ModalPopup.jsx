// Miniproject 1- Modal Popup

// Opens on button click & close the outside click

import { useState } from "react";
import "./ModalPopup.css";

const ModalPopup = () => {
    const [open, setOpen] = useState(false);

    const closeModal = (e) => {
        if (e.target.className === "modal-overlay") setOpen(false);
    };

    return (
        <>
            <button className="btn" onClick={() => setOpen(true)}>
                Open Modal
            </button>

            {open && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-box">
                        <h2>Modal Title</h2>
                        <p>This is a modal popup.</p>
                        <button className="close-btn" onClick={() => setOpen(false)}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ModalPopup;
