import React from "react";
import Wrapper from "../uiComponents/Wrapper";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import "./Gallery.scss";

const Gallery = ({ gallery }) => {
  // Jeśli w Sanity nie ma dodanych zdjęć w galerii, sekcja się nie renderuje
  if (!gallery || gallery.length === 0) {
    return null;
  }

  return (
    <section className="gallery">
      <Wrapper>
        <div className="gallery__grid">
          {gallery.map((imageAsset, index) => {
            // Zabezpieczenie: jeśli w Sanity dodano pusty slot obrazu bez pliku, pomijamy go
            if (!imageAsset || !imageAsset.asset) {
              return null;
            }

            const imageUrl = urlFor(imageAsset).width(800).url();
            
            // Jeśli alt jest w Sanity -> bierzemy go; jeśli nie -> używamy ogólnego fallbacku
            const altText = imageAsset.alt || "Profesjonalny masaż i relaks - galeria zabiegów";

            return (
              <div key={imageAsset._key || index} className="gallery__item">
                <Image
                  src={imageUrl}
                  alt={altText}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="gallery__image"
                />
              </div>
            );
          })}
        </div>
      </Wrapper>
    </section>
  );
};

export default Gallery;