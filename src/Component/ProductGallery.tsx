import { useState } from "react";

import Lightbox from "./Lightbox";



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



export default function ProductGallery() {

  const [selectedImage, setSelectedImage] = useState<string>(images[0]);

  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);



  return (

    <div className="gallery">

      {/* Main image */}

      <img

        src={selectedImage}

        alt="Product"

        className="main-image"

        onClick={() => setIsLightboxOpen(true)}

      />



      {/* Thumbnails */}

      <div className="thumbnails">

        {thumbnails.map((thumb, index) => (

          <img

            key={index}

            src={thumb}

            alt={`Thumbnail ${index + 1}`}

            className={`thumbnail ${

              selectedImage === images[index] ? "active" : ""

            }`}

            onClick={() => setSelectedImage(images[index])}

          />

        ))}

      </div>



      {/* Lightbox */}

      {isLightboxOpen && (

        <Lightbox

          selectedImage={selectedImage}

          onClose={() => setIsLightboxOpen(false)}

        />

      )}

    </div>

  );

}

