import './css/Offers.css'

const Offers = () => {
    return (
        <>
            <main className='offers-main'>
                <h4 className="offers-main-above">Check out our</h4>
                <h1 className="offers-main-title">Offers</h1>
            </main>
            <section className='home-categories d-f offers-content'>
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
                    <div>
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
            <section className='home-categories d-f offers-content offers-content-last'>
                <div className="pos-r">
                    <div>
                        <div className="home-categories-price categories-price__orange">
                            <p className="only">Only</p>
                            <h4 className="price-value">$17</h4>
                        </div>
                        <div className="home-categories-item categories-item-three">
                            <h4 className="home-categories-above">Indulgence Bite</h4>
                            <h3 className="home-categories-title">Crispy Fried Potato Chip Wedges</h3>
                            <a href="" className="home-categories-order">Order online</a>
                        </div>
                    </div>
                    <div className='pos-r'>
                        <div className="home-categories-price categories-price__green">
                            <p className="only">Only</p>
                            <h4 className="price-value">$12</h4>
                        </div>
                        <div className="home-categories-item categories-item-four">
                            <h4 className="home-categories-above">Burger of the month</h4>
                            <h3 className="home-categories-title">The Farmhouse Burger</h3>
                            <a href="" className="home-categories-order">Order online</a>
                        </div>
                    </div>
                </div>
                <div className='pos-r'>
                    <div className="home-categories-price">
                        <p className="only">Only</p>
                        <h4 className="price-value">$14</h4>
                    </div>
                    <div className="home-categories-main categories-main-two">
                        <h4 className="home-categories-above">Deal of the Day</h4>
                        <h3 className="home-categories-title">Quinoa & Black Bean Burger</h3>
                        <a href="" className="home-categories-order">Order online</a>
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

export default Offers