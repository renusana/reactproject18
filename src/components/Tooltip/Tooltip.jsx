// Miniproject 2- Tootltip Components

// shows on info hover

import "./Tooltip.css";

const Tooltip = ({ text, tooltip }) => {
    return (
        <span className="tooltip">
            {text}
            <span className="tooltip-text">{tooltip}</span>
        </span>
    );
};

export default Tooltip;
