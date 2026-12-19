import { useState } from "react"
import ProductCard, { ProductButtons,  ProductImage, ProductTitle } from "../components"

import { Product } from "../interfaces/interfaces"
import '../styles/custom-styles.css'

const product = {
  id: '1',
  title: 'Coffe Mug',
  img: './coffee-mug.png'
}

const product2 = {
  id: '2',
  title: 'Coffe Mug - Meme',
  img: './coffee-mug2.png'
}

const products: Product[] = [product, product2];

interface ProductInCart extends Product {
  count: number
}

export const ShoppingPages = () => {
  const [shoppingCard, setShoppingCard] = useState<{ [key: string]: ProductInCart }>({});

  const onProductCountChange = ({ count, product }: { count: number, product: Product }) => {
    setShoppingCard(oldShoppingCart => {
      if (count === 0) {
        const { [product.id]: toDelete, ...rest } = oldShoppingCart
        return rest
      }
      return {
        ...oldShoppingCart,
        [product.id]: { ...product, count }
      }
    })
  }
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
          {
            products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                className="bg-dark"
                onChange={(event) => onProductCountChange(event)}
              >
                <ProductImage className="custom-image"/>
                <ProductTitle className="text-white"/>
                <ProductButtons className="custom-buttons" />
              </ProductCard>
            ))
          }
        </div>

        <div className="shopping-card">
          <ProductCard
            product={product}
            className="bg-dark"
            style={{width: '100px'}}
          >
            <ProductCard.Image className="custom-image"/>
            <ProductCard.Buttons className="custom-buttons" />
          </ProductCard>
          <ProductCard
            product={product2}
            className="bg-dark"
            style={{
              width: '100px'
            }}
          >
            <ProductCard.Image className="custom-image"/>
            <ProductCard.Buttons className="custom-buttons" />
          </ProductCard>
        </div>
        <div>
          <code>
            { JSON.stringify(shoppingCard, null, 5) }
          </code>
        </div>
      </div>
    </>
  )
}
