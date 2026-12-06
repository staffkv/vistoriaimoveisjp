import { ServiceLandingPage } from '@/components/service-landing-page';
import {
  createServiceMetadata,
  servicePages,
} from '@/lib/service-pages';

export const metadata = createServiceMetadata(servicePages.newProperty);

export default function NewPropertyInspectionPage() {
  return <ServiceLandingPage service={servicePages.newProperty} />;
}
