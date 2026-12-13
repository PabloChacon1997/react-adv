import ProductCard, { ProductButtons,  ProductImage, ProductTitle } from "../components"

import '../styles/custom-styles.css'

const product = {
  id: '1',
  title: 'Coffe Mug',
  img: './coffee-mug.png'
}

export const ShoppingPages = () => {
  return (
    <>
      <div className="bg-dark">
        <h1>Shopping Store</h1>
        <hr />
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap'
        }}>
        <ProductCard
          product={product}
          className="bg-dark"
        >
          <ProductImage className="custom-image" />
          <ProductTitle className="text-white" />
          <ProductButtons className="custom-buttons"/>
        </ProductCard>
        <ProductCard
          product={product}
          className="bg-dark"
        >
          <ProductCard.Image className="custom-image"/>
          <ProductCard.Title title="Cafe" className="text-white"/>
          <ProductCard.Buttons className="custom-buttons" />
        </ProductCard>
        <ProductCard
          product={product}
          style={{
            backgroundColor: '#70d1f8'
          }}
        >
          <ProductCard.Image />
          <ProductCard.Title />
          <ProductCard.Buttons />
        </ProductCard>
        </div>
      </div>
    </>
  )
}
