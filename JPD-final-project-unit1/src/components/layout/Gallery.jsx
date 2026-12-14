import { useEffect, useState } from 'react'
import gallery from '../data/gallery'
import './Layout.css'


function Gallery() {
    const imageWidth = 250;
    const imageGap = 15;

    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [showLightbox, setShowLightbox] = useState(false);
    const [startIndex, setStartIndex] = useState(gallery.length);
    const [imagesReady, setImagesReady] = useState(false);
    const loopingGallery = [...gallery, ...gallery, ...gallery];

    useEffect(() => {
        let loadedImages = 0;

        const imageLoaded = () => {
            loadedImages += 1;

            if (loadedImages === gallery.length) {
                setImagesReady(true);
            }
        };

        gallery.forEach((image) => {
            const preloadedImage = new Image();
            preloadedImage.onload = imageLoaded;
            preloadedImage.onerror = imageLoaded;
            preloadedImage.src = image.image;
        });
    }, []);

    const nextImages = () => {
        setStartIndex((currentIndex) =>
            currentIndex >= gallery.length * 2 ? gallery.length : currentIndex + 1
        );
    }

    const previousImages = () => {
        setStartIndex((currentIndex) =>
            currentIndex <= 0 ? gallery.length : currentIndex - 1
        );
    }

    if (!imagesReady) {
        return (
            <div className="gallery-box gallery-loading" aria-label="Loading gallery">
                Loading gallery...
            </div>
        );
    }

    return (
        <div className="gallery-box">
            <button className="gallery-btn" onClick={previousImages} disabled={gallery.length <= 6}>
                &#9664;
            </button>
            <div className="gallery-window">
                <div className="gallery-row" style={{ transform: `translateX(-${startIndex * (imageWidth + imageGap)}px)` }}>
                    {loopingGallery.map((image, index) => (
                        <img
                            key={`${image.id}-${index}`}
                            src={image.image}
                            alt={image.title}
                            onClick={() => {
                                setSelectedImageIndex(index % gallery.length);
                                setShowLightbox(true);
                            }}
                        />
                    ))}
                </div>
            </div>
            <button className="gallery-btn" onClick={nextImages} disabled={gallery.length <= 6}>
                &#9654;
            </button>
            {showLightbox && (
                <div className="lightbox-overlay" onClick={() => setShowLightbox(false)}>
                    <div className="lightbox" onClick={(event) => event.stopPropagation()}>
                        <div className="full-gallery-container">
                            <button className="lightbox-arrow-left" onClick={() => setSelectedImageIndex(
                                (selectedImageIndex - 1 + gallery.length) % gallery.length)}
                            >
                                &#9664;
                            </button>
                            <img
                                src={gallery[selectedImageIndex].image}
                                alt={gallery[selectedImageIndex].title}
                            />
                            <button className="lightbox-arrow-right" onClick={() => setSelectedImageIndex(
                                (selectedImageIndex + 1) % gallery.length)}
                            >
                                &#9654;
                            </button>
                        </div>
                    </div>
                </div>    
            )}
        </div>
    );

}

export default Gallery
