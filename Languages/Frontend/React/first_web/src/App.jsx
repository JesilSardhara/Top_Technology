import { useEffect, useRef } from 'react'
import Home from './website/Pages/Home'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import About from './website/Pages/About'
import Services from './website/Pages/Service'
import Contact from './website/Pages/Contact'
import Testimonials from './website/Pages/Testimonial'
import Training from './website/Pages/Training'
import Features from './website/Pages/Feature'
import Contries from './website/Pages/Contries'
import NotFound from './website/Pages/NotFounf'
import Dashboard from './admin/Apages/Dashboard'
import ServicesManage from './admin/Apages/ServicesManage'
import ServiceAdd from './admin/Apages/ServiceAdd'
import UsersManage from './admin/Apages/UsersManage'
import Alogin from './admin/Apages/Alogin'
import Ulogin from './website/Pages/Ulogin'
import Registration from './website/Common/Registration'
import User from './website/Pages/User'
import { fetchAllApiData } from './api/api'
import { getLoggedInAdmin, getLoggedInUser } from './utils/auth'

function AdminRoute({ children }) {
  return getLoggedInAdmin() ? children : <Navigate to="/alogin" replace />
}

function UserRoute({ children }) {
  return getLoggedInUser() ? children : <Navigate to="/ulogin" replace />
}

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)

    let wow = null
    if (typeof window.WOW === 'function') {
      wow = new window.WOW()
      wow.init()
    }

    const $ = window.jQuery
    if ($) {
      const $carousel = $('.testimonial-carousel')
      if ($carousel.length && typeof $carousel.owlCarousel === 'function') {
        if ($carousel.hasClass('owl-loaded')) {
          $carousel.trigger('destroy.owl.carousel')
        }
        $carousel.owlCarousel({
          autoplay: true,
          smartSpeed: 2000,
          center: false,
          dots: false,
          loop: true,
          margin: 25,
          nav: true,
          navText: [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>',
          ],
          responsiveClass: true,
          responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 2 },
            1200: { items: 2 },
          },
        })
      }

      const $counters = $('[data-toggle="counter-up"]')
      if ($counters.length && typeof $counters.counterUp === 'function') {
        $counters.each(function () {
          const $el = $(this)
          if (!$el.attr('data-num')) {
            $el.attr('data-num', $el.text())
          } else {
            $el.text($el.attr('data-num'))
          }
        })
        $counters.counterUp({
          delay: 5,
          time: 2000,
        })
      }
    }

    const heroCarouselEl = document.getElementById('carouselId')
    let heroCarouselInstance = null
    if (heroCarouselEl && typeof window.bootstrap?.Carousel === 'function') {
      const Carousel = window.bootstrap.Carousel
      const existing =
        typeof Carousel.getInstance === 'function'
          ? Carousel.getInstance(heroCarouselEl)
          : null
      if (!existing) {
        heroCarouselInstance = new Carousel(heroCarouselEl)
      }
    }

    return () => {
      if (wow && typeof wow.stop === 'function') {
        wow.stop()
      }
      if (window.Waypoint && typeof window.Waypoint.destroyAll === 'function') {
        window.Waypoint.destroyAll()
      }
      if (heroCarouselInstance && typeof heroCarouselInstance.dispose === 'function') {
        heroCarouselInstance.dispose()
      }
      if (window.jQuery) {
        const $carousel = window.jQuery('.testimonial-carousel')
        if ($carousel.length && $carousel.hasClass('owl-loaded')) {
          $carousel.trigger('destroy.owl.carousel')
        }
      }
    }
  }, [pathname])

  return null
}

function App() {
  const initialFetchDone = useRef(false)

  useEffect(() => {
    if (initialFetchDone.current) return
    initialFetchDone.current = true
    fetchAllApiData()
  }, [])

  return (
   
      <BrowserRouter>
          <RouteEffects />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/index.html" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/service" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/testimonial" element={<Testimonials />} />
            <Route path="/training" element={<Training />} />
            <Route path="/features" element={<Features />} />
            <Route path="/feature" element={<Features />} />
            <Route path="/countries" element={<Contries />} />
            <Route path="/country" element={<Contries />} />
            <Route path="/login" element={<Ulogin />} />
            <Route path="/ulogin" element={<Ulogin />} />
            <Route path="/userlogin" element={<Ulogin />} />
            <Route path="/user-login" element={<Ulogin />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/signup" element={<Registration />} />
            <Route path="/sign-up" element={<Registration />} />
            <Route path="/user-register" element={<Registration />} />
            <Route path="/user-registration" element={<Registration />} />
            <Route path="/user" element={<UserRoute><User /></UserRoute>} />
            <Route path="/admin" element={<Alogin />} />
            <Route path="/alogin" element={<Alogin />} />
            <Route path="/adminlogin" element={<Alogin />} />
            <Route path="/admin-login" element={<Alogin />} />
            <Route path="/dash" element={<AdminRoute><Dashboard /></AdminRoute>} />
            <Route path="/dashboard" element={<AdminRoute><Dashboard /></AdminRoute>} />
            <Route path="/servicesmanage" element={<AdminRoute><ServicesManage /></AdminRoute>} />
            <Route path="/servicemanage" element={<AdminRoute><ServicesManage /></AdminRoute>} />
            <Route path="/service-manage" element={<AdminRoute><ServicesManage /></AdminRoute>} />
            <Route path="/servicemange" element={<AdminRoute><ServicesManage /></AdminRoute>} />
            <Route path="/serviceadd" element={<AdminRoute><ServiceAdd /></AdminRoute>} />
            <Route path="/service-add" element={<AdminRoute><ServiceAdd /></AdminRoute>} />
            <Route path="/users" element={<AdminRoute><UsersManage /></AdminRoute>} />
            <Route path="/usersmanage" element={<AdminRoute><UsersManage /></AdminRoute>} />
            <Route path="/usermanage" element={<AdminRoute><UsersManage /></AdminRoute>} />
            <Route path="/user-manage" element={<AdminRoute><UsersManage /></AdminRoute>} />
            <Route path="*" element={<NotFound />} />

          </Routes>
      </BrowserRouter>
  )
}

export default App
