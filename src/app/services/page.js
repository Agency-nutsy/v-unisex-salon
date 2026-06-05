import Services from '@/components/Services';

export const metadata = {
  title: 'Our Services | V Unisex Salon',
  description: 'Explore our wide range of premium salon services including haircuts, styling, keratin, facials, and more in Saket.',
};

export default function ServicesPage() {
  return (
    <>
      <div style={{ paddingTop: '80px' }}></div>
      <Services />
    </>
  );
}
