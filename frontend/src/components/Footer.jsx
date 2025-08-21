import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <div className="py-4 text-center text-gray-500 text-sm border-t border-gray-200 dark:border-gray-700">
      © {currentYear} Prabhu Kiran Avula. All rights reserved.
    </div>
  )
}

export default Footer
