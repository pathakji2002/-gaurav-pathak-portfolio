import { AnimatePresence, motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { navigation } from '../data/portfolioData';

export default function MobileMenu({ isOpen, onNavigate }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          className="mobile-menu"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22 }}
        >
          {navigation.map((item, index) => (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.025 }}
            >
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={onNavigate}
                className={({ isActive }) => `mobile-menu__link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            </motion.div>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
