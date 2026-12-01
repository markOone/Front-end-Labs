import { useState } from "react";

function Image() {
    const [images, setImages] = useState([{ id: 1, scale: 1 }]);

    const addImage = () => {
        setImages([...images, { id: Date.now(), scale: 1 }]);
    };

    const zoomIn = () => {
        if (images.length === 0) return;
        setImages(
            images.map((img, index) =>
                index === images.length - 1 ? { ...img, scale: img.scale + 0.2 } : img
            )
        );
    };

    const zoomOut = () => {
        if (images.length === 0) return;
        setImages(
            images.map((img, index) =>
                index === images.length - 1
                    ? { ...img, scale: Math.max(1, img.scale - 0.2) }
                    : img
            )
        );
    };

    const deleteImage = () => {
        setImages(images.slice(0, -1));
    };

    return (
        <div id="pic">
            <a href="https://city-adm.lviv.ua/" target="_blank" rel="noreferrer">
                {images.map((img) => (
                    <div className="img-box" key={img.id}>
                        <img
                            src="./lviv.jpg"
                            alt="Львів"
                            style={{ transform: `scale(${img.scale})` }}
                        />
                    </div>
                ))}
            </a>

            <div className="buttons">
                <button onClick={addImage}>Додати</button>
                <button onClick={zoomIn}>Збільшити</button>
                <button onClick={zoomOut}>Зменшити</button>
                <button onClick={deleteImage}>Видалити</button>
            </div>
        </div>
    );
}

export default Image;