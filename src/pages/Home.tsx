import './css/Home.css'

const Home = () => {
  return (
    <>
      <main className='home-main'>
        <h4 className="home-main-above">Only $10.54</h4>
        <h1 className="home-main-title">The Smokin Burger</h1>
        <div className="home-main-info d-f">
          <div className="home-main-discount">
            <h3 className="discount-num">15%</h3>
            <h5 className="discount-name">Discount</h5>
          </div>
          <div>
            <h3 className="home-main-note">On your first order,  if you order through our App!</h3>
            <a href="" className="home-main-order">Order online</a>
          </div>
        </div>
      </main>
      <section className='home-categories d-f'>
        <div className='pos-r'>
          <div className="home-categories-price">
            <p className="only">Only</p>
            <h4 className="price-value">$15</h4>
          </div>
          <div className="home-categories-main">
            <h4 className="home-categories-above">Deal of the Day</h4>
            <h3 className="home-categories-title">Cocacola Double macs Burger</h3>
            <a href="" className="home-categories-order">Order online</a>
          </div>
        </div>
        <div className="pos-r">
          <div >
            <div className="home-categories-price categories-price__orange">
              <p className="only">Only</p>
              <h4 className="price-value">$12</h4>
            </div>
            <div className="home-categories-item categories-item-one">
              <h4 className="home-categories-above">Indulgence Bite</h4>
              <h3 className="home-categories-title">Crispy Fried Potato Chip Wedges</h3>
              <a href="" className="home-categories-order">Order online</a>
            </div>
          </div>
          <div className='pos-r'>
            <div className="home-categories-price categories-price__green">
              <p className="only">Only</p>
              <h4 className="price-value">$10</h4>
            </div>
            <div className="home-categories-item categories-item-two">
              <h4 className="home-categories-above">Burger of the month</h4>
              <h3 className="home-categories-title">The Farmhouse Burger</h3>
              <a href="" className="home-categories-order">Order online</a>
            </div>
          </div>
        </div>
      </section>
      <section className='home-ingredients'>
        <h4 className="home-ingredients-above">Ingredients</h4>
        <h2 className="home-ingredients-title">Baked with Natural Ingredients</h2>
        <div className="home-ingredients-box d-f jc-sb">
          <div>
            <dl>
              <dt>Fresh <span>Buns</span></dt>
              <dd>
                Lorem ipsum dolor sit amet, consectetur
                adipisicing elit, sed do eiusmod tempor.
              </dd>
            </dl>
            <dl style={{ marginTop: "169px" }}>
              <dt>Lettuce <span>Leaf</span></dt>
              <dd style={{ width: "341px", height: "197px" }}>
                Lorem ipsum dolor sit amet, consectetur adipisicing
                elit, sed do eiusmod tempor.
              </dd>
            </dl>
            <dl style={{ marginTop: "165px" }}>
              <dt>Organic <span>Onions</span></dt>
              <dd>
                Lorem ipsum dolor sit amet, consectetur adipisicing
                elit, sed do eiusmod tempor.
              </dd>
            </dl>
          </div>
          <div>
            <dl style={{ textAlign: "right", marginTop: "2px" }}>
              <dt>Homemade <span>Bacon</span></dt>
              <dd>
                Lorem ipsum dolor sit amet, consectetur
                adipisicing elit, sed do eiusmod tempor.
              </dd>
            </dl>
            <dl style={{ marginTop: "169px", textAlign: "right" }}>
              <dt style={{ marginRight: "25px" }}>Glow <span>Cheese</span></dt>
              <dd style={{ height: "197px" }}>
                Lorem ipsum dolor sit amet, consectetur adipisicing
                elit, sed do eiusmod tempor.
              </dd>
            </dl>
            <dl style={{ marginTop: "165px", textAlign: "right" }}>
              <dt style={{ marginRight: "5px" }}>Quality <span>Meat</span></dt>
              <dd>
                Lorem ipsum dolor sit amet, consectetur adipisicing
                elit, sed do eiusmod tempor.
              </dd>
            </dl>
          </div>
        </div>

      </section>
      <section className='home-menu'>
        <h4 className="home-menu-above">Our menu</h4>
        <h2 className="home-menu-title">Choose and Enjoy</h2>
        <div className="home-menu-box d-f jc-sb">
          <div className="home-menu-item">
            <div className='pic'><img src="/images/home-menu1.png" alt="home-menu1" /></div>
            <div className="info">
              <h3 className="title">Classic Smush</h3>
              <p className="price">$4.21</p>
              <p className="desc">
                Classical smushyy burger description excerpts here.
              </p>
            </div>
            <button className='add-btn btn-clear d-b'><img src="/images/plus.png" alt="plus" /></button>
          </div>
          <div className="home-menu-item">
            <div className='pic'><img src="/images/home-menu2.png" alt="home-menu2" /></div>
            <div className="info">
              <h3 className="title">Chicken Burger</h3>
              <p className="price">$3.71</p>
              <p className="desc">
                Classical smushyy burger description excerpts here.
              </p>
            </div>
            <button className='add-btn btn-clear d-b'><img src="/images/plus.png" alt="plus" /></button>
          </div>
          <div className="home-menu-item">
            <div className='pic'><img src="/images/home-menu3.png" alt="home-menu3" /></div>
            <div className="info">
              <h3 className="title">Organic Burger</h3>
              <p className="price">$5.21</p>
              <p className="desc">
                Classical smushyy burger description excerpts here.
              </p>
            </div>
            <button className='add-btn btn-clear d-b'><img src="/images/plus.png" alt="plus" /></button>
          </div>
          <div className="home-menu-item">
            <div className='pic'><img src="/images/home-menu4.png" alt="home-menu4" /></div>
            <div className="info">
              <h3 className="title">Classic Smush</h3>
              <p className="price">$4.21</p>
              <p className="desc">
                Classical smushyy burger description excerpts here.
              </p>
            </div>
            <button className='add-btn btn-clear d-b'><img src="/images/plus.png" alt="plus" /></button>
          </div>
          <div className="home-menu-item">
            <div className='pic'><img src="/images/home-menu5.png" alt="home-menu5" /></div>
            <div className="info">
              <h3 className="title">Chicken Burger</h3>
              <p className="price">$3.71</p>
              <p className="desc">
                Classical smushyy burger description excerpts here.
              </p>
            </div>
            <button className='add-btn btn-clear d-b'><img src="/images/plus.png" alt="plus" /></button>
          </div>
          <div className="home-menu-item">
            <div className='pic'><img src="/images/home-menu6.png" alt="home-menu6" /></div>
            <div className="info">
              <h3 className="title">Organic Burger</h3>
              <p className="price">$5.21</p>
              <p className="desc">
                Classical smushyy burger description excerpts here.
              </p>
            </div>
            <button className='add-btn btn-clear d-b'><img src="/images/plus.png" alt="plus" /></button>
          </div>
        </div>
      </section>
      <section className='home-testimonials'>
        <div className="home-testimonials-content">
          <h4 className="home-testimonials-above">Testimonials</h4>
          <h2 className="home-testimonials-title">Our Customer's Say...</h2>
          <div className="home-testimonials-box d-f jc-sb">
            <div>
              <div className="author d-f align-center" style={{ marginTop: "133px" }}>
                <div><img src="/images/customer1.png" alt="customer1" /></div>
                <dl>
                  <dt>Johnmark Nanzing</dt>
                  <dd>45 Reviews</dd>
                </dl>
              </div>
              <div className="rating d-f align-center">
                <div><img src="/images/rating.png" alt="rating" /></div>
                <p className="time">5 weeks ago</p>
              </div>
              <p className="desc-huge">
                This cozy restaurant has left the best impressions! Hospitable hosts,
                delicious dishes, and drink beautiful presentation, wide wine list
                and wonderful dessert. I recommend to everyone! I would love to come
                back here again and again.
              </p>
            </div>
            <div className="divider"></div>
            <div>
              <div className="author d-f align-center" style={{ marginTop: "133px" }}>
                <div><img src="/images/customer2.png" alt="customer2" /></div>
                <dl>
                  <dt>Victor Nanlir</dt>
                  <dd>45 Reviews</dd>
                </dl>
              </div>
              <div className="rating d-f align-center">
                <div><img src="/images/rating.png" alt="rating" /></div>
                <p className="time">5 weeks ago</p>
              </div>
              <p className="desc">
                First time in BurgerNation and YOU have to go! it’s
                the cutest little spot with amazing food. Their Burgers
                is to die for. It WAS FIRE!! The service we received was
                so amazing and we will definitely be back again. They made us
                feel welcomed and gave us an amazing experience.
              </p>
              <div className="author d-f align-center" style={{ marginTop: "43px" }}>
                <div><img src="/images/customer3.png" alt="customer3" /></div>
                <dl>
                  <dt>Mary Amos</dt>
                  <dd>45 Reviews</dd>
                </dl>
              </div>
              <div className="rating d-f align-center">
                <div><img src="/images/rating.png" alt="rating" /></div>
                <p className="time">5 weeks ago</p>
              </div>
              <p className="desc">
                It’s a great experience.The ambience is very welcoming and charming.
                Amazing wines, food and service. Staff are extremely knowledgeable
                and make great recommendations.
              </p>
            </div>
          </div>
          <div className="home-testimonials-partners d-f align-center">
            <div><img src="/images/partners-logo1.png" alt="partners-logo1" /></div>
            <div><img src="/images/partners-logo2.png" alt="partners-logo2" /></div>
            <div><img src="/images/partners-logo3.png" alt="partners-logo1" /></div>
          </div>
        </div>
      </section>
      <section className='home-outlets'>
        <h4 className="home-outlets-above">Our Outlets</h4>
        <h2 className="home-outlets-title">Find an Outlet Near You</h2>
        <div className="home-outlets-box d-f">
          <div className="home-outlets-item">
            <div><img src="/images/outlets1.png" alt="outlets1" /></div>
            <div className="location"><img src="/images/location.png" alt="location" /></div>
            <p className="address">
              No 4, 1st Avenue warimpa street, Abuja, Nigeria.
            </p>
            <p className="phone">(+234)810 360 9491</p>
          </div>
          <div className="home-outlets-item">
            <div><img src="/images/outlets2.png" alt="outlets2" /></div>
            <div className="location"><img src="/images/location.png" alt="location" /></div>
            <p className="address">
              No 5 Mark street, Lagos <br /> Nigeria.
            </p>
            <p className="phone">(+234)810 360 9491</p>
          </div>
          <div className="home-outlets-item">
            <div><img src="/images/outlets3.png" alt="outlets3" /></div>
            <div className="location"><img src="/images/location.png" alt="location" /></div>
            <p className="address">
              No 4, 12th Crescent wuse 2 street, Abuja, Nigeria.
            </p>
            <p className="phone">(+234)810 360 9491</p>
          </div>
        </div>
      </section>
      <section className='home-offer'>
        <div className="home-offer-box d-f">
          <div className="home-offer-item">
            <div><img src="/images/offer1.png" alt="offer1" /></div>
            <h3 className="title">On time Delivery</h3>
            <p className="desc">
              Faster delivery in good conditions straight to you
            </p>
          </div>
          <div className="home-offer-item">
            <div><img src="/images/offer2.png" alt="offer2" /></div>
            <h3 className="title">Free Shipping on first Order</h3>
            <p className="desc">
              Faster delivery in good conditions straight to you
            </p>
          </div>
          <div className="home-offer-item">
            <div><img src="/images/offer3.png" alt="offer2" /></div>
            <h3 className="title">Variety of Dishes</h3>
            <p className="desc">
              Get access to our delicious special packages everyday
            </p>
          </div>
        </div>
        <div className="home-offer-rectangle"></div>
      </section>
      <section className='home-discount'>
        <h2 className="home-discount-title">Get 35% Discount</h2>
        <p className="home-discount-desc">
          Get flat 20% off on your first order through the Burger Nation App
        </p>
        <div className="home-discount-actions d-f">
          <button className='btn-clear d-b'>
            <img src="/images/google-play.png" alt="google-play" />
          </button>
           <button className='btn-clear d-b'>
            <img src="/images/app-store.png" alt="app-store" />
          </button>
        </div>
      </section>
    </>
  )
}

export default Home