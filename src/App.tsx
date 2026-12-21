import { useState } from 'react';
import { BakeryProduct } from './data/catalog';
import { Navbar } from './components/Navbar';
import { WelcomeHero } from './components/WelcomeHero';
import { BrandStorySection } from './components/BrandStorySection';
import { CatalogSections } from './components/CatalogSections';
import { ReviewsSection } from './components/ReviewsSection';
import { HowToOrderSection, TrayItem } from './components/HowToOrderSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OrderTrayDrawer } from './components/OrderTrayDrawer';
import { ProductInspectModal } from './components/ProductInspectModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [trayItems, setTrayItems] = useState<TrayItem[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<BakeryProduct | null>(null);

  const handleAddToTray = (product: BakeryProduct) => {
    setTrayItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setTrayItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setTrayItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const totalCount = trayItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFDFE] text-[#102136]">
      <Navbar orderCount={totalCount} onOpenTray={() => setTrayOpen(true)} />

      <main className="flex-1">
        <WelcomeHero />
        <BrandStorySection />
        <CatalogSections
          onAddToTray={handleAddToTray}
          onInspect={(product) => setInspectedProduct(product)}
        />
        <ReviewsSection />
        <HowToOrderSection
          trayItems={trayItems}
          onOpenTray={() => setTrayOpen(true)}
        />
        <ContactSection />
      </main>

      <Footer />

      <FloatingWhatsApp />

      <OrderTrayDrawer
        isOpen={trayOpen}
        onClose={() => setTrayOpen(false)}
        items={trayItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
      />

      <ProductInspectModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToTray={handleAddToTray}
      />
    </div>
  );
}
