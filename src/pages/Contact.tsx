import './css/Contact.css'

const Contact = () => {
    return (
        <>
            <main className='contact-main'>
                <h4 className="contact-main-above">Get in touch</h4>
                <h1 className="contact-main-title">Contact</h1>
            </main>
            <section className='contact-info d-f jc-sb'>
                <div>
                    <h2 className="contact-info-title">Contact info</h2>
                    <ul className="contact-info-list">
                        <li>(234)810 360 9491</li>
                        <li>jonanzing.com</li>
                        <li>nanzingj@gmail.com</li>
                        <li>10 gwa gwa street Abuja</li>
                    </ul>
                    <h4 className="contact-info-subtitle">Opening hours</h4>
                    <p className="contact-info-hours">Monday - Friday - 08:00 - 22:00</p>
                    <p className="contact-info-hours" style={{ marginTop: "4px" }}>Saturday - Sunday - 10:00 - 23:00</p>
                </div>
                <form action="" className='contact-info-fm'>
                    <div className="input-bl d-f">
                        <div>
                            <label htmlFor="contactFName">First Name <span>*</span></label>
                            <input type="text" name='contactFName' id='contactFName' placeholder='Enter your First name here' />
                        </div>
                        <div>
                            <label htmlFor="contactLName">Last Name <span>*</span></label>
                            <input type="text" name='contactLName' id='contactLName' placeholder='Enter your Last name here' />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="contactEmail">Email Address <span>*</span></label>
                        <input type="email" name="contactEmail" id="contactEmail" placeholder='Enter your email address here' />
                    </div>
                    <div>
                        <label htmlFor="contactMsg">Message <span>*</span></label>
                        <textarea name="contactMsg" id="contactMsg" placeholder='Type your message here'></textarea>
                    </div>
                    <button type="button">Send</button>
                </form>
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
            <div className="contact-map"><img src="/images/map.png" alt="map" /></div>
        </>
    )
}

export default Contact