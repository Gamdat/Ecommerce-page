import { useState } from "react";



const images: string[] = [

  "/images/image-product-1.jpg",

  "/images/image-product-2.jpg",

  "/images/image-product-3.jpg",

  "/images/image-product-4.jpg",

];



const thumbnails: string[] = [

  "/images/image-product-1-thumbnail.jpg",

  "/images/image-product-2-thumbnail.jpg",

  "/images/image-product-3-thumbnail.jpg",

  "/images/image-product-4-thumbnail.jpg",

];



interface LightboxProps {

  selectedImage: string;

  onClose: () => void;

}



export default function Lightbox({ selectedImage, onClose }: LightboxProps) {

  const [currentIndex, setCurrentIndex] = useState<number>(

    images.indexOf(selectedImage)

  );



  const prevImage = () => {

    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  };



  const nextImage = () => {

    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  };



  return (

    <div className="lightbox-overlay">

      <div className="lightbox">

        {/* Close Button */}

        <button className="close-btn" onClick={onClose}>

          <img src="/images/icon-close.svg" alt="close" />

        </button>



        {/* Main Image */}

        <div className="lightbox-main">

          <button className="prev-btn" onClick={prevImage}>

            <img src="/images/icon-previous.svg" alt="previous" />

          </button>

          <img

            src={images[currentIndex]}

            alt="Product large"

            className="lightbox-image"

          />

          <button className="next-btn" onClick={nextImage}>

            <img src="/images/icon-next.svg" alt="next" />

          </button>

        </div>



        {/* Thumbnails */}

        <div className="lightbox-thumbnails">

          {thumbnails.map((thumb, index) => (

            <img

              key={index}

              src={thumb}

              alt={`Thumbnail ${index + 1}`}

              className={`thumbnail ${

                currentIndex === index ? "active" : ""

              }`}

              onClick={() => setCurrentIndex(index)}

            />

          ))}

        </div>

      </div>

    </div>

  );

}


