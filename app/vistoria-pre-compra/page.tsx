import { ServiceLandingPage } from '@/components/service-landing-page';
import {
  createServiceMetadata,
  servicePages,
} from '@/lib/service-pages';

export const metadata = createServiceMetadata(servicePages.prePurchase);

export default function PrePurchaseInspectionPage() {
  return <ServiceLandingPage service={servicePages.prePurchase} />;
}
