const Card = ({ product }) => {

    const { title, productName, price, productPrice, image, description, productCategory } = product;
    const displayTitle = title || productName;
    const displayPrice = price || productPrice;
    const displayDesc = description || productCategory;
    
    return (
        <div className="
          w-80
          text-text-primary
          bg-panel/70
          backdrop-blur-xs
          shadow-lg
          rounded-medium
          overflow-hidden
          hover:shadow-shadow
          transition-shadow
          duration-700
        ">
            {image && (
            <img 
              src={image}
              alt={displayTitle}
              className="w-full h-48 object-contain"
            />
            )}

            <div className="p-4 space-y-3">
                <h2 className="text-xl font-semibold">
                    {displayTitle}
                </h2>

                {displayDesc && (
                <p className="text-sm">
                    {displayDesc}
                </p>
                )}

                <p className="text-lg font-bold text-accent">
                    {displayPrice?.toLocaleString()}
                </p>
            </div>
        </div>
    );
};

export default Card;