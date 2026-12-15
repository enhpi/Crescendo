import { PineTreeLine } from './ChristmasDeco';

// fixed footer & christmas pine tree line
export default function Footer({ showChristmasDeco }) {
  return (
    <footer className="site-footer">
      {showChristmasDeco && <PineTreeLine />}
      <div className="container footer-inner">&copy; by Enhpi</div>
    </footer>
  );
}
