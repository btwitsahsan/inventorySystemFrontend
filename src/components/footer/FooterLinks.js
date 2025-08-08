import React from 'react'
import './FooterLinks.scss'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { logo } from '../header/Header'

const FooterLinks = () => {
  return (
    <>
    <div className='contact-section'>
        <div className='container contact'>
            <div className="contact-icon">
                <FaFacebookF className='i'/>
                <FaTwitter className='i'/>
                <FaInstagram className='i'/>
                <FaYoutube className='i'/>
            </div>
            <h2>Hellow...</h2>
            <a href="#home" className='btn btn-dark'>Contact us</a>
        </div>
    </div>
    <div className="footer-section">
        <div className="container footer">
            <div className="footer-logo">
                {logo}
            </div>
            <div className="footer-menu">
                <p className="link-heading">
                    Features
                </p>
                <ul className="nav-ul footer-links">
                    <li><a href="#home">Link 1</a></li>
                    <li><a href="#home">Link 2</a></li>
                    <li><a href="#home">Link 3</a></li>
                    <li><a href="#home">Link 4</a></li>
                </ul>
            </div>
            <div className="footer-menu">
                <p className="link-heading">
                Resources
                </p>
                <ul className="nav-ul footer-links">
                    <li><a href="#home">Link 5</a></li>
                    <li><a href="#home">Link 6</a></li>
                    <li><a href="#home">Link 7</a></li>
                    <li><a href="#home">Link 8</a></li>
                </ul>
            </div>
            <div className="footer-menu">
                <p className="link-heading">
                    Company
                </p>
                <ul className="nav-ul footer-links">
                    <li><a href="#home">Link 1</a></li>
                    <li><a href="#home">Link 1</a></li>
                    <li><a href="#home">Link 1</a></li>
                    <li><a href="#home">Link 1</a></li>
                </ul>
            </div>
            <div className="footer-menu">
                <p className="link-heading">
                    Partners
                </p>
                <ul className="nav-ul footer-links">
                    <li><a href="#home">Link 1</a></li>
                    <li><a href="#home">Link 1</a></li>
                    <li><a href="#home">Link 1</a></li>
                    <li><a href="#home">Link 1</a></li>
                </ul>
            </div>
        </div>
    </div>
    </>
  )
}

export default FooterLinks