import React from 'react'
import { footerLinks, footerGrid } from '../constants'
import { appleImg } from '../utils'

const Footer = () => {
  return (
    <footer className="py-5 sm:px-10 px-5 bg-[#161617]">
      <div className="screen-max-width">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 mb-8 text-xs text-neutral-400">
          <img src={appleImg} alt="apple" width={14} height={14} className="opacity-60 grayscale hover:grayscale-0 transition-all cursor-pointer" />
          <span className="opacity-50 font-light">{">"}</span>
          <span className="hover:text-white cursor-pointer transition-colors">iPhone</span>
          <span className="opacity-50 font-light">{">"}</span>
          <span className="text-white font-medium">iPhone 15 Pro</span>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-4 border-b border-neutral-800 pb-12 mb-8">
          {footerGrid.slice(0, 5).map((column, index) => (
            <div key={index} className="flex flex-col gap-2.5">
              <h3 className="text-neutral-200 text-[11px] font-bold uppercase tracking-wider mb-1">{column.title}</h3>
              <div className="flex flex-col gap-2">
                {column.links.map((link, i) => (
                  <a key={i} href="#" className="text-neutral-400 hover:text-white text-[11px] transition-colors font-medium">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6">

          <p className="font-normal text-neutral-500 text-[11px] order-2 lg:order-1">
            Copyright © 2024 Apple Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 order-1 lg:order-2">
            {footerLinks.map((link, i) => (
              <a key={link} href="#" className="text-neutral-400 hover:text-white text-[11px] transition-colors font-medium border-r border-neutral-700 pr-5 last:border-0 last:pr-0">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer