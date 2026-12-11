
function Galeria() {
  const imagenes = [
    {
      nombre: "Ositos clásicos",
      descripcion: "Ositos tradicionales llenos de ternura.",
      imagen: "https://auroragift.com/cdn/shop/products/01781_640fe6d9-8585-4caa-8c06-8b7d4d3cb972.jpg?v=1750262022"
    },
    {
      nombre: "Ositos gigantes",
      descripcion: "Peluches enormes para abrazar.",
      imagen: "https://cdn.shopify.com/s/files/1/0192/3894/products/TeddyGirl_1024x1024.jpg?v=1571438511"
    },
    {
      nombre: "Ositos pequeños",
      descripcion: "Pequeños compañeros para llevar contigo.",
      imagen: "https://houseofbimbi.com/cdn/shop/files/Trudi-Bear-Ettore-XXS-10cm-2.png?v=1748920578&width=1280"
    },
    {
      nombre: "Ositos con corazón",
      descripcion: "Un detalle especial para regalar.",
      imagen: "https://leopoldinechateau.fr/cdn/shop/files/df0ae41c3e6a1061e7c12b0605ba68f5a69c5191e84a7cd1516366979991114e_2048x.jpg?v=1743869173"
    },
    {
      nombre: "Ositos de colores",
      descripcion: "Diferentes colores y diseños.",
      imagen: "https://www.dinchediyelik.com/image/cache/catalog/YEN%C4%B0/Yeni%20Hediyelik%20E%C5%9Fya/toptan-pelus-ayicik-2-550x550.jpg"
    },
    {
      nombre: "Ositos con accesorios",
      descripcion: "Peluches con ropa, moños y detalles.",
      imagen: "https://i5.walmartimages.com/asr/f504992f-fce0-449a-9551-ebd812e8b086.39c21591b414eed501ccea90c0b6232d.jpeg"
    },
    {
      nombre: "Ositos elegantes",
      descripcion: "Perfectos para ocasiones especiales.",
      imagen: "https://www.classicgiftsaustralia.com/cdn/shop/products/Notting-Hill-Bear-_E2_80_93-William-with-Grey-vest-shirt-and-red-bow-tie.jpg?v=1662011683"
    },
    {
      nombre: "Ositos para parejas",
      descripcion: "Regalos llenos de amor y cariño.",
      imagen: "https://i5.walmartimages.com/asr/f504992f-fce0-449a-9551-ebd812e8b086.39c21591b414eed501ccea90c0b6232d.jpeg"
    },
    {
      nombre: "Ositos kawaii",
      descripcion: "Diseños tiernos y adorables.",
      imagen: "https://ae01.alicdn.com/kf/Sb174e53efe524c6ea575e6a66db105d2F.jpg"
    },
    {
      nombre: "Colección especial",
      descripcion: "Nuestros peluches favoritos.",
      imagen: "https://www.colludo.de/out/pictures/master/product/1/steiff-113994.jpg"
    }
  ];

  return (
    <section className="seccion galeria">

      <span className="subtitulo-galeria">
         NUESTRA COLECCIÓN
      </span>

      <h2>
        Galería de <span>ositos</span>
      </h2>

      <p className="descripcion-galeria">
        Descubre nuestra hermosa colección de ositos
        de peluche. Cada uno tiene un encanto especial
        y está esperando encontrar un nuevo hogar.
      </p>

      <div className="tarjetas-articulos">
        {imagenes.map((item, index) => (
          <article className="tarjeta-articulo" key={index}>

            <img
              src={item.imagen}
              alt={item.nombre}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/600x600/fff0f5/d45b91?text=Osito";
              }}
            />

            <h3>{item.nombre}</h3>

            <p>{item.descripcion}</p>

          </article>
        ))}
      </div>

      <p className="mensaje-galeria">
         ¡Encuentra tu osito favorito y llévalo contigo!
      </p>

    </section>
  );
}

export default Galeria;
