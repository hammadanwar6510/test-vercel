import React from "react";
const nftData = [
  {
    id: 1,
    image: "/assets/valuteanalysis/nft_img1.png",
    collection: "Jungle Bay",
    title: "Seeds from the M...",
    price: "1.521",
    icon: "/assets/valuteanalysis/ethereum-eth.svg",
  },
  {
    id: 2,
    image: "/assets/valuteanalysis/nft_img2.png",
    collection: "CryptoPunks",
    title: "Alien Punk #123",
    price: "2.310",
    icon: "/assets/valuteanalysis/ethereum-eth.svg",
  },
  {
    id: 3,
    image: "/assets/valuteanalysis/nft_img3.png",
    collection: "Bored Ape",
    title: "BAYC #567",
    price: "3.876",
    icon: "/assets/valuteanalysis/ethereum-eth.svg",
  },
  {
    id: 4,
    image: "/assets/valuteanalysis/nft_img4.png",
    collection: "Azuki",
    title: "Azuki Red #42",
    price: "0.998",
    icon: "/assets/valuteanalysis/ethereum-eth.svg",
  },
  {
    id: 5,
    image: "/assets/valuteanalysis/nft_img5.png",
    collection: "Doodles",
    title: "Rainbow Doodle",
    price: "1.742",
    icon: "/assets/valuteanalysis/ethereum-eth.svg",
  },
];

const Nft = () => {
  return (
    <>
      <section className="nft_parent">
        <div className="medium-container">
          <div className="nft_header_wrapper">
            <h4 className="nft_title">NFTs</h4>
            <div className="nft_card_wrapper">
              {nftData.map((nft) => (
                <div className="nft_card" key={nft.id}>
                  <div className="nft_image_wrapper">
                    <img
                      className="nft_image"
                      src={nft.image}
                      alt={nft.title}
                    />
                  </div>
                  <div className="nft_content">
                    <div className="nft_text_wrapper">
                      <h6 className="nft_collection_name">{nft.collection}</h6>
                      <h5 className="nft_item_title">{nft.title}</h5>
                    </div>
                    <div className="nft_price_wrapper">
                      <h6 className="nft_price_label">Price</h6>
                      <div className="nft_price_content">
                        <div className="nft_price_icon_wrapper">
                          <img
                            className="nft_price_icon"
                            src={nft.icon}
                            alt="token"
                          />
                        </div>
                        <h4 className="nft_price_value">{nft.price}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Nft;
