import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import ArrivalImg1 from '../../assets/images/product/arrival-product1.jpg'
import ArrivalImg2 from '../../assets/images/product/arrival-product2.jpg'
import ArrivalImg3 from '../../assets/images/product/arrival-product3.jpg'

function Arrival() {
  const items = useSelector((state) => state.allCart.items);
  const dispatch = useDispatch();
  return (
    <>
       <section className="arrival_sec">
            <div className="container">
              <div className="row">
                <div className="col-xl-3 col-lg-3 col-md-3 col-sm-12 col-lg-12 pt-5">
                  <h6 className="sub_hd">Fresh Styles Just Dropped</h6>
                  <h2 className="main_hd">
                    New arrival collection
                  </h2>
                  <p className="desc">Step into the season in style with our latest collection. From timeless essentials to bold statement pieces, our new arrivals are designed to refresh your wardrobe with modern silhouettes, rich textures, and must-have colors. <br/>Whether you're dressing up or keeping it casual, find the perfect look to match your mood and elevate every moment.</p>
                    <Link to="/Shop" className="shop_btn">Shop Now <i className="fa fa-bag-shopping"></i></Link>
                </div>



                {/* <div className="col-xl-3 col-lg-3 col-md-3 col-sm-12 col-lg-12">             
              
              <div className="arrival_pro">
                <img src={item.src} className="img-fluid"/>
                <div className="arrival_pro_wrap d-flex justify-content-between">
                <div style={{width:'90%'}}>
                    <h3>{item.name}</h3>
                    <h4>${item.price}</h4>
                    </div>                       
                    <Link to={`/product/${item.id}`}><span><i className="fa fa-bag-shopping"></i></span></Link>
                 
                </div>                    
              </div>     
                         
          </div> */}
              

              </div>
              </div>
          </section>
    </>
  )
}

export default Arrival