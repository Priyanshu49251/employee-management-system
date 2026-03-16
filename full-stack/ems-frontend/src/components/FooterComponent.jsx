import React from 'react'

const FooterComponent = () => {
  return (
    <div>
      <footer className="bg-primary text-white py-3 shadow-sm mt-0 fixed-bottom">
        <div className="container text-center">
          <span className="mb-0">&copy; {new Date().getFullYear()} Employee Management System. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

export default FooterComponent
