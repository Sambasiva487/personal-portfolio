import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/product-services-step-1');
  return null;
}