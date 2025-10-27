
"use client";

import { AnimatePresence } from "motion/react";
import Logo from "../logo";
import MobileMenuToggle from "../mobile-menu-toggle";
import Wrapper from "./wrapper";
import { useState } from "react";
import MobileNav from "../mobile-nav";

export default function Header() {

  const [isOpen, setisOpen] = useState(false);

  const handleToggle = ()=> {
    setisOpen(prev => !prev);
  }

  const handleClose = ()=> {
    setisOpen(false);
  }

  return (
    <header className="py-5 border">
      <Wrapper>
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex gap-8 items-center">
            <MobileMenuToggle onToggle={handleToggle} />
          </div>
        </div>
      </Wrapper>
      <AnimatePresence>
        {isOpen && <MobileNav onClose={handleClose}/> }
      </AnimatePresence>
    </header>
  )
}
