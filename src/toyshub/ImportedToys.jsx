import { SHOP_URL } from './config';

export default function ImportedToysPage() {
  return (
    <main className="th imported-page">
      <div className="imported-detail">
        <div className="imported-detail-photo">
          <img src="/images/christmas-stockings.jpg" alt="Christmas stockings hanging beside a decorated tree" />
        </div>
        <div className="imported-detail-copy">
          <a className="imported-back" href="/#showcases">← Back to ToysHub</a>
          <span className="imported-edition">03 · Christmas collection</span>
          <h1>Imported Items</h1>
          <p>Play ideas that have travelled a long way.</p>
          <a className="btn yellow" href={SHOP_URL}>Explore Toys ↗</a>
        </div>
      </div>
    </main>
  );
}
