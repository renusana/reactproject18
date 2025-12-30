// Miniproject - 4 Image Light box (React Portal)

import { useState } from "react";
import ReactDOM from "react-dom";
import "./Lightbox.css";

const images = [
    "https://picsum.photos/300/200?1",
    "https://picsum.photos/300/200?2",
    "https://picsum.photos/300/200?3"
];

const Lightbox = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <div className="gallery">
                {images.map((img, i) => (
                    <img key={i} src={img} onClick={() => setSelected(img)} />
                ))}
            </div>

            {selected &&
                ReactDOM.createPortal(
                    <div className="lightbox" onClick={() => setSelected(null)}>
                        <img src={selected} alt="preview" className="light-img" />
                    </div>,
                    document.body
                )}
        </>
    );
};

export default Lightbox;
