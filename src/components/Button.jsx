import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  ...props
}) {
  const classes = `button button--${variant} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </>
  );
  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 350, damping: 22 },
  };

  if (to) {
    return (
      <motion.div {...motionProps}>
        <Link className={classes} to={to} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.a className={classes} href={href} {...motionProps} {...props}>
      {content}
    </motion.a>
  );
}
