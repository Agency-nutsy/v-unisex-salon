import Offers from '@/components/Offers';

export const metadata = {
  title: 'Offers & Memberships | V Unisex Salon',
  description: 'Exclusive salon offers, discounts, and memberships at V Unisex Salon, Saket.',
};

export default function OffersPage() {
  return (
    <>
      <div style={{ paddingTop: '80px' }}></div>
      <Offers />
    </>
  );
}
