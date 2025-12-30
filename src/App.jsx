// Miniprojects 1-4 Day 20 (React Portals)

import ModalPopup from "./components/ModalPopup/ModalPopup";
import Tooltip from "./components/Tooltip/Tooltip";
import ConfirmDialog from "./components/ConfirmDialog/ConfirmDialog";
import Lightbox from "./components/Lightbox/Lightbox";

const App = () => {
    return (
        <div style={{ padding: 40 }}>
            <h1>Mini Projects 1</h1>

            <ModalPopup />

            <br /><br />

            <h1>Mini Projects 2</h1>
            <Tooltip text="Hover Over Me" tooltip="I am Tooltip!" />

            <br /><br />

            <h1>Mini Projects 3</h1>
            <ConfirmDialog />

            <br /><br />

            <h1>Mini Projects 4</h1>
            <Lightbox />
        </div>
    );
};

export default App;
