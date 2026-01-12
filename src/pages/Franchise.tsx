import './css/Franchise.css'

const Franchise = () => {
    return (
        <>
            <main className='franchise-main'>
                <h4 className="franchise-main-above">Operate a</h4>
                <h1 className="franchise-main-title">Franchise</h1>
            </main>
            <section className='franchise-started'>
                <h2 className="franchise-started-title">How to get started</h2>
                <p className="franchise-started-desc">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Magna amet leo urna elit. Enim, velit, id sollicitudin ultrices eu.
                    Enim et vel ut augue vel auctor posuere. Dolor, vehicula turpis faucibus
                    enim ultrices nibh sit vivamus non. Amet urna est risus mauris ornare.
                    Lobortis maecenas sed turpis magna pretium vel donec. At et orci.
                </p>
                <div className="franchise-started-box d-f">
                    <div className="franchise-started-item">
                        <div><img src="/images/franchise-started1.png" alt="franchise-started1" /></div>
                        <a href="" className="link">Our Restaurants</a>
                    </div>
                    <div className="franchise-started-item">
                        <div><img src="/images/franchise-started2.png" alt="franchise-started2" /></div>
                        <a href="" className="link">Investment</a>
                    </div>
                </div>
            </section>
            <section className='franchise-info'>
                <h2 className="franchise-info-title">We're passionate about our food</h2>
                <p className="franchise-info-desc">
                    Lorem ipsum dolor sit amet, consectetur dipiscing elit.
                    Nulla tellus vitae gravida llamer nimcerat. Suspendisse elementum aliquam.
                </p>
                <a href="" className="franchise-info-story">Our story</a>
            </section>
            <section className='franchise-advantages d-f'>
                <div className="franchise-advantages-item">
                    <div><img src="/images/franchise-advantages1.png" alt="franchise-advantages1" /></div>
                    <h3 className="title">Why choose Burger Nation?</h3>
                    <p className="desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Nec tristique cursus ultrices eu varius congue aliquet id etiam.
                    </p>
                    <a href="" className="more">Learn more</a>
                </div>
                <div className="franchise-advantages-item">
                    <div><img src="/images/franchise-advantages2.png" alt="franchise-advantages2" /></div>
                    <h3 className="title">Acquiring a franchise</h3>
                    <p className="desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Nec tristique cursus ultrices eu varius congue aliquet id etiam.
                    </p>
                    <a href="" className="more">Learn more</a>
                </div>
                <div className="franchise-advantages-item">
                    <div><img src="/images/franchise-advantages3.png" alt="franchise-advantages3" /></div>
                    <h3 className="title">Franchising FAQs</h3>
                    <p className="desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Nec tristique cursus ultrices eu varius congue aliquet id etiam.
                    </p>
                    <a href="" className="more">Learn more</a>
                </div>
            </section>
            <section className='franchise-about'>
                <h2 className="franchise-about-title">A little about us</h2>
                <div className="franchise-about-box d-f jc-sb align-center">
                    <div className="franchise-about-item">
                        <h3 className="title">Origins</h3>
                        <div className="desc">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                            Dui, diam nibh massa amet vitae sit nec. Donec eu odio 
                            adipiscing viverra vulputate. Morbi mauris blandit eget 
                            facilisis. Aliquet dolor feugiat sed tellus morbi ornare. 
                            Ipsum lacus, convallis sed congue ultrices at ultrices in. 
                            Convallis at sed diam fusce in amet.
                        </div>
                    </div>
                    <div className="divider"></div>
                     <div className="franchise-about-item">
                        <h3 className="title">Story</h3>
                        <div className="desc">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                            Dui, diam nibh massa amet vitae sit nec. Donec eu odio 
                            adipiscing viverra vulputate. Morbi mauris blandit eget 
                            facilisis. Aliquet dolor feugiat sed tellus morbi ornare. 
                            Ipsum lacus, convallis sed congue ultrices at ultrices in. 
                            Convallis at sed diam fusce in amet.
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Franchise