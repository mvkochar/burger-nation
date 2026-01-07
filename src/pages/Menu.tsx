import './css/Menu.css'

const Menu = () => {
  return (
    <>
      <main className='menu-main'>
        <h4 className="menu-main-above">Check out</h4>
        <h1 className="menu-main-title">Our Menu</h1>
      </main>
      <section className='menu-products'>
        <h4 className="menu-products-above">A variety of</h4>
        <h2 className="menu-products-title">Delicious Burgers</h2>
        <div className="menu-products-box d-f jc-sb">
          <div className="menu-products-item">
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
          <div className="menu-products-item">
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
          <div className="menu-products-item">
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
          <div className="menu-products-item">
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
          <div className="menu-products-item">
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
          <div className="menu-products-item">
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
      <section className='menu-variety'>
        <h4 className="menu-variety-above">A variety of</h4>
        <h2 className="menu-variety-title">Delicious Burgers</h2>
        <div className="menu-variety-box d-f">
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/variety1.png" alt="variety1" /></div>
              <div>
                <h3 className="title">4 Pieces of chicken wings</h3>
                <p className="desc">
                  Deep fried chicken wings
                </p>
              </div>
            </div>
            <p className="price">$2.15</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/variety2.png" alt="variety2" /></div>
              <div>
                <h3 className="title">BN Famous fries</h3>
                <p className="desc">
                  Deep fried chicken wings
                </p>
              </div>
            </div>
            <p className="price">$2.15</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/variety3.png" alt="variety3" /></div>
              <div>
                <h3 className="title">Potato wedges</h3>
                <p className="desc">
                  Deep fried chicken wings
                </p>
              </div>
            </div>
            <p className="price">$2.15</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/variety4.png" alt="variety4" /></div>
              <div>
                <h3 className="title">The spring salad</h3>
                <p className="desc">
                  Deep fried chicken wings
                </p>
              </div>
            </div>
            <p className="price">$2.15</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/variety5.png" alt="variety5" /></div>
              <div>
                <h3 className="title">Crispy chicken sandwhich</h3>
                <p className="desc">
                  Deep fried chicken wings
                </p>
              </div>
            </div>
            <p className="price">$2.15</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/variety6.png" alt="variety6" /></div>
              <div>
                <h3 className="title">Chicken salad</h3>
                <p className="desc">
                  Deep fried chicken wings
                </p>
              </div>
            </div>
            <p className="price">$2.15</p>
          </div>
        </div>
      </section>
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
      <section className='menu-variety menu-delicious'>
        <h4 className="menu-variety-above">Delicious</h4>
        <h2 className="menu-variety-title">Sweets & Desserts</h2>
        <div className="menu-variety-box d-f">
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/delicious1.png" alt="delicious1" /></div>
              <div>
                <h3 className="title">Classic fruit tart</h3>
                <p className="desc">
                  Apple, strawberry, orange, banana
                </p>
              </div>
            </div>
            <p className="price">$2</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/delicious2.png" alt="delicious2" /></div>
              <div>
                <h3 className="title">Chocolate chip cookie</h3>
                <p className="desc">
                  chocolate chip cookie
                </p>
              </div>
            </div>
            <p className="price">$1.5</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/delicious3.png" alt="delicious3" /></div>
              <div>
                <h3 className="title">Baked apple pie</h3>
                <p className="desc">
                  Our special homemade apple pie
                </p>
              </div>
            </div>
            <p className="price">$0.75</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/delicious4.png" alt="delicious4" /></div>
              <div>
                <h3 className="title">Hot Caramel Shake</h3>
                <p className="desc">
                  Caramel, Whipped Cream, Milk
                </p>
              </div>
            </div>
            <p className="price">$2.15</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/delicious5.png" alt="delicious5" /></div>
              <div>
                <h3 className="title">Vanilla ice cream</h3>
                <p className="desc">
                  100g vanilla ice cream, cone
                </p>
              </div>
            </div>
            <p className="price">$1.15</p>
          </div>
          <div className="menu-variety-item d-f jc-sb align-center">
            <div className="info d-f align-center">
              <div><img src="/images/delicious6.png" alt="delicious6" /></div>
              <div>
                <h3 className="title">Strawberry shake</h3>
                <p className="desc">
                  Whipped cream, milk
                </p>
              </div>
            </div>
            <p className="price">$3.15</p>
          </div>
        </div>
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

export default Menu