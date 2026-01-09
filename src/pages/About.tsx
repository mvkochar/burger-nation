import './css/About.css'

const About = () => {
    return (
        <>
            <main className='about-main'>
                <h4 className="about-main-above">A few words</h4>
                <h1 className='about-main-title'>About Us</h1>
            </main>
            <section className='about-info'>
                <h2 className="about-info-title">We're passionate about our food</h2>
                <h3 className="about-info-subtitle">
                    Lorem ipsum dolor sit amet, consectetur dipiscing elit.
                    Nulla tellus vitae gravida llamer nimcerat. Suspendisse
                    elementum aliquam.
                </h3>
                <p className="about-info-desc">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Tellus et volutpat magna a faucibus ut eget. Habitant faucibus
                    laoreet nibh amet id. Enim praesent justo aliquet eget feugiat ac.
                    Id egestas elit metus, amet sed vestibulum. Nisl imperdiet ac blandit
                    id sed suscipit urna. Venenatis vestibulum enim fames sit adipiscing.
                    Cursus commodo tempor elementum eros eu non purus at mattis. Velit
                    consectetur lobortis interdum.
                </p>
            </section>
            <section className='home-offer about-offer'>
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

export default About