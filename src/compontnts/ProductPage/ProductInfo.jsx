import React, { useEffect, useState } from 'react'
import Layout from '../Layout/Layout'
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addItemToCart, addToWishlist, removeFromWishlist } from '../../Redux/cartSlice';

import { fetchProducts } from '../../Redux/productSlice';


function ProductInfo() {

  const { productId } = useParams();
  const dispatch = useDispatch();
  

//   const product = useSelector((state) =>
//   state.allCart.items.find((item) => item.id === parseInt(productId))
// );

const { items, loading } = useSelector((state) => state.products);

const product = items.find(
  (item) => item.id === Number(productId)
);

useEffect(() => {
  if (!items.length && !loading) {
    dispatch(fetchProducts());
  }
}, [dispatch, items.length, loading]);

localStorage.clear()


  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(null);

if (loading) {
  return <h2>Loading...</h2>;
}

if (!loading && !product) {
  return <h2>Product not found</h2>;
}


  const handleAddToCart = () => {
    if (!selectedSize && product.category !== 'accessory') {
      alert('Please select a size.');
      return;
    }

    const updatedProduct = { ...product, quantity, size: selectedSize };
    dispatch(addItemToCart(updatedProduct));
    alert('Product added to cart');

  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const wishlist = useSelector((state) => state.allCart.wishlist);
  const isWishlisted = wishlist.some((item) => item.id === product.id);

const handleWishlistToggle = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const thumbnails = [product.image, product.image1, product.image2, product.image].filter(Boolean);
  const mainImg = mainImage || product.image;



  return (
    <>
      <Layout>

        <section className="breadcrumb_bg">
          <div className="container py-5">
            <div className="text-center py-4">
              <h2 className="fw-bold m-0 main_hd">PRODUCT</h2>
              <p className="text-dark m-0 desc">Home <i className="fa fa-angle-right mx-1"></i> Product <i className="fa fa-angle-right mx-1"></i>{product.title}</p>
            </div>
          </div>
        </section>

        <section className="single_product">

          <div className="container my-5">
            <div className="row">

              <div className="col-md-1 d-none d-md-block">
                <div className="single_product_thumb">
                  {thumbnails.map((image, id) => (
                    <img key={id} src={image} alt={`thumb${id}`} className="thumbnail-img mb-2" onClick={() => setMainImage(image)}
                      style={{ cursor: 'pointer' }}
                    />
                  ))}
              </div>
              </div>


              <div className="col-md-5 text-center mb-4">
                <div className="single_product_img">
                  <img src={mainImg} alt="Main Product" className="img-fluid" />
                  {/* <img src={product.src} id="mainImage" alt="Main Product" className="img-fluid" /> */}
                </div>
              </div>

              <div className="col-md-6">
                <div className="single_product_wrap">
                  <h2 className="hd">{product.title}</h2>
                  <h4 className="price mb-4">${product.price}</h4>

                  {product.category !== 'accessory' && (
                  <div className="mb-4">
                    <p className="mb-2 size_hd">Size</p>
                    <div className="d-flex">
                      {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                        <div key={size} className={`size-option ${selectedSize === size ? 'active' : ''}`}
                          onClick={() => setSelectedSize(size)} style={{ cursor: 'pointer' }}>
                          {size}
                        </div>
                      ))}
                    </div>
                  </div>
                  )}


                  <div className="d-flex align-items-center mt-3 mb-4">
                    <div className="input-group me-3" style={{ width: '130px' }}>
                      <button className="btn btn-outline-secondary qty-btn" onClick={handleDecrease}>-</button>
                      <input value={quantity} className="quantity form-control text-center qty-value" type="number" readOnly />
                      <button className="btn btn-outline-secondary qty-btn" onClick={handleIncrease}>+</button>

                    </div>

                    <button onClick={handleAddToCart} className="shop_btn">
                      <i className="fa fa-bag-shopping "></i> <span className="ms-2">Add To Cart</span></button>


                    <button className="wishlist ms-3" onClick={handleWishlistToggle}>
                      <i className={isWishlisted ? "fas fa-heart text-danger" : "far fa-heart"}></i>
                    </button>
                    {/* <button className="wishlist ms-3"><i className="far fa-heart"></i></button> */}
                  </div>


                  <p className="mb-4 size_hd">
                    <i className="fas fa-shipping-fast"></i>
                    <strong className="ms-1">Free shipping :</strong> On all orders
                  </p>


                  <h5 className="main_hd">Description</h5>
                  <p className="desc ">
                   {product.description}
                  </p>
                </div>
              </div>
            </div>
          </div>


        </section>

      </Layout>
    </>
  )
}

export default ProductInfo